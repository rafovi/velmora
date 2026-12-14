import { SITE } from "@/data/site";

/** Типографический логотип: VELMORA с разрядкой и тонкой золотой чертой над «O». */
export function Logo({ sub = false }: { sub?: boolean }) {
  return (
    <span className="logo">
      <span className="sr-only">VELMORA</span>
      <span className="logo__word" aria-hidden="true">
        VELM<i className="logo__o">O</i>RA
      </span>
      {sub && (
        <span className="logo__sub" aria-hidden="true">
          {SITE.tagline}
        </span>
      )}
    </span>
  );
}

/** Монограмма V в тонком круге — для перехода страниц и иконки сайта. */
export function Monogram() {
  return (
    <span className="mono" aria-hidden="true">
      <span>V</span>
    </span>
  );
}
