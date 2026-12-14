import { pageMeta } from "@/lib/seo";
import { Photo } from "@/components/Photo";
import { CtaBand, Eyebrow, Lines, PageHead } from "@/components/ui";
import { ZONES, zoneSeats } from "@/data/hall";
import "@/components/home/home.css";
import "@/components/pages.css";

export const metadata = pageMeta({
  title: "Про ресторан",
  description: "Історія VELMORA, філософія кухні, домашня паста, сезонні продукти, винна карта та зали ресторану в Старому Києві.",
  path: "/about/",
});

const PASTA = [
  { n: "01", t: "Борошно", d: "Борошно тонкого помелу й манна крупа з твердої пшениці — гіркою на дерев'яній дошці.", photo: "p-flour" },
  { n: "02", t: "Жовтки", d: "Яскраві жовтки в центрі «вулкана». На кілограм борошна — тридцять жовтків.", photo: "p-egg" },
  { n: "03", t: "Лист", d: "Тісто відпочиває пів години, потім ми розкачуємо його до прозорості.", photo: "p-sheet" },
  { n: "04", t: "Нарізка", d: "Тальятеле, папарделе, тальоліні — кожну форму ріжемо під свій соус.", photo: "p-strands" },
  { n: "05", t: "Гнізда", d: "Пасту згортаємо в гнізда й варимо лише після замовлення.", photo: "p-nests" },
];

const PRODUCE = [
  { t: "Пармиджано реджано", d: "Головки 24 і 36 місяців витримки з Емілії. Ріжемо й тремо тільки перед подачею.", photo: "p-parm" },
  { t: "Томати", d: "Влітку — від фермерів з-під Києва, взимку — консервовані сан-марцано для соусів.", photo: "p-tomato" },
  { t: "Трави й олія", d: "Базилік, шавлія, розмарин — у ящиках на терасі. Олія першого віджиму з Лігурії.", photo: "p-oil-2" },
];

export default function Page() {
  return (
    <>
      <PageHead
        num="II"
        label="Про ресторан"
        lines={["Дім для", <em key="e">повільних вечорів</em>]}
        lead="VELMORA — італійський ресторан авторської кухні на тихій вулиці Старого Києва. Тут не поспішають: ні на кухні, ні за столом."
        photo="i-hall-2"
        alt="Зала ресторану з білими скатертинами та картинами на стінах"
      />

      {/* История */}
      <section className="story sec wrap" aria-labelledby="story-title">
        <div className="story__txt">
          <Eyebrow>Історія</Eyebrow>
          <Lines id="story-title" className="h2" lines={["Почалося з", <em key="e">одного столу</em>]} />
          <p className="story__big" data-rv="up">
            Спершу була ідея вечері, на якій ніхто не дивиться на годинник. Довгий стіл, домашня паста, келих вина й розмова, що триває до закриття.
          </p>
          <p className="lead" data-rv="up">
            Ми зібрали команду кухарів, які люблять ремесло більше за ефект, і зробили простір навколо світла: лампи над столами, свічки, темне дерево. Решту
            історії пишуть гості — кожного вечора.
          </p>
        </div>
        <figure className="story__ph shut" data-rv="shut">
          <div className="par" data-par="8">
            <Photo name="i-window" alt="Столик біля великого вікна з настільною лампою" sizes="(max-width: 900px) 92vw, 42vw" />
          </div>
        </figure>
      </section>

      {/* Паста */}
      <section className="pasta sec" aria-labelledby="pasta-title">
        <div className="wrap">
          <div className="sec__head sec__head--split">
            <Eyebrow>Ремесло</Eyebrow>
            <Lines id="pasta-title" className="h2" lines={["Як народжується", <em key="e">наша паста</em>]} />
            <p className="lead" data-rv="up">
              Щоранку до відкриття зали — п&apos;ять кроків, які не можна пришвидшити.
            </p>
          </div>
          <ol className="steps">
            {PASTA.map((s, i) => (
              <li key={s.n} className="step" style={{ ["--d" as string]: i * 0.06 }}>
                <div className="step__ph shut" data-rv="shut">
                  <Photo name={s.photo} alt={s.t} sizes="(max-width: 700px) 46vw, 19vw" />
                </div>
                <div data-rv="up">
                  <span className="step__n">{s.n}</span>
                  <h3 className="step__t">{s.t}</h3>
                  <p className="step__d">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Продукт */}
      <section className="produce sec wrap" aria-labelledby="produce-title">
        <div className="sec__head">
          <Eyebrow>Продукт</Eyebrow>
          <Lines id="produce-title" className="h2" lines={["Три речі, на яких", <em key="e">тримається смак</em>]} />
        </div>
        <div className="produce__grid">
          {PRODUCE.map((p, i) => (
            <article key={p.t} className="produce__item">
              <div className={`produce__ph shut${i === 1 ? " produce__ph--low" : ""}`} data-rv="shut">
                <div className="par" data-par="6">
                  <Photo name={p.photo} alt={p.t} sizes="(max-width: 900px) 92vw, 30vw" />
                </div>
              </div>
              <h3 className="h3" data-rv="up">
                {p.t}
              </h3>
              <p className="small produce__d" data-rv="up">
                {p.d}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Вино */}
      <section className="wine sec glow" data-rv="fade" aria-labelledby="wine-title">
        <div className="wrap wine__in">
          <figure className="wine__ph shut" data-rv="shut">
            <div className="par" data-par="7">
              <Photo name="a-cellar" alt="Пляшки вина й келихи у винному стелажі з підсвіткою" sizes="(max-width: 900px) 92vw, 40vw" />
            </div>
          </figure>
          <div className="wine__txt">
            <Eyebrow>Вино</Eyebrow>
            <Lines id="wine-title" className="h2" lines={["Італія —", <em key="e">від Альп до Сицилії</em>]} />
            <p className="lead" data-rv="up">
              Карта зібрана навколо італійських регіонів: свіжі білі з Альто-Адідже, тосканське санджовезе, вулканічні вина Етни. Сомельє підбере келих до
              кожної зміни сету — або до настрою вечора.
            </p>
            <ul className="wine__list" data-rv="up">
              <li>Вино на келихи — щодня нова добірка</li>
              <li>Безалкогольні пари до дегустаційного сету</li>
              <li>Винна кімната для приватних вечерь</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Залы */}
      <section className="halls sec wrap" aria-labelledby="halls-title">
        <div className="sec__head sec__head--split">
          <Eyebrow>Простір</Eyebrow>
          <Lines id="halls-title" className="h2" lines={["Чотири зали —", <em key="e">один ритм</em>]} />
          <p className="lead" data-rv="up">
            Кожну залу можна обрати під час бронювання — і навіть конкретний стіл на схемі.
          </p>
        </div>
        <div className="halls__grid">
          {ZONES.map((z, i) => (
            <article key={z.id} className="hall" style={{ ["--d" as string]: (i % 2) * 0.08 }}>
              <div className="hall__ph shut" data-rv="shut">
                <Photo name={z.photo} alt={z.name} sizes="(max-width: 700px) 92vw, 46vw" />
              </div>
              <div className="hall__txt" data-rv="up">
                <h3 className="h3">{z.name}</h3>
                <span className="hall__seats">
                  {z.tables.length === 1 ? "1 стіл" : `${z.tables.length} столів`} · {zoneSeats(z)} місць
                </span>
                <p className="small">{z.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand photo="i-candle" />
    </>
  );
}
