import { useEffect, useRef } from 'react'
import { CATEGORIES } from '../utils/categories'
import { MONTH_NAMES } from '../utils/date'

const navButton =
  'px-2 text-xs tracking-wide duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-sm disabled:cursor-not-allowed disabled:border disabled:border-line disabled:bg-soft disabled:text-[#A1A1AA] disabled:hover:translate-y-0 disabled:hover:bg-soft disabled:hover:shadow-none'

export default function MonthDetail({ month, onClose, onPrev, onNext }) {
  const ref = useRef(null)
  const timer = useRef(null)

  useEffect(() => {
    ref.current.showModal()
    return () => clearTimeout(timer.current)
  }, [])

  // Putar animasi keluar dulu, baru dialog benar-benar ditutup
  const requestClose = () => {
    const dialog = ref.current
    if (dialog.classList.contains('is-closing')) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dialog.close()
      return
    }
    dialog.classList.add('is-closing')
    timer.current = setTimeout(() => dialog.close(), 180)
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault()
        requestClose()
      }}
      onClick={(e) => e.target === e.currentTarget && requestClose()}
      aria-labelledby="detail-title"
      className="detail-modal m-auto w-[min(92vw,32rem)] rounded-xl border border-ink bg-white p-0 text-ink"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="whitespace-nowrap font-mono text-[11px] uppercase tracking-wide text-muted sm:text-xs sm:tracking-widest">
            {MONTH_NAMES[month.month - 1]} {month.year} • {month.age}
          </p>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Tutup"
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors duration-200 after:absolute after:-inset-1 after:content-[''] hover:border-ink hover:bg-ink hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <h2 id="detail-title" className="mt-4 break-words font-display text-3xl uppercase leading-tight sm:text-4xl">
          {month.title}
        </h2>
        <span className={`mt-3 inline-block rounded px-2.5 py-1 font-mono text-xs ${CATEGORIES[month.category].color}`}>
          {CATEGORIES[month.category].label}
        </span>

        {month.summary && (
          <p className="mt-4 whitespace-pre-line text-base leading-7">{month.summary}</p>
        )}

        <dl className="mt-6 divide-y divide-line border-y border-line text-sm leading-6">
          <div className="py-4">
            <dt className="mb-1 font-mono text-xs uppercase tracking-widest text-muted">Fase</dt>
            <dd className="font-semibold">{month.phase}</dd>
          </div>
          <div className="py-4">
            <dt className="mb-1 font-mono text-xs uppercase tracking-widest text-muted">{month.era}</dt>
            <dd className="text-muted">{month.eraContext}</dd>
          </div>
        </dl>

        {month.projects.length > 0 && (
          <div className="mt-5">
            <p className="eyebrow">Proyek selama masa D3</p>
            <ul className="flex flex-wrap gap-1.5">
              {month.projects.map((p) => <li key={p} className="tag">{p}</li>)}
            </ul>
          </div>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button type="button" onClick={onPrev} disabled={!onPrev} className={`btn-outline ${navButton}`}>
            ← Sebelumnya
          </button>
          <button type="button" onClick={onNext} disabled={!onNext} className={`btn-primary ${navButton}`}>
            Berikutnya →
          </button>
        </div>
      </div>
    </dialog>
  )
}