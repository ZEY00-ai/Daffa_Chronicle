function formatDurasi(totalBulan) {
  const tahun = Math.floor(totalBulan / 12);
  const bulan = totalBulan % 12;

  return [tahun && `${tahun} thn`, bulan && `${bulan} bln`]
    .filter(Boolean)
    .join(" ");
}

export default function PillNav({ total = 249 }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-2 pt-2">
      <nav
        aria-label="Navigasi Chronicle"
        className="pill-nav pointer-events-auto flex h-12 max-w-full items-center gap-2 rounded-full bg-ink p-1.5 text-white"
      >
        <a
          href="https://daffaabrar.vercel.app/"
          className="pill-back relative flex h-9 items-center gap-2 whitespace-nowrap rounded-full px-3 text-[11px] font-semibold uppercase tracking-wide after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] sm:text-xs sm:tracking-wider"
        >
          <span className="pill-arrow" aria-hidden="true">←</span>
          Kembali ke Portofolio
        </a>
        <span className="pill-badge mr-1 flex h-7 shrink-0 items-center whitespace-nowrap rounded-full bg-white px-2.5 font-mono text-[11px] font-medium tabular-nums text-ink sm:px-3">
          {formatDurasi(total)}
        </span>
      </nav>
    </header>
  );
}