import { Building2, Database, Gavel, Inbox } from 'lucide-react'
import type { CountryMetricCard } from '../data/metrics'
import { getCountryMetricCards } from '../data/metrics'
import type { CountryMetrics, CountryRecord, CoverageMetrics } from '../data/types'
import StatusTag from './StatusTag'

interface MetricStripProps {
  record: CountryRecord
  metrics: CountryMetrics
  coverageMetrics: CoverageMetrics
}

export default function MetricStrip({ record, metrics, coverageMetrics }: MetricStripProps) {
  const blocks = getCountryMetricCards(record, metrics, coverageMetrics)
  const metricIcons: Record<CountryMetricCard['field'], typeof Building2> = {
    authority: Building2,
    complaint_route: Inbox,
    penalty_schedule: Gavel,
    published_penalty: Database,
  }

  return (
    <section className="metric-strip" aria-label={`${record.name} 核心指标`}>
      {blocks.map(({ field, label, value, note, status, accent }) => {
        const Icon = metricIcons[field]
        return (
          <article className="metric-block" key={field}>
            <div className="metric-block__topline">
              <span>{label}</span>
              <div className="metric-block__status">
                <StatusTag status={status} />
                <Icon aria-hidden="true" size={18} strokeWidth={1.7} />
              </div>
            </div>
            <strong className={accent ? 'metric-block__value metric-block__value--penalty' : 'metric-block__value'}>{value}</strong>
            <p>{note}</p>
          </article>
        )
      })}
    </section>
  )
}
