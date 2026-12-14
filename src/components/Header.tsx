"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { NAV, SITE } from "@/data/site";
import { lockScroll } from "@/lib/scroll";

const norm = (p: string) => (p.endsWith("/") ? p : p + "/");
// ПК: логотип слева, разделы ровным рядом по центру, кнопка брони справа
const LINKS = NAV.filter((n) => n.href !== "/booking/");

export function Header() {
  const pathname = norm(usePathname() || "/");
  const [menu, setMenu] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const mnav = useRef<HTMLDivElement>(null);

  const isActive = useCallback((href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href)), [pathname]);

  // Новая страница — меню закрыто (сбрасываем при рендере, а не в эффекте)
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setMenu(false);
    setHidden(false);
  }

  // Прячем шапку при прокрутке вниз, показываем на тёмной подложке — при прокрутке вверх
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        setSolid(y > 40);
        if (Math.abs(y - last) < 6) return;
        setHidden(y > last && y > 260);
        last = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Состояние шапки — для липких панелей страниц (встают под шапку, когда она видна)
  useEffect(() => {
    document.documentElement.dataset.header = hidden && !menu ? "hidden" : "shown";
  }, [hidden, menu]);

  // Мобильное меню: блок прокрутки фона, Esc, фокус остаётся внутри
  useEffect(() => {
    if (!menu) return;
    lockScroll(true);
    const t = window.setTimeout(() => mnav.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true }), 350);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        burger.current?.focus();
      }
      if (e.key === "Tab" && mnav.current) {
        const items = [burger.current, ...Array.from(mnav.current.querySelectorAll<HTMLElement>("a, button"))].filter(Boolean) as HTMLElement[];
        const i = items.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          items[items.length - 1].focus();
        } else if (!e.shiftKey && i === items.length - 1) {
          e.preventDefault();
          items[0].focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      lockScroll(false);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const link = (item: (typeof NAV)[number]) => (
    <Link key={item.href} href={item.href} className="header__link" aria-current={isActive(item.href) ? "page" : undefined}>
      {item.label}
    </Link>
  );

  return (
    <>
      <a href="#main" className="skip-link">
        Перейти до змісту
      </a>
      <header className={`header${solid || menu ? " is-solid" : ""}${hidden && !menu ? " is-hidden" : ""}`}>
        <div className="wrap header__in">
          <Link href="/" className="header__logo" aria-current={pathname === "/" ? "page" : undefined} aria-label="VELMORA — на головну">
            <Logo />
          </Link>

          <nav className="header__nav" aria-label="Розділи">
            {LINKS.map(link)}
          </nav>

          <Link
            href="/booking/"
            className="btn btn--gold btn--sm header__book"
            aria-current={isActive("/booking/") ? "page" : undefined}
          >
            Забронювати столик
          </Link>

          <div className="header__right">
            <Link href="/booking/" className="btn btn--gold btn--sm header__cta">
              Забронювати
            </Link>
            <button
              ref={burger}
              type="button"
              className="burger"
              aria-expanded={menu}
              aria-controls="mnav"
              aria-label={menu ? "Закрити меню" : "Відкрити меню"}
              onClick={() => setMenu((v) => !v)}
            >
              <span className="burger__lines" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="mnav" ref={mnav} className={`mnav${menu ? " is-open" : ""}`} aria-hidden={!menu} inert={!menu}>
        <nav aria-label="Мобільне меню">
          <ul className="mnav__list">
            {[{ label: "Головна", href: "/", num: "·" }, ...NAV].map((item) => (
              <li key={item.href} className="mnav__item">
                <Link
                  href={item.href}
                  className="mnav__link"
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setMenu(false)}
                >
                  <small aria-hidden="true">{item.num}</small>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mnav__foot">
          <Link href="/booking/" className="btn btn--gold" onClick={() => setMenu(false)}>
            Забронювати столик <span className="btn__arrow" aria-hidden="true" />
          </Link>
          <div className="mnav__info">
            <span>{SITE.address}</span>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <span>Щодня з 12:00</span>
            <span>Демо-контакти</span>
          </div>
        </div>
      </div>
    </>
  );
}
