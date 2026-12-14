import Link from "next/link";
import { Logo } from "./Logo";
import { NAV, SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <Logo sub />
            <p className="footer__about" style={{ marginTop: 24 }}>
              Італійський ресторан авторської кухні в Старому Києві. Сезонне меню, домашня паста й тихе вечірнє світло.
            </p>
          </div>
          <div>
            <p className="footer__h">Розділи</p>
            <ul className="footer__list">
              <li>
                <Link href="/">Головна</Link>
              </li>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer__h">Години роботи</p>
            <dl className="footer__hours">
              {SITE.hours.map((h) => (
                <div key={h.days} style={{ display: "contents" }}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
            <p className="small" style={{ marginTop: 14 }}>
              {SITE.kitchen}
            </p>
          </div>
          <div>
            <p className="footer__h">Контакти</p>
            <ul className="footer__list">
              <li>
                {SITE.address}, {SITE.city}
              </li>
              <li>
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              {SITE.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <span className="footer__word" aria-hidden="true">
        VELMORA
      </span>

      <div className="wrap">
        <div className="footer__bottom">
          <span>© 2026 VELMORA. Демонстраційний проєкт для портфоліо: ресторан, контакти й люди вигадані.</span>
          <span>Фото: Unsplash</span>
        </div>
      </div>
    </footer>
  );
}
