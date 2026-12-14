// Зали й столи VELMORA (демо). Використовується на сторінці «Про ресторан» і в бронюванні.
// Координати столів — у відсотках від плану своєї зали.

export type Table = { id: string; seats: number; x: number; y: number; shape: "round" | "rect"; min?: number; note?: string };
export type Zone = { id: string; name: string; note: string; photo: string; seasonal?: boolean; tables: Table[] };

export const ZONES: Zone[] = [
  {
    id: "main",
    name: "Головна зала",
    note: "Лампи над кожним столом, білі скатертини, вид на відкриту кухню.",
    photo: "i-hall",
    tables: [
      { id: "1", seats: 2, x: 12, y: 22, shape: "round" },
      { id: "2", seats: 2, x: 12, y: 52, shape: "round" },
      { id: "7", seats: 2, x: 12, y: 82, shape: "round" },
      { id: "3", seats: 4, x: 38, y: 22, shape: "rect" },
      { id: "4", seats: 4, x: 38, y: 52, shape: "rect" },
      { id: "5", seats: 4, x: 64, y: 22, shape: "rect" },
      { id: "6", seats: 6, x: 66, y: 52, shape: "rect" },
      { id: "8", seats: 8, x: 52, y: 82, shape: "rect", note: "довгий стіл" },
    ],
  },
  {
    id: "window",
    name: "Біля вікна",
    note: "Столи вздовж високих вікон — тихіше й світліше ввечері.",
    photo: "i-window",
    tables: [
      { id: "11", seats: 2, x: 16, y: 26, shape: "round" },
      { id: "12", seats: 2, x: 38, y: 26, shape: "round" },
      { id: "13", seats: 2, x: 60, y: 26, shape: "round" },
      { id: "14", seats: 2, x: 82, y: 26, shape: "round" },
      { id: "15", seats: 4, x: 30, y: 70, shape: "rect" },
      { id: "16", seats: 4, x: 68, y: 70, shape: "rect" },
    ],
  },
  {
    id: "terrace",
    name: "Тераса",
    note: "Під гірляндами та зеленню. Працює з травня по вересень.",
    photo: "i-terrace",
    seasonal: true,
    tables: [
      { id: "21", seats: 2, x: 16, y: 24, shape: "round" },
      { id: "22", seats: 2, x: 40, y: 24, shape: "round" },
      { id: "23", seats: 4, x: 66, y: 26, shape: "round" },
      { id: "24", seats: 4, x: 22, y: 70, shape: "rect" },
      { id: "25", seats: 4, x: 50, y: 70, shape: "rect" },
      { id: "26", seats: 6, x: 80, y: 70, shape: "rect" },
    ],
  },
  {
    id: "wine",
    name: "Винна кімната",
    note: "Приватна кімната серед стелажів — для компанії від 6 до 12 гостей.",
    photo: "i-wine-room",
    tables: [{ id: "31", seats: 12, x: 50, y: 52, shape: "rect", min: 6, note: "приватна кімната" }],
  },
];

export const MAX_GUESTS = 12;

/** Стіл підходить, якщо всі гості вміщуються і місць не набагато більше, ніж гостей. */
export function tableFits(t: Table, guests: number) {
  if (guests > t.seats) return false;
  if (t.min) return guests >= t.min;
  return t.seats - guests <= 4;
}

/** Тераса відкрита з травня по вересень (місяці 4–8 у JS). */
export function zoneOpen(z: Zone, date: Date | null) {
  if (!z.seasonal || !date) return true;
  const m = date.getMonth();
  return m >= 4 && m <= 8;
}

export const zoneSeats = (z: Zone) => z.tables.reduce((s, t) => s + t.seats, 0);
