import type { Location } from '../data/locations'
import type { Barista } from '../data/locations'
import type { LocationResult } from '../types/payroll'

export type SummaryRow = {
  baristaId: string
  name: string
  bonus: number
  totals: Record<string, number>
  overall: number
}

export function buildSummaryRows(
  locations: Location[],
  baristas: Barista[],
  results: Record<string, LocationResult>,
): SummaryRow[] {
  const rowsMap = new Map<string, SummaryRow>()

  const addRow = (id: string, name: string, bonus = 0) => {
    if (!rowsMap.has(id)) {
      rowsMap.set(id, {
        baristaId: id,
        name,
        bonus,
        totals: {},
        overall: 0,
      })
    }
  }

  baristas.forEach((barista) => addRow(barista.id, barista.name, barista.bonus))

  Object.entries(results).forEach(([locationId, result]) => {
    if (!result) return
    result.rows.forEach((row) => {
      if (!rowsMap.has(row.baristaId)) {
        addRow(row.baristaId, row.name, 0)
      }
      const target = rowsMap.get(row.baristaId)!
      target.totals[locationId] = row.total
    })
  })

  const rows = Array.from(rowsMap.values()).map((row) => {
    const total = locations.reduce((sum, location) => sum + (row.totals[location.id] ?? 0), 0)
    return {
      ...row,
      overall: total,
    }
  })

  return rows
}

export function calculateGrandTotals(rows: SummaryRow[], locations: Location[]) {
  const byLocation: Record<string, number> = {}
  let overall = 0

  rows.forEach((row) => {
    locations.forEach((location) => {
      byLocation[location.id] = (byLocation[location.id] ?? 0) + (row.totals[location.id] ?? 0)
    })
    overall += row.overall
  })

  return { byLocation, overall }
}

