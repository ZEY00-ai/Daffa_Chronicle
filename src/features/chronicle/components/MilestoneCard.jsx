import { CATEGORIES } from '../utils/categories'
import { MONTH_NAMES } from '../utils/date'

export default function MilestoneCard({ month, onOpen }) {
  const category = CATEGORIES[month.category]

  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex min-w-0 flex-col items-start rounded-lg border border-ink bg-white p-4 text-left text-ink hover:shadow-[4px_4px_0_#18181B] motion-safe:transition motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:hover:-translate-y-0.5"
    >
      <span className="flex w-full items-baseline justify-between gap-3">
        <span className="font-script text-3xl leading-9">{MONTH_NAMES[month.month - 1]}</span>
        <span className="font-display text-3xl leading-none tracking-wide">{month.year}</span>
      </span>
      <span className="font-mono text-[11px] leading-4 text-muted">{month.age}</span>

      <span className={`mt-3 rounded px-2 py-0.5 font-mono text-[11px] ${category.color}`}>
        {category.label}
      </span>
      <span className="mt-2 break-words text-base font-semibold leading-6">{month.title}</span>
      {month.category === 'education' && (
        <span className="break-words text-sm leading-6">{month.phase}</span>
      )}
      <span className="mt-1 line-clamp-3 break-words text-sm leading-6 text-muted">{month.summary}</span>

      {month.isMilestone && month.projects.length > 0 && (
        <span className="mt-3 flex flex-wrap gap-1.5 border-t border-line pt-3">
          {month.projects.map((p) => (
            <span key={p} className="tag">{p}</span>
          ))}
        </span>
      )}
    </button>
  )
}