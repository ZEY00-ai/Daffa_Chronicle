export default function ViewControls({ onlyNoted, onOnlyNoted, total, periods, period, onPeriod }) {
  const periodOptions = [{ value: "all", label: "Semua periode" }, ...periods];

  return (
    <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div role="group" aria-label="Lompat periode" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {periodOptions.map((p) => (
          <button
            key={p.value}
            type="button"
            aria-pressed={period === p.value}
            onClick={() => onPeriod(p.value)}
            className="chip"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div role="group" aria-label="Mode tampilan" className="view-toggle">
        <button type="button" aria-pressed={onlyNoted} onClick={() => onOnlyNoted(true)} className="view-option">
          Hanya ada catatan
        </button>
        <button type="button" aria-pressed={!onlyNoted} onClick={() => onOnlyNoted(false)} className="view-option">
          Semua bulan ({total})
        </button>
      </div>
    </div>
  );
}