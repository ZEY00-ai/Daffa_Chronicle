import { CATEGORIES } from '../utils/categories'
import { MONTH_NAMES } from '../utils/date'

export default function MonthCard({ month, onOpen }) {
  const noted = month.isMilestone || month.isSaved

  return (
    <button
      type="button"
      onClick={onOpen}
      className={`month-card ${noted ? 'month-card--noted' : ''}`}
    >
      <span className="font-script text-2xl leading-8 text-ink">
        {MONTH_NAMES[month.month - 1]}
      </span>
      <span className="font-mono text-[11px] leading-4 text-muted">{month.age}</span>
      {noted && (
        <span className="mt-auto block max-w-full pt-1.5">
          <span className={`inline-block max-w-full rounded border border-ink/20 px-2 py-1 align-top ${CATEGORIES[month.category].color}`}>
            <span className="line-clamp-2 break-words text-xs font-semibold leading-4">
              {month.title}
            </span>
          </span>
        </span>
      )}
    </button>
  )
}