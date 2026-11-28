import type { CountryMetrics, CountryRecord, CoverageMetrics, VerificationStatus } from './types'
import { getCountryEvidenceStatus, type CountryEvidenceField } from '../lib/field-status'
import { formatCoverage, formatDate } from '../lib/format'

export interface CountryMetricCard {
  field: CountryEvidenceField
  label: string
  value: string
  note: string
  status: VerificationStatus
  accent?: boolean
}

export function publishedPenaltyLabel(record: CountryRecord): string {
  if (record.enforcementSummary.publishedPenaltyStatus === 'not_located') {
    return '未定位到公开处罚决定'
  }
  if (record.enforcementSummary.publishedPenaltyStatus === 'pending') {
    return '待核验'
  }
  if (record.enforcementSummary.publishedPenaltyCount === 0) {
    return '已核验：0 项公开处罚'
  }
  return `${record.enforcementSummary.publishedPenaltyCount ?? '—'} 项公开处罚`
}

export function getCountryMetrics(record: CountryRecord): CountryMetrics {
  return {
    authorityCount: record.competentAuthorities.length,
    complaintRouteCount: record.complaintRoutes.length,
    penaltyTierCount: record.penaltySchedule.length,
    publishedPenaltyLabel: publishedPenaltyLabel(record),
    publishedPenaltyCount: record.enforcementSummary.publishedPenaltyCount,
    publishedPenaltyAmountEur: record.enforcementSummary.publishedPenaltyAmountEur,
    verifiedIssueCount: record.issues.filter((issue) => issue.status === 'verified').length,
    pendingIssueCount: record.issues.filter((issue) => issue.status === 'pending').length,
    applicableFrom: record.applicableFrom,
    nationalActEffectiveFrom: record.nationalActEffectiveFrom,
  }
}

export function getCountryMetricCards(record: CountryRecord, metrics: CountryMetrics, coverageMetrics: CoverageMetrics): CountryMetricCard[] {
  const authority = record.competentAuthorities[0]
  const intake = record.complaintRoutes[0]
  const topTier = record.penaltySchedule[0]

  return [
    {
      field: 'authority',
      label: '主管机构',
      value: authority?.nameEn ?? '待补齐',
      note: authority?.name ?? '暂无已核验主管机构',
      status: getCountryEvidenceStatus(record, 'authority'),
    },
    {
      field: 'complaint_route',
      label: '投诉入口',
      value: intake ? '在线投诉 / 报告' : '待补齐',
      note: intake ? `${metrics.complaintRouteCount} 个在线入口 · ${intake.submissionMode}` : '未填入未经核验的入口',
      status: getCountryEvidenceStatus(record, 'complaint_route'),
    },
    {
      field: 'penalty_schedule',
      label: '法定罚款上限',
      value: topTier?.label ?? '—',
      note: topTier?.maximum ?? '该国罚则待核验',
      status: getCountryEvidenceStatus(record, 'penalty_schedule'),
      accent: Boolean(topTier),
    },
    {
      field: 'published_penalty',
      label: '已公开处罚',
      value: metrics.publishedPenaltyLabel,
      note: `${formatCoverage(record.coverage)} · EU-27 ${coverageMetrics.deepCount} 已核验 / ${coverageMetrics.partialCount} 部分 / ${coverageMetrics.queueCount} 待补齐 · 法律字段快照 ${formatDate(record.lastVerifiedAt)}`,
      status: getCountryEvidenceStatus(record, 'published_penalty'),
    },
  ]
}

export function getCoverageMetrics(records: CountryRecord[]): CoverageMetrics {
  return {
    totalTrackedCountries: records.length,
    deepCount: records.filter((record) => record.coverage === 'deep').length,
    partialCount: records.filter((record) => record.coverage === 'partial').length,
    queueCount: records.filter((record) => record.coverage === 'queue').length,
    plannedCount: records.filter((record) => record.coverage === 'planned').length,
  }
}
