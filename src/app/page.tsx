import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Courses } from "@/components/home/Courses";
import { Photo } from "@/components/Photo";
import { CtaBand, Eyebrow, Lines } from "@/components/ui";
import "@/components/home/home.css";

const PRINCIPLES = [
  { n: "01", t: "Сезон", d: "Меню змінюється разом із ринком: навесні — горошок і спаржа, восени — білі гриби й гарбуз." },
  { n: "02", t: "Ремесло", d: "Пасту розкачуємо щоранку, бульйони варимо самі, хліб печемо до відкриття зали." },
  { n: "03", t: "Тиша", d: "Приглушене світло, м'які крісла й відстань між столами — щоб розмова звучала голосніше за залу." },
];

const ZONES = [
  { n: "01", name: "Головна зала", note: "Темне дерево, білі скатертини й лампи над кожним столом.", photo: "i-hall", cls: "z--hall", alt: "Головна зала: столи з білими скатертинами під лампами" },
  { n: "02", name: "Тераса", note: "Відкрита з травня по вересень, під гірляндами та зеленню.", photo: "i-terrace", cls: "z--terrace", alt: "Вечірня тераса з гірляндами та зеленню" },
  { n: "03", name: "Сервірування", note: "Золоті підставні тарілки й меню на щільному папері.", photo: "i-table", cls: "z--table", alt: "Сервірований стіл із золотою тарілкою та свічками" },
  { n: "04", name: "Бар під лампами", note: "Ряд низьких ламп над стійкою — місце для аперитиву.", photo: "i-lamps", cls: "z--lamps", alt: "Бар із рядом низьких ламп у темряві" },
  { n: "05", name: "Столи біля стіни", note: "Плетені крісла, настільні лампи й картини в старих рамах.", photo: "i-detail", cls: "z--detail", alt: "Столик із настільною лампою та плетеним кріслом" },
  { n: "06", name: "Винна кімната", note: "Приватна кімната серед стелажів — вечеря до дванадцяти гостей.", photo: "i-wine-room", cls: "z--wine", alt: "Винна кімната зі стелажами пляшок і круглим столом" },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* I. Философия — журнальный разворот */}
      <section id="next" className="phil sec wrap" aria-labelledby="phil-title">
        <div className="phil__head">
          <Eyebrow num="I">Філософія</Eyebrow>
          <Lines id="phil-title" className="h2 phil__title" lines={["Кухня, що говорить", <em key="e">тихо й точно</em>]} />
        </div>

        <div className="phil__grid">
          <figure className="phil__ph phil__ph--a shut" data-rv="shut">
            <div className="par" data-par="7">
              <Photo name="p-sheet" alt="Кухар розкачує тонкий лист тіста для пасти" sizes="(max-width: 900px) 92vw, 36vw" />
            </div>
          </figure>

          <div className="phil__text">
            <p className="phil__lead" data-rv="up">
              VELMORA — італійська кухня без гучних жестів. Кілька продуктів у найкращий момент сезону, вогонь, терпіння — і тарілка, на якій немає нічого
              зайвого.
            </p>
            <p className="lead" data-rv="up">
              Ми не відтворюємо старі рецепти буква в букву й не ховаємо смак за технікою. Шукаємо баланс: впізнавана класика Емілії та Тоскани, прочитана
              уважно й сучасно.
            </p>
            <ol className="phil__list">
              {PRINCIPLES.map((p, i) => (
                <li key={p.n} data-rv="up" style={{ ["--d" as string]: i * 0.08 }}>
                  <span className="phil__n">{p.n}</span>
                  <h3 className="h3">{p.t}</h3>
                  <p>{p.d}</p>
                </li>
              ))}
            </ol>
          </div>

          <figure className="phil__ph phil__ph--b shut" data-rv="shut">
            <div className="par" data-par="10">
              <Photo name="p-oil" alt="Оливкова олія ллється на свіжу пасту" sizes="(max-width: 900px) 60vw, 22vw" />
            </div>
          </figure>
        </div>
      </section>

      {/* II. Смена курсов */}
      <Courses />

      {/* III. Шеф */}
      <section className="chefh sec wrap" aria-labelledby="chefh-name">
        <div className="chefh__media">
          <figure className="chefh__ph shut" data-rv="shut">
            <div className="par" data-par="6">
              <Photo name="c-chef" alt="Портрет шефа Маттео Вальдані" sizes="(max-width: 900px) 80vw, 34vw" pos="50% 20%" />
            </div>
          </figure>
          <figure className="chefh__ph2 shut" data-rv="shut">
            <Photo name="c-plating" alt="Шеф викладає страву на тарілку" sizes="(max-width: 900px) 46vw, 18vw" />
          </figure>
        </div>
        <div className="chefh__txt">
          <Eyebrow num="III">Шеф</Eyebrow>
          <Lines
            as="blockquote"
            className="chefh__quote"
            lines={[
              "«Італійська кухня — це вміння",
              "вчасно зупинитися: три продукти,",
              <>
                <em>вогонь і терпіння</em>»
              </>,
            ]}
          />
          <div className="chefh__who">
            <span className="sign chefh__sign" data-rv="sign" id="chefh-name">
              <span>
                <span>Маттео Вальдані</span>
              </span>
            </span>
            <span className="small" data-rv="fade">
              Шеф-кухар VELMORA · вигаданий персонаж демо-проєкту
            </span>
          </div>
          <p className="lead" data-rv="up">
            Виріс у Пармі між сироварнею діда й кухнею матері. Пройшов шлях від кухаря на заготовках до шефа — і привіз до Києва головне правило: поважати
            продукт більше, ніж власну ідею.
          </p>
          <div data-rv="up">
            <Link href="/chef/" className="tlink">
              Шеф і команда
            </Link>
          </div>
        </div>
      </section>

      {/* IV. Пространство */}
      <section className="zones sec" aria-labelledby="zones-title">
        <div className="wrap">
          <div className="sec__head sec__head--split">
            <Eyebrow num="IV">Простір</Eyebrow>
            <Lines id="zones-title" className="h2" lines={["Шість куточків", <em key="e">одного вечора</em>]} />
            <p className="lead" data-rv="up">
              Від головної зали під лампами до винної кімнати серед стелажів — оберіть місце під настрій, а ми підготуємо стіл.
            </p>
          </div>
          <div className="zones__grid">
            {ZONES.map((z) => (
              <figure key={z.n} className={`z ${z.cls}`}>
                <div className="z__ph shut" data-rv="shut">
                  <div className="par" data-par="7">
                    <Photo name={z.photo} alt={z.alt} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 40vw" />
                  </div>
                </div>
                <figcaption data-rv="up">
                  <span className="z__n">{z.n}</span>
                  <span className="z__name">{z.name}</span>
                  <span className="z__note">{z.note}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="zones__more" data-rv="up">
            <Link href="/gallery/" className="btn btn--line">
              Галерея <span className="btn__arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* V. Призыв к брони */}
      <CtaBand />
    </>
  );
}
