"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { photo } from "@/lib/asset";
import { SITE } from "@/data/site";
import "./hero.css";

type Lamp = { x: number; y: number; s: number };
// Лампы на фото (доли кадра, %). ПК — подвесные светильники и бра; телефон — настольные лампы и дальние огни.
const WIDE: Lamp[] = [
  { x: 23.1, y: 34.9, s: 1 },
  { x: 49.9, y: 33.3, s: 1 },
  { x: 86.6, y: 28.9, s: 1 },
  { x: 78.1, y: 39.3, s: 0.5 },
];
const TALL: Lamp[] = [
  { x: 39.9, y: 58.7, s: 1 },
  { x: 57.8, y: 65.7, s: 1.1 },
  { x: 23.5, y: 39.3, s: 0.38 },
  { x: 37, y: 40.8, s: 0.38 },
  { x: 49.6, y: 42.8, s: 0.38 },
  { x: 53.4, y: 36.8, s: 0.32 },
  { x: 78.2, y: 35.8, s: 0.4 },
];

const TITLE = [
  { w: "Мистецтво" },
  { w: "італійського", em: true },
  { w: "смаку" },
];

function Lamps({ list, kind }: { list: Lamp[]; kind: "wide" | "tall" }) {
  return (
    <div className={`hero__lamps hero__lamps--${kind}`}>
      {list.map((l, i) => (
        <span
          key={i}
          className="lamp"
          style={{ left: `${l.x}%`, top: `${l.y}%`, ["--s" as string]: l.s }}
        >
          <span className="lamp__pool" />
          <span className="lamp__core" />
        </span>
      ))}
    </div>
  );
}

/**
 * Первый экран «Вечерний свет»: зал проступает из темноты, лампы загораются по очереди,
 * слова заголовка проявляются, как золотое тиснение на меню. ~2 с, без заставки.
 * Только transform/opacity; фото распаковывается заранее (img.decode).
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-static");
      return;
    }

    const tall = matchMedia("(max-aspect-ratio: 5/6)").matches;
    const lamps = el.querySelectorAll(`.hero__lamps--${tall ? "tall" : "wide"} .lamp`);
    const ctx = gsap.context(() => {}, el);
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      // если открыли с другой страницы — ждём, пока разойдутся створки перехода
      const delay = document.documentElement.classList.contains("pt-busy") ? 0.45 : 0.05;

      ctx.add(() => {
        const tl = gsap.timeline({
          delay,
          defaults: { ease: "power2.out" },
          onComplete: () => el.classList.add("is-lit"),
        });
        tl.fromTo(".hero__img", { scale: 1.07 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 0)
          .fromTo(".hero__dark", { opacity: 0.94 }, { opacity: 0.5, duration: 1.7, ease: "power2.inOut" }, 0.15);

        lamps.forEach((lamp, i) => {
          const at = 0.2 + i * 0.2;
          const core = lamp.querySelector(".lamp__core");
          const pool = lamp.querySelector(".lamp__pool");
          // короткое «моргание» нити, потом ровный свет
          tl.fromTo(core, { opacity: 0 }, { keyframes: { opacity: [0, 0.9, 0.3, 1] }, duration: 0.5, ease: "none" }, at)
            .fromTo(pool, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 1.1 }, at + 0.12);
        });

        tl.fromTo(".hero__eyebrow", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8 }, 0.55)
          .fromTo(
            ".hw__i",
            { opacity: 0, yPercent: 38, filter: "blur(10px)" },
            { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 1.05, stagger: 0.14, ease: "power3.out" },
            0.7,
          )
          // блик по буквам, как по тиснению на коже
          .fromTo(".hw__t", { "--sheen": "120%" }, { "--sheen": "-30%", duration: 1.2, stagger: 0.14, ease: "power1.inOut" }, 0.95)
          .fromTo(".hero__sub", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9 }, 1.35)
          .fromTo(".hero__actions > *", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 1.5)
          .fromTo(".hero__meta, .hero__scroll", { opacity: 0 }, { opacity: 1, duration: 0.9 }, 1.7)
          .add(() => el.classList.add("is-in"), 1.7);

        // При прокрутке зал уходит чуть медленнее текста и темнеет
        gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        })
          .to(".hero__stage", { yPercent: 12, ease: "none" }, 0)
          .to(".hero__content", { yPercent: -18, opacity: 0.2, ease: "none" }, 0);
      });
    };

    const img = el.querySelector<HTMLImageElement>(".hero__img");
    const go = () => requestAnimationFrame(start);
    if (img) {
      if (img.complete && img.naturalWidth) img.decode().then(go, go);
      else img.addEventListener("load", () => img.decode().then(go, go), { once: true });
    }
    const safety = window.setTimeout(start, 1800);

    return () => {
      window.clearTimeout(safety);
      ctx.revert();
    };
  }, []);

  const wide = photo("i-hero");
  const tall = photo("i-hero-m");

  return (
    <section ref={root} className="hero" aria-labelledby="hero-title">
      <div className="hero__stage" aria-hidden="true">
        <picture>
          <source media="(max-aspect-ratio: 5/6)" srcSet={tall.l} />
          <img
            className="hero__img"
            src={wide.l}
            srcSet={`${wide.s} 900w, ${wide.l} 2400w`}
            sizes="max(100vw, 150vh)"
            width={wide.w}
            height={wide.h}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="hero__dark" />
        <Lamps list={WIDE} kind="wide" />
        <Lamps list={TALL} kind="tall" />
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__content wrap">
        <p className="hero__eyebrow eyebrow">cucina d&apos;autore · Kyiv</p>
        <h1 id="hero-title" className="hero__title">
          {TITLE.map((t, i) => (
            <span key={i} className={`hw${t.em ? " hw--em" : ""}`}>
              <span className="hw__i">
                <span className="hw__t">{t.w}</span>
              </span>
              {i < TITLE.length - 1 ? " " : ""}
            </span>
          ))}
        </h1>
        <p className="hero__sub">Авторська кухня, де кожна деталь стає частиною незабутнього вечора</p>
        <div className="hero__actions">
          <Link href="/booking/" className="btn btn--gold">
            Забронювати столик <span className="btn__arrow" />
          </Link>
          <Link href="/menu/" className="btn btn--line">
            Переглянути меню
          </Link>
        </div>
      </div>

      <p className="hero__meta">
        <span>{SITE.addressNote}</span>
        <span>Щодня з {SITE.hours[0].time.split("—")[0].trim()}</span>
      </p>
      <a href="#next" className="hero__scroll" aria-label="Гортати далі">
        <span className="hero__scroll-line" />
        <span>Гортайте</span>
      </a>
    </section>
  );
}
