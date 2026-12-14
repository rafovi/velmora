import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { CtaBand, Eyebrow, Lines, PageHead } from "@/components/ui";
import { SITE, mapsEmbed, mapsRoute } from "@/data/site";
import "@/components/contacts.css";

export const metadata = pageMeta({
  title: "Контакти",
  description: "Адреса, телефон, години роботи VELMORA та як дістатися: Старий Київ, поруч зі станцією метро «Золоті ворота».",
  path: "/contacts/",
});

const WAYS = [
  { t: "Метро", d: "«Золоті ворота» — близько 5 хвилин пішки вулицею Ярославів Вал." },
  { t: "Авто", d: "Паркування на вулиці — платне, місць увечері небагато. Зручніше на таксі." },
  { t: "Пішки", d: "Від Софійської площі — 10 хвилин через Золоті ворота." },
];

export default function Page() {
  return (
    <>
      <PageHead
        num="VI"
        label="Контакти"
        lines={["Чекаємо", <em key="e">у Старому Києві</em>]}
        lead="Тиха вулиця поруч із Золотими воротами. Телефонуйте, пишіть або бронюйте столик онлайн."
      />

      <section className="ct wrap" aria-label="Контакти та мапа">
        <div className="ct__info">
          <div className="ct__block" data-rv="up">
            <h2 className="ct__h">Адреса</h2>
            <p className="ct__big">
              {SITE.address}
              <br />
              {SITE.city}
            </p>
            <a href={mapsRoute} target="_blank" rel="noopener noreferrer" className="tlink">
              Прокласти маршрут
            </a>
          </div>

          <div className="ct__block" data-rv="up">
            <h2 className="ct__h">Зв&apos;язок</h2>
            <p className="ct__big">
              <a href={SITE.phoneHref}>{SITE.phone}</a>
            </p>
            <p>
              <a href={`mailto:${SITE.email}`} className="ct__link">
                {SITE.email}
              </a>
            </p>
            <ul className="ct__socials">
              {SITE.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="ct__block" data-rv="up">
            <h2 className="ct__h">Години роботи</h2>
            <dl className="ct__hours">
              {SITE.hours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
            <p className="small">{SITE.kitchen}</p>
          </div>

          <p className="demo-note" data-rv="up">
            <span>
              <b>Демо.</b> Адреса, телефон і пошта вигадані. Точка на мапі — район вулиці Рейтарської, а не чийсь заклад.
            </span>
          </p>
        </div>

        <div className="ct__map" data-rv="fade">
          <iframe
            src={mapsEmbed}
            title="Мапа: VELMORA, вулиця Рейтарська, Київ"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <section className="ways sec--tight wrap" aria-labelledby="ways-title">
        <div className="sec__head">
          <Eyebrow>Як дістатися</Eyebrow>
          <Lines id="ways-title" className="h2" lines={["Три шляхи", <em key="e">до нашого столу</em>]} />
        </div>
        <ol className="ways__list">
          {WAYS.map((w, i) => (
            <li key={w.t} data-rv="up" style={{ ["--d" as string]: i * 0.08 }}>
              <span className="ways__n">0{i + 1}</span>
              <h3 className="h3">{w.t}</h3>
              <p>{w.d}</p>
            </li>
          ))}
        </ol>
        <p className="small ways__more" data-rv="up">
          Великій компанії чи на приватну вечерю у винній кімнаті — <Link href="/booking/">забронюйте онлайн</Link> або зателефонуйте.
        </p>
      </section>

      <CtaBand photo="i-terrace" title={["До зустрічі", <em key="e">за столом</em>]} />
    </>
  );
}
