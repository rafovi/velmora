"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Появление блоков при прокрутке (data-rv) и «магнитные» кнопки на ПК.
 * Типы data-rv: up · fade · lines · shut (шторка фото) · sign (подпись).
 * Линия срабатывания ~96% высоты экрана; пока закрыты створки перехода — ждём.
 * Фото в шторках раскрываем только после загрузки (img.decode).
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const html = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-rv]:not(.is-in)"));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-in", "rv-done"));
      return;
    }
    const queue = new Set<HTMLElement>();

    const show = (el: HTMLElement) => {
      const go = () => {
        el.classList.add("is-in");
        // после анимации убираем слои шторок и will-change — прокрутка остаётся лёгкой
        window.setTimeout(() => el.classList.add("rv-done"), 1900);
      };
      const img = el.dataset.rv === "shut" ? el.querySelector("img") : null;
      if (img) {
        let done = false;
        const once = () => {
          if (!done) {
            done = true;
            go();
          }
        };
        img.decode().then(once, once);
        window.setTimeout(once, 1600);
      } else go();
    };

    const flush = () => {
      if (html.classList.contains("pt-busy")) return;
      queue.forEach(show);
      queue.clear();
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          queue.add(e.target as HTMLElement);
        });
        flush();
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const mo = new MutationObserver(flush);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });

    // Параллакс фото на ПК: сдвигаем обёртку .par (фото внутри неё анимирует шторка)
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (hover: hover)", () => {
      document.querySelectorAll<HTMLElement>("[data-par]").forEach((el) => {
        const amt = Number(el.dataset.par) || 8;
        gsap.fromTo(
          el,
          { yPercent: -amt },
          { yPercent: amt, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
    });
    return () => {
      io.disconnect();
      mo.disconnect();
      mm.revert();
    };
  }, [pathname]);

  // Магнитные кнопки: только мышь, сдвиг до ~6 px
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cur: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".btn, [data-magnet]");
      if (cur && cur !== btn) {
        gsap.to(cur, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
        cur = null;
      }
      if (!btn) return;
      cur = btn;
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      gsap.to(btn, { x: dx * 6, y: dy * 4, duration: 0.4, ease: "power3.out" });
    };
    const onLeave = () => {
      if (cur) gsap.to(cur, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
      cur = null;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
