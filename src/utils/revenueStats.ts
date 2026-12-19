import type { LocationResult } from '../types/payroll'

export type RevenueStatRow = {
  id: string
  title: string
  revenue: number
  percentAmount: number
  wageAmount: number
  percentShare: number | null
  wageShare: number | null
}

export type RevenueStatsData = {
  rows: RevenueStatRow[]
  totals: {
    revenue: number
    percent: number
    wage: number
  }
}

export function buildRevenueStats(results: LocationResult[]): RevenueStatsData {
  const rows = results.map((result) => {
    const revenue = result.revenueTotal
    const percentAmount = result.totals.percent
    const wageAmount = result.totals.total
    return {
      id: result.locationId,
      title: result.locationTitle,
      revenue,
      percentAmount,
      wageAmount,
      percentShare: calcShare(percentAmount, revenue),
      wageShare: calcShare(wageAmount, revenue),
    }
  })

  const totals = rows.reduce(
    (acc, row) => {
      acc.revenue += row.revenue
      acc.percent += row.percentAmount
      acc.wage += row.wageAmount
      return acc
    },
    { revenue: 0, percent: 0, wage: 0 },
  )

  return { rows, totals }
}

export function calcShare(part: number, whole: number): number | null {
  if (!whole || !Number.isFinite(whole)) return null
  return (part / whole) * 100
}

export function formatShare(value: number | null): string {
  if (value === null) return '—'
  return `${value.toFixed(1)}%`
}

