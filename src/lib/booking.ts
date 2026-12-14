// Слой данных бронирования (демо).
// Сейчас заявка никуда не отправляется: submitBooking только имитирует ответ сервера.
// Чтобы подключить настоящий сервер, замените тело submitBooking на fetch к своему API —
// форма и экран подтверждения менять не нужно.

import { SITE } from "@/data/site";

export type BookingRequest = {
  date: string; // ГГГГ-ММ-ДД
  time: string; // ЧЧ:ММ
  guests: number;
  zone: string;
  table: string | null; // null — будь-який вільний стіл
  name: string;
  phone: string; // +380XXXXXXXXX
  wishes: string;
};

export type BookingResult = { ok: true; demo: true } | { ok: false; error: string };

export async function submitBooking(req: BookingRequest): Promise<BookingResult> {
  // Имитация сети. Данные не сохраняются и не передаются.
  void req;
  await new Promise((r) => setTimeout(r, 900));
  return { ok: true, demo: true };
}

/* --- Расписание ---------------------------------------------------------- */

export const BOOK_DAYS_AHEAD = 60;
const STEP = 30; // минут между слотами
const OPEN = 12 * 60;
// Последняя посадка — за 1,5 часа до закрытия зала (кухня закрывается за час)
const CLOSE: Record<number, number> = { 0: 22 * 60, 1: 23 * 60, 2: 23 * 60, 3: 23 * 60, 4: 23 * 60, 5: 24 * 60, 6: 24 * 60 };
const LAST_GAP = 90;
// На сегодня — не раньше чем через час
const LEAD = 60;

export const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export function slotsFor(date: Date, now: Date) {
  const last = CLOSE[date.getDay()] - LAST_GAP;
  const same = sameDay(date, now);
  const earliest = same ? now.getHours() * 60 + now.getMinutes() + LEAD : 0;
  const out: { time: string; ok: boolean; part: "lunch" | "dinner" }[] = [];
  for (let m = OPEN; m <= last; m += STEP) out.push({ time: hhmm(m), ok: m >= earliest, part: m < 17 * 60 ? "lunch" : "dinner" });
  return out;
}

export const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
export const isoDate = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const fromIso = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const MONTHS = ["Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень", "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"];
export const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];

export const formatDate = (d: Date) => new Intl.DateTimeFormat("uk-UA", { weekday: "short", day: "numeric", month: "long" }).format(d);

export function guestsLabel(n: number) {
  const a = n % 10,
    b = n % 100;
  if (a === 1 && b !== 11) return `${n} гість`;
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return `${n} гості`;
  return `${n} гостей`;
}

function plural(n: number, one: string, few: string, many: string) {
  const a = n % 10,
    b = n % 100;
  if (a === 1 && b !== 11) return `${n} ${one}`;
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}
export const seatsLabel = (n: number) => plural(n, "місце", "місця", "місць");
export const tablesLabel = (n: number) => plural(n, "стіл", "столи", "столів");

/* --- Телефон: +380 XX XXX XX XX ------------------------------------------ */

export function phoneDigits(raw: string) {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("380")) d = d.slice(3);
  else if (d.startsWith("80")) d = d.slice(2);
  else if (d.startsWith("0")) d = d.slice(1);
  return d.slice(0, 9);
}
export function phoneFormat(d: string) {
  if (!d) return "";
  const p = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean);
  return "+380 " + p.join(" ");
}

export const restaurantPhone = SITE.phone;
