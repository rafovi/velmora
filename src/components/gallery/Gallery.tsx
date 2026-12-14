"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GALLERY, GALLERY_CATS, type GalleryCat } from "@/data/gallery";
import { FadeImg } from "../FadeImg";
import { Lightbox } from "./Lightbox";

type Filter = GalleryCat | "all";

/**
 * Асимметричная сетка: повторяющийся рисунок рядов (ширина × высота плиток) для 12, 6 и 2 колонок.
 * Ряды всегда заполнены целиком; в последнем неполном ряду последняя плитка добирает остаток.
 */
type Row = [number, number][];
const PATTERNS: Record<12 | 6 | 2, Row[]> = {
  12: [
    [[5, 4], [4, 4], [3, 4]],
    [[3, 3], [6, 3], [3, 3]],
    [[4, 4], [3, 4], [5, 4]],
    [[7, 4], [5, 4]],
  ],
  6: [
    [[3, 3], [3, 3]],
    [[2, 3], [2, 3], [2, 3]],
    [[4, 3], [2, 3]],
  ],
  2: [[[1, 2], [1, 2]], [[2, 2]]],
};
function spans(n: number, cols: 12 | 6 | 2) {
  const out: [number, number][] = [];
  const rows = PATTERNS[cols];
  let r = 0;
  while (out.length < n) {
    const row = rows[r % rows.length].map((x) => [...x] as [number, number]);
    const take = row.slice(0, n - out.length);
    if (take.length < row.length) {
      // неполный ряд: растягиваем плитки на всю ширину
      const per = Math.floor(cols / take.length);
      take.forEach((t, k) => (t[0] = k === take.length - 1 ? cols - per * (take.length - 1) : per));
    }
    out.push(...take);
    r++;
  }
  return out;
}

export function Gallery() {
  const [cat, setCat] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);
  const list = useMemo(() => (cat === "all" ? GALLERY : GALLERY.filter((g) => g.cat === cat)), [cat]);
  const sizes = useMemo(() => ({ 12: spans(list.length, 12), 6: spans(list.length, 6), 2: spans(list.length, 2) }), [list.length]);
  const pending = useRef<string | null>(null);

  // ?cat= в адресе
  useEffect(() => {
    // раздел из адреса запоминаем сразу (чтобы запись адреса его не стёрла), применяем в следующем кадре
    const q = new URLSearchParams(location.search).get("cat") as Filter | null;
    if (!(q && GALLERY_CATS.some((c) => c.id === q))) return;
    pending.current = q;
    const raf = requestAnimationFrame(() => setCat(q));
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => {
    if (pending.current) {
      if (cat !== pending.current) return;
      pending.current = null;
    }
    const url = new URL(location.href);
    if (cat === "all") url.searchParams.delete("cat");
    else url.searchParams.set("cat", cat);
    history.replaceState(history.state, "", url.pathname + url.search);
  }, [cat]);

  const tabs: { id: Filter; name: string; n: number }[] = [
    { id: "all", name: "Усі", n: GALLERY.length },
    ...GALLERY_CATS.map((c) => ({ ...c, n: GALLERY.filter((g) => g.cat === c.id).length })),
  ];

  return (
    <section className="gal wrap" aria-label="Фотографії">
      <div className="gal__tabs" role="group" aria-label="Категорії галереї" data-rv="up">
        {tabs.map((t) => (
          <button key={t.id} type="button" className="gal__tab" aria-pressed={cat === t.id} onClick={() => setCat(t.id)}>
            {t.name}
            <sup>{t.n}</sup>
          </button>
        ))}
      </div>

      <ul className="gal__grid" key={cat}>
        {list.map((g, i) => (
          <li
            key={g.photo}
            className="gal__item"
            style={
              {
                "--k": Math.min(i, 12),
                "--c12": sizes[12][i][0],
                "--r12": sizes[12][i][1],
                "--c6": sizes[6][i][0],
                "--r6": sizes[6][i][1],
                "--c2": sizes[2][i][0],
                "--r2": sizes[2][i][1],
              } as React.CSSProperties
            }
          >
            <button type="button" className="gal__btn" onClick={() => setOpen(i)} aria-label={`Відкрити фото: ${g.alt}`} aria-haspopup="dialog">
              <FadeImg name={g.photo} alt={g.alt} sizes="(max-width: 699px) 50vw, (max-width: 1099px) 34vw, 34vw" />
              <span className="gal__cap" aria-hidden="true">
                {GALLERY_CATS.find((c) => c.id === g.cat)?.name}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox items={list} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}
