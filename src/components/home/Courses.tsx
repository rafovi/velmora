"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { photo } from "@/lib/asset";
import { scrollToTarget } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

const COURSES = [
  { it: "Antipasto", name: "Артишоки на вогні", desc: "Молоді артишоки, обсмажені до карамельних країв, лимонна олія, чебрець і листя м'яти.", photo: "k-1", zoom: 1.03 },
  { it: "Primo", name: "Тальоліні з креветками", desc: "Тонка яєчна паста, тигрові креветки, томати сан-марцано й лимонна цедра.", photo: "k-2", zoom: 1.03 },
  { it: "Secondo", name: "Корейка з пеперонатою", desc: "Свиняча корейка з вугілля, тушковані солодкі перці, часник і свіжий чебрець.", photo: "k-3", zoom: 1.13 },
  { it: "Contorno", name: "Брюссельська капуста з гранатом", desc: "Капуста, запечена до хрусткості, глазур із витриманого бальзаміку та зерна граната.", photo: "k-4", zoom: 1.05 },
  { it: "Caffè", name: "Капучино на завершення", desc: "Подвійний еспресо й щільна молочна піна — вечір повільно добігає кінця.", photo: "k-5", zoom: 1 },
];

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * «Зміна курсів»: секція закріплена (sticky), прокрутка перемикає курс.
 * Тарілка йде вбік з поворотом, нова приїжджає з іншого боку; текст змінюється по рядках.
 * Активна тарілка повільно обертається разом із прокруткою.
 */
export function Courses() {
  const root = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // тарілки розпаковуємо заздалегідь — без ривка при першій зміні
    el.querySelectorAll("img").forEach((img) => img.decode().catch(() => {}));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // тарілки повільно обертаються разом із прокруткою (обертаємо саме фото, рух тарілки — окремо)
    const rot = reduce ? null : gsap.quickSetter(Array.from(el.querySelectorAll(".cr__plate img")), "rotation", "deg");
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => {
        const i = Math.min(COURSES.length - 1, Math.floor(s.progress * COURSES.length));
        setIdx(i);
        rot?.(s.progress * 140);
      },
    });
    return () => st.kill();
  }, []);

  const go = (i: number) => {
    const el = root.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToTarget(Math.round(top + total * ((i + 0.5) / COURSES.length)));
  };

  return (
    <section ref={root} className="cr" style={{ ["--n" as string]: COURSES.length }} aria-labelledby="cr-title">
      <div className="cr__stick">
        <div className="wrap cr__in">
          <div className="cr__head">
            <span className="eyebrow">
              <b>II</b> Зміна курсів
            </span>
            <h2 id="cr-title" className="cr__title">
              Вечір <em>у п&apos;ять змін</em>
            </h2>
            <p className="small cr__sub">Сет від шефа — так ми бачимо ідеальну італійську вечерю.</p>
          </div>

          <div className="cr__stage" aria-hidden="true">
            <div className="cr__ring" />
              {COURSES.map((c, i) => {
                const p = photo(c.photo);
                return (
                  <div key={c.photo} className="cr__plate" data-state={i === idx ? "on" : i < idx ? "prev" : "next"}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img style={{ scale: String(c.zoom) }} src={p.l} srcSet={`${p.s} 480w, ${p.l} 960w`} sizes="(max-width: 900px) 80vw, 40vw" width={960} height={960} alt="" decoding="async" />
                  </div>
                );
              })}
          </div>

          <div className="cr__info">
            <div className="cr__count" aria-hidden="true">
              <span className="cr__num">
                {COURSES.map((c, i) => (
                  <span key={i} data-state={i === idx ? "on" : i < idx ? "prev" : "next"}>
                    {pad(i + 1)}
                  </span>
                ))}
              </span>
              <span className="cr__of">/ {pad(COURSES.length)}</span>
            </div>
            <div className="cr__texts">
              {COURSES.map((c, i) => (
                <div key={c.it} className="cr__txt" data-state={i === idx ? "on" : i < idx ? "prev" : "next"} aria-hidden={i !== idx}>
                  <span className="ln">
                    <span className="cr__it">{c.it}</span>
                  </span>
                  <span className="ln">
                    <span className="cr__name">{c.name}</span>
                  </span>
                  <span className="ln">
                    <span className="cr__desc">{c.desc}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="cr__nav" role="group" aria-label="Курси сету">
              {COURSES.map((c, i) => (
                <button key={c.it} type="button" className="cr__tick" aria-current={i === idx ? "step" : undefined} aria-label={`${i + 1}. ${c.it} — ${c.name}`} onClick={() => go(i)}>
                  <span />
                </button>
              ))}
            </div>
            <Link href="/menu/" className="tlink cr__link">
              Усе меню
            </Link>
          </div>
        </div>
      </div>
      {/* Для читачів екрана — весь сет списком */}
      <ol className="sr-only">
        {COURSES.map((c) => (
          <li key={c.it}>
            {c.it}: {c.name}. {c.desc}
          </li>
        ))}
      </ol>
    </section>
  );
}
