import Link from "next/link";
import type { ReactNode } from "react";
import { Photo } from "./Photo";
import { SITE } from "@/data/site";

/** Заголовок, который проявляется по строкам. Каждая строка — отдельная маска. */
export function Lines({ lines, as: Tag = "h2", className = "", id }: { lines: ReactNode[]; as?: "h1" | "h2" | "h3" | "p" | "blockquote"; className?: string; id?: string }) {
  return (
    <Tag className={className} data-rv="lines" id={id}>
      {lines.map((l, i) => (
        <span className="ln" key={i}>
          <span style={{ ["--i" as string]: i }}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ num, children }: { num?: string; children: ReactNode }) {
  return (
    <span className="eyebrow" data-rv="fade">
      {num && <b>{num}</b>} {children}
    </span>
  );
}

/** Шапка внутренней страницы: номер раздела, заголовок по строкам, вводный текст, фото. */
export function PageHead({ num, label, lines, lead, photo, alt, pos }: { num: string; label: string; lines: ReactNode[]; lead: ReactNode; photo?: string; alt?: string; pos?: string }) {
  return (
    <header className={`phead wrap${photo ? "" : " phead--plain"}`}>
      <div className="phead__txt">
        <Eyebrow num={num}>{label}</Eyebrow>
        <Lines as="h1" className="display phead__title" lines={lines} />
        <p className="lead phead__lead" data-rv="up">
          {lead}
        </p>
      </div>
      {photo && (
        <figure className="phead__ph shut" data-rv="shut">
          <Photo name={photo} alt={alt ?? ""} sizes="(max-width: 900px) 100vw, 50vw" priority pos={pos} />
        </figure>
      )}
    </header>
  );
}

/** Призыв к бронированию в конце страниц. */
export function CtaBand({ photo = "a-pour", title, text }: { photo?: string; title?: ReactNode[]; text?: ReactNode }) {
  return (
    <section className="cta glow" data-rv="fade" aria-labelledby="cta-title">
      <div className="cta__ph shut" data-rv="shut">
        <Photo name={photo} alt="" sizes="(max-width: 900px) 100vw, 45vw" />
      </div>
      <div className="wrap cta__in">
        <div className="cta__txt">
          <Eyebrow>Бронювання</Eyebrow>
          <Lines id="cta-title" className="h2 cta__title" lines={title ?? ["Залиште цей вечір", <em key="e">нам</em>]} />
          <p className="lead" data-rv="up">
            {text ?? "Оберіть дату, час і столик на схемі залу — решту підготуємо до вашого приходу."}
          </p>
          <div className="cta__actions" data-rv="up">
            <Link href="/booking/" className="btn btn--gold">
              Забронювати столик <span className="btn__arrow" aria-hidden="true" />
            </Link>
            <a href={SITE.phoneHref} className="tlink">
              {SITE.phone}
            </a>
          </div>
          <p className="small cta__note" data-rv="up">
            Щодня з 12:00 · {SITE.addressNote}
          </p>
        </div>
      </div>
    </section>
  );
}
