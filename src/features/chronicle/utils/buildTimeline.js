import { ERAS, MILESTONES, PHASES } from '../../../data/phases'
import { formatAge, listMonths, monthKey } from './date'

// ambil periode terakhir yang sudah dimulai pada bulan tersebut
const findPeriod = (periods, key) => periods.findLast((p) => p.start <= key)

export function buildTimeline(rows = []) {
  const saved = new Map(rows.map((row) => [monthKey(row.year, row.month), row]))

  return listMonths().map(({ year, month }) => {
    const key = monthKey(year, month)
    const phase = findPeriod(PHASES, key)
    const era = findPeriod(ERAS, key)
    const milestone = MILESTONES[key]
    const row = saved.get(key)

    return {
      key,
      year,
      month,
      age: formatAge(year, month),
      phase: phase.name,
      projects: phase.projects ?? [],
      era: row?.era || era.name,
      eraContext: era.context,
      title: row?.title ?? milestone?.title ?? phase.name,
      summary: row?.summary || milestone?.summary || phase.summary,
      category: row?.category ?? milestone?.category ?? phase.category,
      isMilestone: Boolean(milestone),
      isSaved: Boolean(row),
    }
  })
}