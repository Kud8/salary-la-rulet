import styles from './SummaryTable.module.css'
import type { Barista, Location } from '../data/locations'
import type { LocationResult } from '../types/payroll'
import { formatCurrency } from '../utils/payroll'
import { buildSummaryRows, calculateGrandTotals } from '../utils/summary'

type BonusAdjustment = {
  amount: number
  note: string
}

type SummaryTableProps = {
  locations: Location[]
  baristas: Barista[]
  results: Record<string, LocationResult>
  adjustments: Record<string, BonusAdjustment>
  onAdjustmentChange: (baristaId: string, partial: Partial<BonusAdjustment>) => void
  onExport: () => void
}

export function SummaryTable({
  locations,
  baristas,
  results,
  adjustments,
  onAdjustmentChange,
  onExport,
}: SummaryTableProps) {
  const hasData = Object.keys(results).length > 0

  if (!hasData) {
    return null
  }

  const rows = buildSummaryRows(locations, baristas, results)
  const grandTotals = calculateGrandTotals(rows, locations)
  const bonusTotal = rows.reduce((sum, row) => sum + (adjustments[row.baristaId]?.amount ?? 0), 0)

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2>Сводная таблица по всем точкам</h2>
        <button type="button" className={styles.exportButton} onClick={onExport}>
          Выгрузить всё в CSV
        </button>
      </div>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
          <tr>
            <th>Сотрудник</th>
            {locations.map((location) => (
                <th key={location.id}>{location.title}</th>
            ))}
            <th>Бонус</th>
            <th>Сумма</th>
            <th>Комментарий</th>
          </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const adjustment = adjustments[row.baristaId] ?? { amount: 0, note: '' }
              const totalWithBonus = row.overall + adjustment.amount

              return (
                  <tr key={row.baristaId} className={row.bonus > 0 ? styles.bonusRow : undefined}>
                    <td>{row.name}</td>
                    {locations.map((location) => (
                        <td key={`${row.baristaId}-${location.id}`}>
                          {formatCurrency(row.totals[location.id] ?? 0)}
                        </td>
                    ))}
                    <td className={styles.bonusCell}>
                      <input
                          type="number"
                          inputMode="numeric"
                          className={styles.numberInput}
                          value={adjustment.amount}
                          onChange={(event) =>
                              onAdjustmentChange(row.baristaId, {amount: Number(event.target.value)})
                          }
                      />
                    </td>
                    <td className={styles.totalCell}>{formatCurrency(totalWithBonus)}</td>
                    <td className={styles.noteCell}>
                      <input
                          type="text"
                          className={styles.noteInput}
                          placeholder="Комментарий"
                          value={adjustment.note}
                          onChange={(event) => onAdjustmentChange(row.baristaId, {note: event.target.value})}
                      />
                    </td>
                  </tr>
              )
            })}
          </tbody>
          <tfoot>
          <tr>
            <td>Итого</td>
            {locations.map((location) => (
                <td key={`total-${location.id}`}>{formatCurrency(grandTotals.byLocation[location.id] ?? 0)}</td>
            ))}
            <td>{formatCurrency(bonusTotal)}</td>
            <td>{formatCurrency(grandTotals.overall + bonusTotal)}</td>
            <td/>
          </tr>
          </tfoot>
        </table>
      </div>
    </section>
  )
}

