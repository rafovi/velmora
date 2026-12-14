"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MENU, formatPrice, type Dish } from "@/data/menu";
import { scrollToTarget } from "@/lib/scroll";
import { DishPanel } from "./DishPanel";
import { FadeImg } from "../FadeImg";

type Filter = "veg" | "gf" | "sig";
const FILTERS: { id: Filter; label: string }[] = [
  { id: "veg", label: "Вегетаріанське" },
  { id: "gf", label: "Без глютену" },
  { id: "sig", label: "Фірмові страви" },
];
const test: Record<Filter, (d: Dish) => boolean> = {
  veg: (d) => !!d.veg,
  gf: (d) => !d.allergens.includes("gluten"),
  sig: (d) => !!d.signature,
};

const Chevron = ({ dir }: { dir: "l" | "r" }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d={dir === "l" ? "M10 3 5 8l5 5" : "m6 3 5 5-5 5"} fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export function MenuBrowser() {
  const [cat, setCat] = useState(MENU[0].id);
  const [filters, setFilters] = useState<Filter[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ l: false, r: false });

  const category = MENU.find((c) => c.id === cat) ?? MENU[0];
  const dishes = useMemo(() => category.dishes.filter((d) => filters.every((f) => test[f](d))), [category, filters]);
  const counts = useMemo(() => Object.fromEntries(MENU.map((c) => [c.id, c.dishes.filter((d) => filters.every((f) => test[f](d))).length])), [filters]);

  // ?cat= из адреса (и обратно в адрес без перезагрузки)
  const pending = useRef<string | null>(null);
  useEffect(() => {
    // раздел из адреса запоминаем сразу (чтобы запись адреса его не стёрла), применяем в следующем кадре
    const q = new URLSearchParams(location.search).get("cat");
    if (!(q && MENU.some((c) => c.id === q) && q !== MENU[0].id)) return;
    pending.current = q;
    const raf = requestAnimationFrame(() => setCat(q));
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => {
    // пока раздел из адреса не применён — адрес не трогаем
    if (pending.current) {
      if (cat !== pending.current) return;
      pending.current = null;
    }
    const url = new URL(location.href);
    url.searchParams.set("cat", cat);
    history.replaceState(history.state, "", url.pathname + url.search);
  }, [cat]);

  // Золотая полоска под активной вкладкой + стрелки по краям ленты
  const measure = useCallback(() => {
    const t = tabs.current;
    if (!t) return;
    const a = t.querySelector<HTMLElement>('[aria-selected="true"]');
    if (a && bar.current) {
      bar.current.style.transform = `translateX(${a.offsetLeft}px) scaleX(${a.offsetWidth / 100})`;
    }
    setEdges({ l: t.scrollLeft > 4, r: t.scrollLeft + t.clientWidth < t.scrollWidth - 4 });
  }, []);
  useEffect(() => {
    measure();
    const t = tabs.current;
    if (!t) return;
    const a = t.querySelector<HTMLElement>('[aria-selected="true"]');
    a?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    t.addEventListener("scroll", measure, { passive: true });
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      t.removeEventListener("scroll", measure);
    };
  }, [cat, measure]);

  const pick = (id: string) => {
    if (id === cat) return;
    setCat(id);
    // если лента уже прилипла — возвращаемся к началу раздела
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) scrollToTarget(el);
  };

  const onKeyTabs = (e: React.KeyboardEvent) => {
    const i = MENU.findIndex((c) => c.id === cat);
    let n = -1;
    if (e.key === "ArrowRight") n = (i + 1) % MENU.length;
    if (e.key === "ArrowLeft") n = (i - 1 + MENU.length) % MENU.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = MENU.length - 1;
    if (n < 0) return;
    e.preventDefault();
    pick(MENU[n].id);
    requestAnimationFrame(() => tabs.current?.querySelector<HTMLElement>(`#tab-${MENU[n].id}`)?.focus());
  };

  const toggle = (f: Filter) => setFilters((v) => (v.includes(f) ? v.filter((x) => x !== f) : [...v, f]));
  const nudge = (d: number) => tabs.current?.scrollBy({ left: d * tabs.current.clientWidth * 0.6, behavior: "smooth" });

  const idx = open ? dishes.findIndex((d) => d.id === open) : -1;

  return (
    <div className="mb" ref={top}>
      <div className="mbar">
        <div className="wrap mbar__in">
          <div className="mtabs">
            <button type="button" className="arrow-btn mtabs__arr mtabs__arr--l" aria-label="Попередні розділи" onClick={() => nudge(-1)} hidden={!edges.l} tabIndex={-1}>
              <Chevron dir="l" />
            </button>
            <div ref={tabs} className="mtabs__list" role="tablist" aria-label="Розділи меню" onKeyDown={onKeyTabs}>
              {MENU.map((c) => (
                <button
                  key={c.id}
                  id={`tab-${c.id}`}
                  type="button"
                  role="tab"
                  aria-selected={c.id === cat}
                  aria-controls="menu-panel"
                  tabIndex={c.id === cat ? 0 : -1}
                  className="mtab"
                  onClick={() => pick(c.id)}
                >
                  {c.name}
                  <sup>{counts[c.id]}</sup>
                </button>
              ))}
              <span ref={bar} className="mtabs__bar" aria-hidden="true" />
            </div>
            <button type="button" className="arrow-btn mtabs__arr mtabs__arr--r" aria-label="Наступні розділи" onClick={() => nudge(1)} hidden={!edges.r} tabIndex={-1}>
              <Chevron dir="r" />
            </button>
          </div>
          <div className="mfilters" role="group" aria-label="Фільтри">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" className="chip" aria-pressed={filters.includes(f.id)} onClick={() => toggle(f.id)}>
                <span className="chip__box" aria-hidden="true" />
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section id="menu-panel" className="wrap mcat" role="tabpanel" aria-labelledby={`tab-${cat}`}>
        <header className="mcat__head" key={"h-" + cat}>
          <span className="mcat__it">{category.it}</span>
          <h2 className="h2 mcat__title">{category.name}</h2>
          <p className="small mcat__note">
            {category.note} <span aria-live="polite">· {dishes.length} {plural(dishes.length)}</span>
          </p>
        </header>

        {dishes.length ? (
          <ul className="mgrid" key={"g-" + cat + filters.join()}>
            {dishes.map((d, k) => (
              <li key={d.id} className="mcard" style={{ ["--k" as string]: k }}>
                <button type="button" className="mcard__btn" onClick={() => setOpen(d.id)} aria-haspopup="dialog">
                  <span className="mcard__ph">
                    <FadeImg name={d.photo} alt="" pos={d.pos} sizes="(max-width: 599px) 34vw, (max-width: 1099px) 46vw, 30vw" />
                    {d.signature && <span className="mcard__sig">Фірмова</span>}
                  </span>
                  <span className="mcard__body">
                    <span className="mcard__it">{d.it}</span>
                    <span className="mcard__name">{d.name}</span>
                    <span className="mcard__desc">{d.desc}</span>
                    <span className="mcard__meta">
                      <span>
                        {d.weight}
                        {d.veg && <i title="Вегетаріанська"> · вег</i>}
                      </span>
                      <b>{formatPrice(d.price)}</b>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mempty">
            <p className="lead">У цьому розділі немає страв за обраними фільтрами.</p>
            <button type="button" className="btn btn--line btn--sm" onClick={() => setFilters([])}>
              Скинути фільтри
            </button>
          </div>
        )}

        <p className="small mcat__foot">
          Ціни, вага та склад — демонстраційні. Алергени вказано в картці страви; якщо маєте алергію, повідомте офіціанта.
        </p>
      </section>

      <DishPanel
        dish={idx >= 0 ? dishes[idx] : null}
        catName={category.name}
        pos={idx}
        total={dishes.length}
        onClose={() => setOpen(null)}
        onStep={(s) => setOpen(dishes[(idx + s + dishes.length) % dishes.length].id)}
      />
    </div>
  );
}

function plural(n: number) {
  const a = n % 10,
    b = n % 100;
  if (a === 1 && b !== 11) return "страва";
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return "страви";
  return "страв";
}
