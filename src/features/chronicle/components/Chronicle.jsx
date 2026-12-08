import { useState } from "react";
import { useChronicle } from "../hooks/useChronicle";
import { END, MONTH_NAMES, monthKey } from "../utils/date";
import FilterBar from "./FilterBar";
import MilestoneCard from "./MilestoneCard";
import MonthCard from "./MonthCard";
import MonthDetail from "./MonthDetail";
import PillNav from "./PillNav";
import ViewControls from "./ViewControls";

const PERIODS = [
  { value: "kecil", label: "Awal & Masa Kecil", from: "2006-04", to: "2012-06" },
  { value: "sekolah", label: "SD–SMA", from: "2012-07", to: "2024-06" },
  { value: "kuliah", label: "Kuliah & Berkarya", from: "2024-07", to: monthKey(END.year, END.month) },
];

export default function Chronicle() {
  const { timeline, loading, error } = useChronicle();
  const [year, setYear] = useState("all");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("all");
  const [onlyNoted, setOnlyNoted] = useState(true);
  const [selected, setSelected] = useState(null); // contoh: "2006-04"

  const years = [...new Set(timeline.map((m) => m.year))];
  const q = query.trim().toLowerCase();
  const range = PERIODS.find((p) => p.value === period);

  const filtered = timeline.filter((m) => {
    const text =
      `${MONTH_NAMES[m.month - 1]} ${m.year} ${m.title} ${m.summary} ${m.phase} ${m.era}`.toLowerCase();
    return (
      (!onlyNoted || m.isMilestone || m.isSaved) &&
      (!range || (m.key >= range.from && m.key <= range.to)) &&
      (year === "all" || m.year === Number(year)) &&
      (category === "all" || m.category === category) &&
      text.includes(q)
    );
  });

  const index = timeline.findIndex((m) => m.key === selected);

  // Tahun dan periode saling menggantikan agar hasilnya tidak bentrok
  const chooseYear = (value) => {
    setYear(value);
    setPeriod("all");
  };

  const choosePeriod = (value) => {
    setPeriod(value);
    setYear("all");
  };

  return (
    <>
      <PillNav total={timeline.length} />

      <main className="container-page pb-10 pt-24">
        <div className="dot-grid fade-up rounded-lg border border-line px-6 py-12">
          <p className="eyebrow">
            April 2006 – {MONTH_NAMES[END.month - 1]} {END.year}
          </p>
          <h1 className="text-4xl font-bold uppercase sm:text-6xl">
            Daffa Chronicle
          </h1>
          <button
            type="button"
            onClick={() => setSelected("2006-04")}
            className="btn-primary mt-6"
          >
            Mulai dari awal →
          </button>
        </div>

        <FilterBar
          years={years}
          year={year}
          onYear={chooseYear}
          category={category}
          onCategory={setCategory}
          query={query}
          onQuery={setQuery}
        />

        <ViewControls
          onlyNoted={onlyNoted}
          onOnlyNoted={setOnlyNoted}
          total={timeline.length}
          periods={PERIODS}
          period={period}
          onPeriod={choosePeriod}
        />

        {loading && (
          <p className="mt-4 text-sm text-muted">Memuat catatan terbaru...</p>
        )}
        {error && (
          <p className="mt-4 text-sm text-muted">
            Catatan terbaru gagal dimuat, menampilkan data tersimpan.
          </p>
        )}
        {filtered.length === 0 && (
          <div className="mt-8">
            <p>Tidak ada bulan yang cocok.</p>
            {onlyNoted && (
              <button type="button" onClick={() => setOnlyNoted(false)} className="chip mt-3">
                Cari di semua bulan
              </button>
            )}
          </div>
        )}

        {onlyNoted && filtered.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((m) => (
              <MilestoneCard
                key={m.key}
                month={m}
                onOpen={() => setSelected(m.key)}
              />
            ))}
          </div>
        )}

        {!onlyNoted &&
          years.map((y) => {
            const months = filtered.filter((m) => m.year === y);
            if (months.length === 0) return null;

            return (
              <section key={y} aria-labelledby={`tahun-${y}`} className="mt-12">
                <div className="mb-4 flex items-center gap-4">
                  <h2
                    id={`tahun-${y}`}
                    className="font-display text-4xl leading-none tracking-wide sm:text-5xl"
                  >
                    {y}
                  </h2>
                  <span className="h-px flex-1 bg-line" aria-hidden="true" />
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  {months.map((m) => (
                    <MonthCard
                      key={m.key}
                      month={m}
                      onOpen={() => setSelected(m.key)}
                    />
                  ))}
                </div>
              </section>
            );
          })}
      </main>

      {index >= 0 && (
        <MonthDetail
          month={timeline[index]}
          onClose={() => setSelected(null)}
          onPrev={index > 0 ? () => setSelected(timeline[index - 1].key) : null}
          onNext={
            index < timeline.length - 1
              ? () => setSelected(timeline[index + 1].key)
              : null
          }
        />
      )}
    </>
  );
}