import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap stub">
      <span className="eyebrow">404</span>
      <h1 className="display">
        Цієї страви <em>немає в меню</em>
      </h1>
      <p className="lead">Сторінку не знайдено: можливо, посилання застаріло або в адресі помилка.</p>
      <div>
        <Link href="/" className="btn btn--gold">
          На головну <span className="btn__arrow" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
