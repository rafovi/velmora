"use client";

import { useEffect, useRef, useState } from "react";
import { GALLERY_CATS, type GalleryItem } from "@/data/gallery";
import { photo } from "@/lib/asset";
import { lockScroll } from "@/lib/scroll";

type Props = { items: GalleryItem[]; index: number | null; onClose: () => void; onIndex: (i: number) => void };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Полноэкранный просмотр: стрелки, ← →, Esc, свайп (палец/мышь), счётчик.
 * Свайп засчитывается от 60 px; сдвиг меньше 8 px — это просто нажатие.
 */
export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const isOpen = index !== null;
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const [loaded, setLoaded] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  // последнее фото остаётся на экране, пока просмотр закрывается
  const [i, setI] = useState(index ?? 0);
  if (index !== null && index !== i) setI(index);
  const item = items[i];

  const step = (s: 1 | -1) => {
    if (index === null || items.length < 2) return;
    setDir(s);
    onIndex((index + s + items.length) % items.length);
  };

  useEffect(() => {
    if (!isOpen) return;
    opener.current = document.activeElement as HTMLElement;
    lockScroll(true);
    const t = window.setTimeout(() => root.current?.querySelector<HTMLElement>(".lb__close")?.focus({ preventScroll: true }), 60);
    return () => {
      window.clearTimeout(t);
      lockScroll(false);
      opener.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (index === null) return;
    const go = (s: 1 | -1) => {
      if (items.length < 2) return;
      setDir(s);
      onIndex((index + s + items.length) % items.length);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab" && root.current) {
        const f = Array.from(root.current.querySelectorAll<HTMLElement>("button"));
        const k = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && k <= 0) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && k === f.length - 1) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose, onIndex]);

  // Соседние фото — заранее
  useEffect(() => {
    if (index === null) return;
    [1, -1].forEach((s) => {
      const n = items[(index + s + items.length) % items.length];
      if (n) {
        const img = new Image();
        img.src = photo(n.photo).l;
      }
    });
  }, [index, items]);

  // Свайп
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const onDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !frame.current) return;
    const dx = e.clientX - d.x;
    frame.current.style.transition = "none";
    frame.current.style.transform = `translateX(${dx}px)`;
    frame.current.style.opacity = String(1 - Math.min(Math.abs(dx) / 600, 0.4));
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    const f = frame.current;
    if (!d || !f) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    f.style.transition = "";
    f.style.transform = "";
    f.style.opacity = "";
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    else if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && e.target === e.currentTarget) onClose();
  };

  const p = item ? photo(item.photo) : null;

  return (
    <div ref={root} className={`lb${isOpen ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Перегляд фото" aria-hidden={!isOpen} inert={!isOpen}>
      {item && p && (
        <>
          <div className="lb__top">
            <span className="lb__count" aria-live="polite">
              {pad(i + 1)} <i>/ {pad(items.length)}</i>
            </span>
            <button type="button" className="arrow-btn lb__close" aria-label="Закрити перегляд" onClick={onClose}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="m3.5 3.5 9 9m0-9-9 9" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          </div>

          <div className="lb__stage" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
            <div ref={frame} className="lb__frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={item.photo}
                src={p.l}
                width={p.w}
                height={p.h}
                alt={item.alt}
                draggable={false}
                className={`lb__img${loaded === item.photo ? " is-loaded" : ""}`}
                style={{ ["--dir" as string]: dir }}
                onLoad={() => setLoaded(item.photo)}
                ref={(el) => {
                  if (el?.complete && el.naturalWidth && loaded !== item.photo) setLoaded(item.photo);
                }}
              />
            </div>
          </div>

          <div className="lb__bottom">
            <p className="lb__cap">
              <span>{GALLERY_CATS.find((c) => c.id === item.cat)?.name}</span>
              {item.alt}
            </p>
            {items.length > 1 && (
              <div className="lb__nav">
                <button type="button" className="arrow-btn" aria-label="Попереднє фото" onClick={() => step(-1)}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </button>
                <button type="button" className="arrow-btn" aria-label="Наступне фото" onClick={() => step(1)}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
