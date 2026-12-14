"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ALLERGENS, formatPrice, type Dish } from "@/data/menu";
import { photo } from "@/lib/asset";
import { lockScroll } from "@/lib/scroll";

type Props = { dish: Dish | null; catName: string; pos: number; total: number; onClose: () => void; onStep: (s: 1 | -1) => void };

/** Карточка блюда: панель справа на ПК, лист снизу на телефоне. Esc, фокус внутри, стрелки ← →. */
export function DishPanel({ dish, catName, pos, total, onClose, onStep }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  // последнее блюдо остаётся на экране, пока панель уезжает
  const [shown, setShown] = useState<Dish | null>(dish);
  if (dish && dish !== shown) setShown(dish);
  const isOpen = !!dish;

  useEffect(() => {
    if (!isOpen) return;
    opener.current = document.activeElement as HTMLElement;
    lockScroll(true);
    const t = window.setTimeout(() => box.current?.querySelector<HTMLElement>(".dp__close")?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && total > 1) onStep(1);
      if (e.key === "ArrowLeft" && total > 1) onStep(-1);
      if (e.key === "Tab" && box.current) {
        const f = Array.from(box.current.querySelectorAll<HTMLElement>("button, a[href]"));
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      lockScroll(false);
      document.removeEventListener("keydown", onKey);
      opener.current?.focus({ preventScroll: true });
    };
  }, [isOpen, onClose, onStep, total]);

  // при смене блюда — прокрутка панели наверх
  useEffect(() => {
    box.current?.querySelector(".dp__scroll")?.scrollTo(0, 0);
  }, [dish]);

  const d = shown;
  const p = d ? photo(d.photo) : null;

  return (
    <div className={`dp${isOpen ? " is-open" : ""}`} aria-hidden={!isOpen} inert={!isOpen}>
      <div className="dp__shade" onClick={onClose} />
      <div ref={box} className="dp__box" role="dialog" aria-modal="true" aria-labelledby="dp-title">
        {d && p && (
          <>
            <div className="dp__top">
              <span className="dp__count">
                {catName} · {String(pos + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              <div className="dp__nav">
                {total > 1 && (
                  <>
                    <button type="button" className="arrow-btn" aria-label="Попередня страва" onClick={() => onStep(-1)}>
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                      </svg>
                    </button>
                    <button type="button" className="arrow-btn" aria-label="Наступна страва" onClick={() => onStep(1)}>
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                      </svg>
                    </button>
                  </>
                )}
                <button type="button" className="arrow-btn dp__close" aria-label="Закрити картку страви" onClick={onClose}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="m3.5 3.5 9 9m0-9-9 9" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="dp__scroll" data-lenis-prevent>
              <div className="dp__ph" key={d.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.l} srcSet={`${p.s} 720w, ${p.l} 1600w`} sizes="(max-width: 700px) 100vw, 560px" width={p.w} height={p.h} alt={d.name} style={d.pos ? { objectPosition: d.pos } : undefined} />
              </div>
              <div className="dp__body" key={d.id + "b"}>
                <span className="dp__it">{d.it}</span>
                <h2 id="dp-title" className="dp__name">
                  {d.name}
                </h2>
                <div className="dp__tags">
                  {d.signature && <span className="tag tag--gold">Фірмова страва</span>}
                  {d.veg && <span className="tag">Вегетаріанська</span>}
                  {!d.allergens.includes("gluten") && <span className="tag">Без глютену</span>}
                </div>
                <p className="dp__desc">{d.desc}</p>

                <dl className="dp__facts">
                  <div>
                    <dt>Вихід</dt>
                    <dd>{d.weight}</dd>
                  </div>
                  <div>
                    <dt>Ціна</dt>
                    <dd className="dp__price">{formatPrice(d.price)}</dd>
                  </div>
                </dl>

                <div className="dp__block">
                  <h3>Склад</h3>
                  <ul className="dp__ingr">
                    {d.ingredients.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>

                <div className="dp__block">
                  <h3>Алергени</h3>
                  {d.allergens.length ? (
                    <ul className="dp__all">
                      {d.allergens.map((a) => (
                        <li key={a}>{ALLERGENS[a]}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="small">Основних алергенів немає.</p>
                  )}
                </div>

                <p className="small dp__note">Ціна й вага — демонстраційні. Про алергію чи особливе харчування скажіть офіціанту — підлаштуємо страву.</p>

                <Link href="/booking/" className="btn btn--gold dp__cta">
                  Забронювати столик <span className="btn__arrow" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
