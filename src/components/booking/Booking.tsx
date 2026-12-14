"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { MAX_GUESTS, ZONES, tableFits, zoneOpen, type Table } from "@/data/hall";
import {
  BOOK_DAYS_AHEAD,
  MONTHS,
  WEEKDAYS,
  formatDate,
  fromIso,
  guestsLabel,
  isoDate,
  phoneDigits,
  phoneFormat,
  seatsLabel,
  tablesLabel,
  sameDay,
  slotsFor,
  submitBooking,
  type BookingRequest,
} from "@/lib/booking";
import { SITE } from "@/data/site";
import { scrollToTarget } from "@/lib/scroll";

type Errors = Partial<Record<"date" | "time" | "name" | "phone", string>>;

const Chevron = ({ dir }: { dir: "l" | "r" }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d={dir === "l" ? "M10 3 5 8l5 5" : "m6 3 5 5-5 5"} fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export function Booking() {
  // «Сегодня» берём только в браузере — сайт статический, дата сборки устарела бы
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setNow(new Date()));
    return () => cancelAnimationFrame(raf);
  }, []);

  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [zone, setZone] = useState("main");
  const [table, setTable] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [wishes, setWishes] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<BookingRequest | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const dateObj = date ? fromIso(date) : null;
  const slots = useMemo(() => (dateObj && now ? slotsFor(dateObj, now) : []), [date, now]); // eslint-disable-line react-hooks/exhaustive-deps
  const zoneObj = ZONES.find((z) => z.id === zone) ?? ZONES[0];
  const tableObj = zoneObj.tables.find((t) => t.id === table) ?? null;

  // Если выбранное больше не подходит — сбрасываем (при рендере, без каскада эффектов)
  if (time && date && slots.length && !slots.some((s) => s.time === time && s.ok)) setTime(null);
  if (tableObj && !tableFits(tableObj, guests)) setTable(null);
  const zoneBlocked = (id: string) => {
    const z = ZONES.find((x) => x.id === id)!;
    if (!zoneOpen(z, dateObj)) return "Працює з травня по вересень";
    if (!z.tables.some((t) => tableFits(t, guests))) return z.tables.every((t) => t.min && guests < t.min) ? `Від ${z.tables[0].min} гостей` : "Немає столу на стільки гостей";
    return null;
  };
  if (zoneBlocked(zone)) {
    const free = ZONES.find((z) => !zoneBlocked(z.id));
    if (free && free.id !== zone) {
      setZone(free.id);
      setTable(null);
    }
  }

  const validate = (): Errors => {
    const e: Errors = {};
    if (!date) e.date = "Оберіть дату візиту";
    if (!time) e.time = date ? "Оберіть час" : "Спершу оберіть дату, потім час";
    if (name.trim().length < 2) e.name = "Вкажіть ім'я — хоча б дві літери";
    if (phone.length !== 9) e.phone = "Вкажіть номер повністю: +380 і ще 9 цифр";
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = (["date", "time", "name", "phone"] as const).find((k) => e[k]);
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
      if (el) {
        scrollToTarget(el);
        window.setTimeout(() => el.querySelector<HTMLElement>(".cal__day[tabindex=\"0\"], input, .slot:not([disabled])")?.focus({ preventScroll: true }), 500);
      }
      return;
    }
    setSending(true);
    const req: BookingRequest = { date: date!, time: time!, guests, zone, table, name: name.trim(), phone: "+380" + phone, wishes: wishes.trim() };
    const res = await submitBooking(req);
    setSending(false);
    if (res.ok) {
      setDone(req);
      requestAnimationFrame(() => {
        if (doneRef.current) {
          scrollToTarget(doneRef.current);
          doneRef.current.focus({ preventScroll: true });
        }
      });
    }
  };

  // Повторная проверка поля после ошибки — сразу при исправлении
  const fix = (k: keyof Errors, ok: boolean) => {
    if (errors[k] && ok) setErrors((v) => ({ ...v, [k]: undefined }));
  };

  if (done) {
    const d = fromIso(done.date);
    const z = ZONES.find((x) => x.id === done.zone)!;
    return (
      <div ref={doneRef} className="bk-done wrap" tabIndex={-1} aria-live="polite">
        <span className="mono bk-done__mono" aria-hidden="true">
          <span>V</span>
        </span>
        <h2 className="h2">
          Заявку <em>сформовано</em>
        </h2>
        <p className="lead">
          Дякуємо, {done.name}! Ось як виглядала б ваша заявка в справжньому ресторані: адміністратор передзвонив би на {phoneFormat(done.phone.slice(4))}, щоб
          підтвердити бронювання.
        </p>
        <dl className="bk-sum bk-sum--done">
          <div>
            <dt>Дата</dt>
            <dd>{formatDate(d)}</dd>
          </div>
          <div>
            <dt>Час</dt>
            <dd>{done.time}</dd>
          </div>
          <div>
            <dt>Гості</dt>
            <dd>{guestsLabel(done.guests)}</dd>
          </div>
          <div>
            <dt>Зала</dt>
            <dd>{z.name}</dd>
          </div>
          <div>
            <dt>Стіл</dt>
            <dd>{done.table ? `№ ${done.table}` : "будь-який вільний"}</dd>
          </div>
          {done.wishes && (
            <div className="bk-sum__wide">
              <dt>Побажання</dt>
              <dd>{done.wishes}</dd>
            </div>
          )}
        </dl>
        <p className="demo-note">
          <b>Демо.</b> Це демонстраційний сайт: справжнє бронювання не створено, дані нікуди не надіслано й не збережено.
        </p>
        <div className="bk-done__actions">
          <button
            type="button"
            className="btn btn--gold"
            onClick={() => {
              setDone(null);
              setDate(null);
              setTime(null);
              setTable(null);
              setName("");
              setPhone("");
              setWishes("");
              setErrors({});
            }}
          >
            Нова заявка
          </button>
          <Link href="/" className="btn btn--line">
            На головну
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} className="bk wrap" onSubmit={onSubmit} noValidate aria-describedby="bk-demo">
      <div className="bk__main">
        <p className="demo-note" id="bk-demo">
          <span>
            <b>Демо-бронювання.</b> Форма працює повністю, але заявка нікуди не надсилається: це сайт-портфоліо, а VELMORA — вигаданий ресторан.
          </span>
        </p>

        {/* 1. Дата */}
        <fieldset className="bk__step" data-field="date" aria-describedby={errors.date ? "err-date" : undefined}>
          <legend className="bk__legend">
            <span>01</span> Дата
          </legend>
          {now ? (
            <Calendar
              now={now}
              value={dateObj}
              onPick={(d) => {
                setDate(isoDate(d));
                fix("date", true);
              }}
            />
          ) : (
            <div className="cal cal--wait" aria-hidden="true" />
          )}
          {errors.date && (
            <p className="bk__err" id="err-date" role="alert">
              {errors.date}
            </p>
          )}
        </fieldset>

        {/* 2. Время */}
        <fieldset className="bk__step" data-field="time" aria-describedby={errors.time ? "err-time" : undefined}>
          <legend className="bk__legend">
            <span>02</span> Час
          </legend>
          {!dateObj ? (
            <p className="small bk__hint">Спершу оберіть дату — покажемо вільний час.</p>
          ) : (
            <div className="slots">
              {(["lunch", "dinner"] as const).map((part) => {
                const list = slots.filter((s) => s.part === part);
                if (!list.length) return null;
                return (
                  <div key={part} className="slots__group">
                    <span className="slots__label">{part === "lunch" ? "Обід" : "Вечеря"}</span>
                    <div className="slots__list" role="radiogroup" aria-label={part === "lunch" ? "Обідній час" : "Вечірній час"}>
                      {list.map((s) => (
                        <button
                          key={s.time}
                          type="button"
                          role="radio"
                          aria-checked={time === s.time}
                          disabled={!s.ok}
                          className="slot"
                          onClick={() => {
                            setTime(s.time);
                            fix("time", true);
                          }}
                        >
                          {s.time}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
              {slots.every((s) => !s.ok) && <p className="small bk__hint">На сьогодні вільного часу вже немає — оберіть інший день.</p>}
            </div>
          )}
          {errors.time && (
            <p className="bk__err" id="err-time" role="alert">
              {errors.time}
            </p>
          )}
        </fieldset>

        {/* 3. Гости */}
        <fieldset className="bk__step">
          <legend className="bk__legend">
            <span>03</span> Гості
          </legend>
          <div className="stepper">
            <button type="button" className="stepper__btn" aria-label="Менше гостей" disabled={guests <= 1} onClick={() => setGuests((g) => Math.max(1, g - 1))}>
              −
            </button>
            <output className="stepper__val" aria-live="polite">
              {guestsLabel(guests)}
            </output>
            <button type="button" className="stepper__btn" aria-label="Більше гостей" disabled={guests >= MAX_GUESTS} onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}>
              +
            </button>
          </div>
          <p className="small bk__hint">
            Компанія понад {MAX_GUESTS} гостей — зателефонуйте нам: <a href={SITE.phoneHref}>{SITE.phone}</a>
          </p>
        </fieldset>

        {/* 4. Зал и стол */}
        <fieldset className="bk__step">
          <legend className="bk__legend">
            <span>04</span> Зала і стіл
          </legend>
          <div className="zones-pick" role="radiogroup" aria-label="Зала">
            {ZONES.map((z) => {
              const blocked = zoneBlocked(z.id);
              return (
                <button
                  key={z.id}
                  type="button"
                  role="radio"
                  aria-checked={zone === z.id}
                  disabled={!!blocked}
                  className="zpick"
                  onClick={() => {
                    setZone(z.id);
                    setTable(null);
                  }}
                >
                  <span className="zpick__name">{z.name}</span>
                  <span className="zpick__note">{blocked ?? `${tablesLabel(z.tables.filter((t) => tableFits(t, guests)).length)} для вас`}</span>
                </button>
              );
            })}
          </div>

          <Plan zone={zoneObj} guests={guests} table={table} onPick={setTable} />

          <div className="plan__foot">
            <button type="button" className={`chip${table === null ? " is-on" : ""}`} aria-pressed={table === null} onClick={() => setTable(null)}>
              <span className="chip__box" aria-hidden="true" />
              Будь-який вільний стіл
            </button>
            <span className="plan__legend small">
              <i className="lg lg--ok" /> підходить <i className="lg lg--sel" /> обрано <i className="lg lg--off" /> не на стільки гостей
            </span>
          </div>
        </fieldset>

        {/* 5. Контакты */}
        <fieldset className="bk__step">
          <legend className="bk__legend">
            <span>05</span> Контакти
          </legend>
          <div className="fields">
            <div className="field" data-field="name">
              <label htmlFor="bk-name">Ім&apos;я</label>
              <input
                id="bk-name"
                name="name"
                autoComplete="given-name"
                value={name}
                maxLength={60}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "err-name" : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  fix("name", e.target.value.trim().length >= 2);
                }}
                placeholder="Як до вас звертатися"
              />
              {errors.name && (
                <p className="bk__err" id="err-name" role="alert">
                  {errors.name}
                </p>
              )}
            </div>
            <div className="field" data-field="phone">
              <label htmlFor="bk-phone">Телефон</label>
              <input
                id="bk-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phoneFormat(phone)}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "err-phone" : undefined}
                onChange={(e) => {
                  const d = phoneDigits(e.target.value);
                  setPhone(d);
                  fix("phone", d.length === 9);
                }}
                placeholder="+380 __ ___ __ __"
              />
              {errors.phone && (
                <p className="bk__err" id="err-phone" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>
            <div className="field field--wide">
              <label htmlFor="bk-wish">
                Побажання <span>необов&apos;язково</span>
              </label>
              <textarea
                id="bk-wish"
                name="wishes"
                rows={3}
                maxLength={300}
                value={wishes}
                onChange={(e) => setWishes(e.target.value)}
                placeholder="Привід, алергії, дитячий стілець, стіл подалі від входу…"
              />
              <span className="field__count" aria-hidden="true">
                {wishes.length} / 300
              </span>
            </div>
          </div>
        </fieldset>
      </div>

      {/* Итог — липкая карточка на ПК */}
      <aside className="bk__side" aria-label="Ваша заявка">
        <div className="bk__card">
          <p className="bk__card-title">Ваша заявка</p>
          <dl className="bk-sum">
            <div>
              <dt>Дата</dt>
              <dd>{dateObj ? formatDate(dateObj) : "—"}</dd>
            </div>
            <div>
              <dt>Час</dt>
              <dd>{time ?? "—"}</dd>
            </div>
            <div>
              <dt>Гості</dt>
              <dd>{guestsLabel(guests)}</dd>
            </div>
            <div>
              <dt>Зала</dt>
              <dd>{zoneObj.name}</dd>
            </div>
            <div>
              <dt>Стіл</dt>
              <dd>{tableObj ? `№ ${tableObj.id} · ${seatsLabel(tableObj.seats)}` : "будь-який вільний"}</dd>
            </div>
          </dl>
          <button type="submit" className="btn btn--gold bk__submit" disabled={sending} aria-busy={sending}>
            {sending ? "Надсилаємо…" : "Надіслати заявку"}
            {!sending && <span className="btn__arrow" aria-hidden="true" />}
          </button>
          <p className="small">Демо: заявка не надсилається. Справжнє бронювання — за телефоном {SITE.phone} (теж демо).</p>
        </div>
      </aside>
    </form>
  );
}

/* --- Календарь ----------------------------------------------------------- */

function Calendar({ now, value, onPick }: { now: Date; value: Date | null; onPick: (d: Date) => void }) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const maxDay = new Date(today);
  maxDay.setDate(maxDay.getDate() + BOOK_DAYS_AHEAD);
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const grid = useRef<HTMLDivElement>(null);

  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7; // понедельник — первый
  const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);
  const canNext = new Date(view.getFullYear(), view.getMonth() + 1, 1) <= maxDay;

  const move = (m: number) => setView(new Date(view.getFullYear(), view.getMonth() + m, 1));

  // Стрелки клавиатуры по дням
  const onKey = (e: React.KeyboardEvent) => {
    const map: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (!(e.key in map)) return;
    const cur = (document.activeElement as HTMLElement)?.dataset.day;
    if (!cur) return;
    e.preventDefault();
    const d = fromIso(cur);
    d.setDate(d.getDate() + map[e.key]);
    if (d < today || d > maxDay) return;
    if (d.getMonth() !== view.getMonth()) setView(new Date(d.getFullYear(), d.getMonth(), 1));
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>(`[data-day="${isoDate(d)}"]`)?.focus());
  };

  return (
    <div className="cal">
      <div className="cal__head">
        <button type="button" className="arrow-btn" aria-label="Попередній місяць" disabled={!canPrev} onClick={() => move(-1)}>
          <Chevron dir="l" />
        </button>
        <p className="cal__month" aria-live="polite">
          {MONTHS[view.getMonth()]} <span>{view.getFullYear()}</span>
        </p>
        <button type="button" className="arrow-btn" aria-label="Наступний місяць" disabled={!canNext} onClick={() => move(1)}>
          <Chevron dir="r" />
        </button>
      </div>
      <div className="cal__week" aria-hidden="true">
        {WEEKDAYS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>
      <div ref={grid} className="cal__grid" role="grid" aria-label={`${MONTHS[view.getMonth()]} ${view.getFullYear()}`} onKeyDown={onKey} key={view.getMonth()}>
        {Array.from({ length: offset }, (_, i) => (
          <span key={"e" + i} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const d = new Date(view.getFullYear(), view.getMonth(), i + 1);
          const off = d < today || d > maxDay;
          const sel = value && sameDay(d, value);
          const isToday = sameDay(d, today);
          return (
            <button
              key={i}
              type="button"
              data-day={isoDate(d)}
              className={`cal__day${isToday ? " is-today" : ""}`}
              disabled={off}
              aria-pressed={!!sel}
              aria-label={`${formatDate(d)}${isToday ? ", сьогодні" : ""}`}
              tabIndex={sel || (!value && isToday) ? 0 : -1}
              onClick={() => onPick(d)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <p className="small cal__note">Бронювання відкрите на {BOOK_DAYS_AHEAD} днів уперед.</p>
    </div>
  );
}

/* --- Схема зала ---------------------------------------------------------- */

const DECOR: Record<string, string> = { main: "відкрита кухня", window: "вікна на вулицю", terrace: "вулиця · гірлянди", wine: "стелажі з вином" };

function Plan({ zone, guests, table, onPick }: { zone: (typeof ZONES)[number]; guests: number; table: string | null; onPick: (id: string | null) => void }) {
  return (
    <div className={`plan plan--${zone.id}`} key={zone.id}>
      <span className="plan__decor">{DECOR[zone.id]}</span>
      <span className="plan__in" aria-hidden="true">
        вхід
      </span>
      {zone.id === "main" && (
        <span className="plan__bar" aria-hidden="true">
          бар
        </span>
      )}
      <div className="plan__area" role="radiogroup" aria-label={`Столи: ${zone.name}`}>
        {zone.tables.map((t: Table) => {
          const fits = tableFits(t, guests);
          const sel = table === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={sel}
              disabled={!fits}
              className={`tbl tbl--${t.shape} tbl--s${t.seats}`}
              style={{ left: `${t.x}%`, top: `${t.y}%` }}
              aria-label={`Стіл № ${t.id}, ${seatsLabel(t.seats)}${t.note ? `, ${t.note}` : ""}${fits ? "" : " — не підходить на " + guestsLabel(guests)}`}
              onClick={() => onPick(sel ? null : t.id)}
            >
              <span className="tbl__n">{t.id}</span>
              <span className="tbl__s">{t.seats}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
