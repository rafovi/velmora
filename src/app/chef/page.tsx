import { pageMeta } from "@/lib/seo";
import { Photo } from "@/components/Photo";
import { CtaBand, Eyebrow, Lines, PageHead } from "@/components/ui";
import "@/components/home/home.css";
import "@/components/pages.css";

export const metadata = pageMeta({
  title: "Шеф і команда",
  description: "Шеф-кухар VELMORA Маттео Вальдані та команда кухні й зали: су-шеф, майстер пасти, шеф-кондитерка, сомельє та метрдотель.",
  path: "/chef/",
});

const DAY = [
  { time: "08:00", t: "Продукти", d: "Приймаємо поставки й одразу вирішуємо, що піде в меню вечора.", photo: "p-tomato" },
  { time: "10:00", t: "Паста й соуси", d: "Розкачуємо тісто, ставимо бульйони, томимо щоку на рагу.", photo: "p-strands" },
  { time: "12:00", t: "Зала відкрита", d: "Обідній сервіс — коротке меню й паста дня.", photo: "i-table-2" },
  { time: "17:30", t: "Брифінг", d: "Кухня й зала куштують нові страви та обговорюють бронювання.", photo: "c-pass" },
  { time: "19:00", t: "Вечір", d: "Головний сервіс: сет у п'ять змін і повна карта.", photo: "c-serve" },
];

const TEAM = [
  { name: "Дмитро Кравець", role: "Су-шеф", d: "Права рука шефа: відповідає за ритм кухні під час сервісу й за м'ясні страви.", photo: "t-sous", pos: "50% 30%" },
  { name: "Лука Беллоні", role: "Майстер пасти", d: "Щоранку розкачує тісто для всіх форм пасти й вигадує пасту дня.", photo: "t-pasta", pos: "50% 25%" },
  { name: "Софія Ліщук", role: "Шеф-кондитерка", d: "Автор «Шоколадної шишки» та всієї десертної карти.", photo: "t-pastry", pos: "50% 30%" },
  { name: "Мар'яна Остапенко", role: "Сомельє", d: "Збирає винну карту й підбирає пари до кожної зміни сету.", photo: "t-somm", pos: "50% 30%" },
  { name: "Аміна Окафор", role: "Метрдотель", d: "Зустрічає гостей і пам'ятає, хто любить стіл біля вікна.", photo: "t-maitre", pos: "50% 30%" },
];

export default function Page() {
  return (
    <>
      <PageHead
        num="III"
        label="Шеф і команда"
        lines={["Люди, які", <em key="e">готують вечір</em>]}
        lead="Невелика команда, де кухня й зала працюють як одне ціле: від першої поставки зранку до останньої чашки кави."
        photo="c-kitchen"
        alt="Кухарі працюють на відкритій кухні"
      />

      {/* Шеф */}
      <section className="chef sec wrap" aria-labelledby="chef-name">
        <figure className="chef__ph shut" data-rv="shut">
          <div className="par" data-par="6">
            <Photo name="c-chef" alt="Портрет шефа Маттео Вальдані" sizes="(max-width: 900px) 92vw, 42vw" pos="50% 20%" />
          </div>
        </figure>
        <div className="chef__txt">
          <Eyebrow>Шеф-кухар</Eyebrow>
          <h2 className="chef__name" id="chef-name">
            <span className="sign" data-rv="sign">
              <span>
                <span>Маттео Вальдані</span>
              </span>
            </span>
          </h2>
          <p className="small" data-rv="fade">
            Вигаданий персонаж демонстраційного проєкту
          </p>
          <p className="story__big" data-rv="up">
            Виріс у Пармі між сироварнею діда й кухнею матері. Перша робота — чистити артишоки в маленькій траторії; перше правило — не сперечатися з
            продуктом.
          </p>
          <p className="lead" data-rv="up">
            У VELMORA Маттео поєднує дві речі, які любить найбільше: класичну кухню Емілії й сезонні продукти, які знаходить у Києві. Меню змінюється разом
            із ринком, а паста залишається головною героїнею.
          </p>
          <Lines
            as="blockquote"
            className="chef__quote"
            lines={["«Найскладніше на кухні —", <><em>нічого не додати</em>»</>]}
          />
        </div>
      </section>

      <section className="hands wrap" aria-label="Шеф за роботою">
        {[
          { n: "c-hands", a: "Руки шефа викладають страву" },
          { n: "c-sauce", a: "Соус ллється на тарілку" },
          { n: "c-fire", a: "Вогонь на сковороді" },
        ].map((p, i) => (
          <figure key={p.n} className={`hands__ph hands__ph--${i} shut`} data-rv="shut">
            <div className="par" data-par={6 + i * 2}>
              <Photo name={p.n} alt={p.a} sizes="(max-width: 700px) 92vw, 32vw" />
            </div>
          </figure>
        ))}
      </section>

      {/* День кухни */}
      <section className="day sec wrap" aria-labelledby="day-title">
        <div className="sec__head sec__head--split">
          <Eyebrow>Один день</Eyebrow>
          <Lines id="day-title" className="h2" lines={["Від поставки", <em key="e">до останньої кави</em>]} />
        </div>
        <ol className="day__list">
          {DAY.map((s) => (
            <li key={s.time} className="day__item">
              <span className="day__time" data-rv="up">
                {s.time}
              </span>
              <div className="day__txt" data-rv="up">
                <h3 className="h3">{s.t}</h3>
                <p>{s.d}</p>
              </div>
              <div className="day__ph shut" data-rv="shut">
                <Photo name={s.photo} alt="" sizes="(max-width: 700px) 40vw, 18vw" />
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Команда */}
      <section className="team sec" aria-labelledby="team-title">
        <div className="wrap">
          <div className="sec__head sec__head--split">
            <Eyebrow>Команда</Eyebrow>
            <Lines id="team-title" className="h2" lines={["Ті, кого ви", <em key="e">зустрінете ввечері</em>]} />
            <p className="small" data-rv="up">
              Імена та персонажі вигадані для демонстраційного проєкту, фото — Unsplash.
            </p>
          </div>
          <ul className="team__grid">
            {TEAM.map((m, i) => (
              <li key={m.name} className="member" style={{ ["--d" as string]: (i % 3) * 0.08 }}>
                <div className="member__ph shut" data-rv="shut">
                  <Photo name={m.photo} alt={`${m.name}, ${m.role.toLowerCase()}`} sizes="(max-width: 600px) 92vw, (max-width: 1100px) 46vw, 30vw" pos={m.pos} />
                </div>
                <div data-rv="up">
                  <span className="member__role">{m.role}</span>
                  <h3 className="member__name">{m.name}</h3>
                  <p className="small">{m.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand photo="c-plate-hand" title={["Спробуйте сет", <em key="e">від шефа</em>]} text="П'ять змін, які Маттео складає під сезон. Забронюйте столик і скажіть, якщо щось не їсте, — кухня підлаштується." />
    </>
  );
}
