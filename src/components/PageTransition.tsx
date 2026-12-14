"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import { BASE } from "@/lib/asset";
import { NAV } from "@/data/site";
import { Monogram } from "./Logo";

const LABELS: Record<string, string> = Object.fromEntries([["/", "Головна"], ...NAV.map((n) => [n.href, n.label] as const)]);
const stripBase = (p: string) => (BASE && p.startsWith(BASE) ? p.slice(BASE.length) || "/" : p);

/**
 * Переход «Папка меню»: две тёмные створки сходятся к центру, как закрывается кожаная папка меню,
 * в стыке появляется монограмма V и название раздела; новая страница — створки расходятся.
 * Только transform/opacity. ~0.4 с закрытие + ~0.55 с открытие; при reduced-motion — обычный переход.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const waiting = useRef<string | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const left = el.querySelector(".pt__half--l");
    const right = el.querySelector(".pt__half--r");
    const center = el.querySelector(".pt__center");
    const label = el.querySelector(".pt__label");
    // начальное положение створок задаём здесь, а не в CSS: иначе GSAP складывает оба сдвига
    gsap.set(left, { xPercent: -101 });
    gsap.set(right, { xPercent: 101 });

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      const to = stripBase(url.pathname);
      if (to === stripBase(location.pathname)) return; // та же страница (якоря, ?cat=)
      e.preventDefault();
      e.stopPropagation();
      if (busy.current) return;
      busy.current = true;
      waiting.current = to;
      if (label) label.textContent = LABELS[to] ?? "";
      gsap.set(el, { className: "pt is-on" });
      document.documentElement.classList.add("pt-busy");
      gsap
        .timeline({ onComplete: () => router.push(to + url.search + url.hash) })
        .fromTo(left, { xPercent: -101 }, { xPercent: 0, duration: 0.42, ease: "power3.inOut" })
        .fromTo(right, { xPercent: 101 }, { xPercent: 0, duration: 0.42, ease: "power3.inOut" }, "<")
        .fromTo(center, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" }, "-=0.12");
      // страховка: если страница не открылась — убираем створки
      window.setTimeout(() => {
        if (busy.current) reveal();
      }, 5000);
    };

    const reveal = () => {
      gsap
        .timeline({
          onComplete: () => {
            gsap.set(el, { className: "pt" });
            document.documentElement.classList.remove("pt-busy");
            busy.current = false;
            waiting.current = null;
          },
        })
        .to(center, { opacity: 0, scale: 1.04, duration: 0.22, ease: "power1.in" }, 0.1)
        .to(left, { xPercent: -101, duration: 0.6, ease: "power3.inOut" }, 0.18)
        .to(right, { xPercent: 101, duration: 0.6, ease: "power3.inOut" }, 0.18);
    };
    (el as HTMLDivElement & { reveal?: () => void }).reveal = reveal;

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // Новая страница отрисовалась — раскрываем её
  useEffect(() => {
    const el = root.current as (HTMLDivElement & { reveal?: () => void }) | null;
    if (el && busy.current && waiting.current) requestAnimationFrame(() => el.reveal?.());
  }, [pathname]);

  return (
    <div ref={root} className="pt" aria-hidden="true">
      <div className="pt__half pt__half--l" />
      <div className="pt__half pt__half--r" />
      <div className="pt__center">
        <Monogram />
        <span className="pt__label" />
      </div>
    </div>
  );
}
