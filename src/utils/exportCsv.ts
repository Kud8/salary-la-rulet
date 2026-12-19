import type { Barista, Location } from '../data/locations'
import type { BaristaBreakdown, LocationResult } from '../types/payroll'
import type { SummaryRow } from './summary'
import type { RevenueStatsData } from './revenueStats'

type BonusAdjustment = {
  amount: number
  note: string
}

type ExportArgs = {
  locations: Location[]
  baristas: Barista[]
  locationResults: LocationResult[]
  summaryRows: SummaryRow[]
  grandTotals: { byLocation: Record<string, number>; overall: number }
  adjustments: Record<string, BonusAdjustment>
  revenueStats: RevenueStatsData
}

export function exportFullCsv(args: ExportArgs) {
  const lines: string[][] = []

  args.locationResults.forEach((result) => {
    lines.push([`Точка: ${result.locationTitle}`])
    lines.push(['Сотрудник', 'Основа', 'Проценты', 'Бонус', 'Сумма'])
    const orderedRows = alignRows(result, args.baristas)
    orderedRows.forEach((row) => {
      lines.push([row.name, formatNumber(row.base), formatNumber(row.percent), '', formatNumber(row.total)])
    })
    lines.push([
      'Итого',
      formatNumber(result.totals.base),
      formatNumber(result.totals.percent),
      '',
      formatNumber(result.totals.total),
    ])
    lines.push([])
  })

  lines.push(['Статистика по выручке'])
  lines.push(['Точка', 'Выручка', 'Проценты', 'ЗП'])
  args.revenueStats.rows.forEach((row) => {
    lines.push([
      row.title,
      formatNumber(row.revenue),
      formatShare(row.percentShare),
      formatShare(row.wageShare),
    ])
  })
  lines.push([
    'Итого',
    formatNumber(args.revenueStats.totals.revenue),
    formatShare(calcShare(args.revenueStats.totals.percent, args.revenueStats.totals.revenue)),
    formatShare(calcShare(args.revenueStats.totals.wage, args.revenueStats.totals.revenue)),
  ])
  lines.push([])

  lines.push(['Сводная таблица'])
  const summaryHeader = ['Сотрудник', ...args.locations.map((loc) => loc.title), 'Бонус', 'Комментарий', 'Сумма']
  lines.push(summaryHeader)

  let bonusTotal = 0
  args.summaryRows.forEach((row) => {
    const adjustment = args.adjustments[row.baristaId] ?? { amount: 0, note: '' }
    bonusTotal += adjustment.amount
    const totalWithBonus = row.overall + adjustment.amount
    lines.push([
      row.name,
      ...args.locations.map((location) => formatNumber(row.totals[location.id] ?? 0)),
      formatNumber(adjustment.amount),
      adjustment.note ?? '',
      formatNumber(totalWithBonus),
    ])
  })

  lines.push([
    'Итого',
    ...args.locations.map((location) => formatNumber(args.grandTotals.byLocation[location.id] ?? 0)),
    formatNumber(bonusTotal),
    '',
    formatNumber(args.grandTotals.overall + bonusTotal),
  ])

  const csvContent = lines.map((row) => row.map(escapeCell).join(';')).join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `salary-full-export-${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

function escapeCell(value: string): string {
  const needsQuotes = /[",;\n]/.test(value)
  const safe = value.replace(/"/g, '""')
  return needsQuotes ? `"${safe}"` : safe
}

function formatNumber(value: number): string {
  return String(value ?? 0).replace('.', ',')
}

function formatShare(value: number | null): string {
  if (value === null) return '—'
  return `${value.toFixed(1).replace('.', ',')}%`
}

function calcShare(part: number, whole: number): number | null {
  if (!whole || !Number.isFinite(whole)) return null
  return (part / whole) * 100
}

function alignRows(result: LocationResult, baristas: Barista[]): BaristaBreakdown[] {
  const knownIds = new Set(baristas.map((barista) => barista.id))
  const rowMap = new Map(result.rows.map((row) => [row.baristaId, row]))

  const normalized = baristas.map((barista) => {
    const breakdown = rowMap.get(barista.id)
    if (breakdown) {
      return breakdown
    }

    return {
      baristaId: barista.id,
      name: barista.name,
      base: 0,
      percent: 0,
      total: 0,
    }
  })

  const extras = result.rows.filter((row) => !knownIds.has(row.baristaId))

  return [...normalized, ...extras]
}


