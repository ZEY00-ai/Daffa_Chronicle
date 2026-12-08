import { useEffect, useId, useRef, useState } from "react";
import { CATEGORIES } from "../utils/categories";

function Select({ label, value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);
  const listRef = useRef(null);
  const id = useId();
  const selected = Math.max(0, options.findIndex((o) => o.value === value));

  // Saat dibuka: fokus ke daftar dan posisikan item terpilih di tengah
  useEffect(() => {
    if (!open) return;
    const list = listRef.current;
    const item = list.children[selected];
    list.focus({ preventScroll: true });
    list.scrollTop = item.offsetTop - (list.clientHeight - item.clientHeight) / 2;
  }, [open, selected]);

  const openMenu = () => {
    setActive(selected);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    buttonRef.current.focus({ preventScroll: true });
  };

  const choose = (i) => {
    onChange(options[i].value);
    close();
  };

  const move = (i) => {
    const next = Math.min(options.length - 1, Math.max(0, i));
    const list = listRef.current;
    const item = list.children[next];
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop - 6;
    const bottom = item.offsetTop + item.offsetHeight;
    if (bottom > list.scrollTop + list.clientHeight)
      list.scrollTop = bottom - list.clientHeight + 6;
    setActive(next);
  };

  const onListKey = (e) => {
    const actions = {
      ArrowDown: () => move(active + 1),
      ArrowUp: () => move(active - 1),
      Home: () => move(0),
      End: () => move(options.length - 1),
      Enter: () => choose(active),
      " ": () => choose(active),
      Escape: close,
    };
    if (e.key === "Tab") return close();
    if (!actions[e.key]) return;
    e.preventDefault();
    actions[e.key]();
  };

  return (
    <div
      ref={wrapRef}
      className="relative min-w-0"
      onBlur={(e) => !wrapRef.current.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${label}: ${options[selected].label}`}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => (open ? close() : openMenu())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            openMenu();
          }
        }}
        className="control flex items-center justify-between gap-2"
      >
        <span className="truncate">{options[selected].label}</span>
        <svg viewBox="0 0 24 24" className="control-chevron h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <ul
        ref={listRef}
        id={id}
        role="listbox"
        tabIndex={-1}
        aria-label={label}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        data-open={open}
        onKeyDown={onListKey}
        className="menu"
      >
        {options.map((o, i) => (
          <li
            key={o.value}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === selected}
            data-active={i === active}
            onMouseMove={() => setActive(i)}
            onClick={() => choose(i)}
            className="menu-item"
          >
            <span className="flex min-w-0 items-center gap-2">
              {o.color && <span className={`h-3 w-3 shrink-0 rounded-full border border-ink/20 ${o.color}`} />}
              <span className="truncate">{o.label}</span>
            </span>
            {i === selected && <span aria-hidden="true">✓</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FilterBar({ years, year, onYear, category, onCategory, query, onQuery }) {
  const yearOptions = [
    { value: "all", label: "Semua tahun" },
    ...years.map((y) => ({ value: String(y), label: String(y) })),
  ];
  const categoryOptions = [
    { value: "all", label: "Semua kategori" },
    ...Object.entries(CATEGORIES).map(([value, c]) => ({ value, label: c.label, color: c.color })),
  ];

  return (
    <div className="relative z-20 mt-6 grid grid-cols-2 gap-3 sm:grid-cols-[11rem_13rem_1fr]">
      <Select label="Pilih tahun" value={year} options={yearOptions} onChange={onYear} />
      <Select label="Pilih kategori" value={category} options={categoryOptions} onChange={onCategory} />
      <input
        type="search"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        placeholder="Cari bulan atau cerita..."
        aria-label="Cari"
        className="control col-span-2 sm:col-span-1"
      />
    </div>
  );
}