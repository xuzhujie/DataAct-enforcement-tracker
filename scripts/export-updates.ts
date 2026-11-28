// 导出最近更新为 public/data/updates.json，
// 供九号舆情工作台（妙搭应用）通过 raw.githubusercontent.com 机读消费。
// 说明：本仓库尚无公开执法案件（enforcementCases 为空），
// 因此导出维护变更日志 CHANGE_LOG；案件数据出现后将优先导出案件。
import { mkdirSync, writeFileSync } from 'node:fs'
import { COUNTRY_RECORDS, DATA_AS_OF } from '../src/data/registry'
import { buildEnforcementCaseRegister } from '../src/data/cases'
import { CHANGE_LOG } from '../src/data/changelog'

const ITEM_LIMIT = 8
const SUMMARY_LIMIT = 200

const cases = buildEnforcementCaseRegister(COUNTRY_RECORDS)

let items
if (cases.length > 0) {
  items = cases.slice(0, ITEM_LIMIT).map((item) => ({
    title: `${item.entity} · ${item.authorityName}`,
    link: item.sourceUrls[0] ?? '',
    date: item.decisionDate,
    summary: `${item.measure}${item.amountEur ? ` · 金额 €${item.amountEur.toLocaleString('en-US')}` : ''} · ${item.issue}`.slice(0, SUMMARY_LIMIT),
  }))
} else {
  items = CHANGE_LOG.slice(0, ITEM_LIMIT).map((entry) => ({
    title: entry.summary.slice(0, 60) + (entry.summary.length > 60 ? '…' : ''),
    link: entry.sourceUrls[0] ?? '',
    date: entry.date,
    summary: entry.summary.slice(0, SUMMARY_LIMIT),
  }))
}

const updatedAt = items.reduce((latest, item) => item.date > latest ? item.date : latest, DATA_AS_OF)

const payload = {
  updated_at: updatedAt,
  source: cases.length > 0
    ? 'dataact-enforcement-tracker src/data/registry.ts'
    : 'dataact-enforcement-tracker src/data/changelog.ts',
  items,
}

mkdirSync('public/data', { recursive: true })
writeFileSync('public/data/updates.json', JSON.stringify(payload, null, 2) + '\n')
console.log(`exported ${items.length} items to public/data/updates.json`)
