import styles from './RevenueStats.module.css'
import { formatCurrency } from '../utils/payroll'
import {calcShare, type RevenueStatsData} from '../utils/revenueStats'
import { formatShare } from '../utils/revenueStats'

type RevenueStatsProps = {
  data: RevenueStatsData
}

export function RevenueStats({ data }: RevenueStatsProps) {
  if (!data?.rows.length) return null

  return (
    <section className={styles.section}>
      <header className={styles.header}>
        <div>
          <p className={styles.label}>Статистика по выручке</p>
          <h2>Проценты и ЗП как доля revenue</h2>
        </div>
        <div className={styles.summary}>
          <div>
            <span>Проценты, сеть</span>
            <strong>{formatShare(calcShare(data.totals.percent, data.totals.revenue))}</strong>
          </div>
          <div>
            <span>ЗП, сеть</span>
            <strong>{formatShare(calcShare(data.totals.wage, data.totals.revenue))}</strong>
          </div>
        </div>
      </header>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Точка</th>
              <th>Выручка</th>
              <th>Проценты</th>
              <th>ЗП</th>
            </tr>
          </thead>
          <tbody>
            {data.rows.map((stat) => (
              <tr key={stat.id}>
                <td>{stat.title}</td>
                <td>{formatCurrency(stat.revenue)}</td>
                <td>{formatShare(stat.percentShare)}</td>
                <td>{formatShare(stat.wageShare)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

