// Все контакты ДЕМОНСТРАЦИОННЫЕ: VELMORA — концептуальный бренд для портфолио.
// Чтобы подключить реальные данные, достаточно поменять значения здесь.

const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://rafovi.github.io";

export const SITE = {
  name: "VELMORA",
  fullName: "VELMORA — cucina d'autore",
  tagline: "cucina d'autore · Kyiv",
  origin,
  url: origin + (process.env.NEXT_PUBLIC_BASE_PATH || ""),
  city: "Київ",
  address: "вул. Рейтарська, 00",
  addressNote: "Старий Київ (демо-адреса)",
  // Точка на карте: район Рейтарской (демонстрационная локация, не чужое заведение)
  coords: { lat: 50.4523, lng: 30.5122 },
  phone: "+380 00 000 00 00",
  phoneHref: "tel:+380000000000",
  email: "table@velmora.example",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Telegram", href: "https://t.me/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
  ],
  hours: [
    { days: "Пн — Чт", time: "12:00 — 23:00" },
    { days: "Пт — Сб", time: "12:00 — 00:00" },
    { days: "Нд", time: "12:00 — 22:00" },
  ],
  kitchen: "Кухня зачиняється за годину до закриття залу",
};

export type NavItem = { label: string; href: string; num: string };

export const NAV: NavItem[] = [
  { label: "Меню", href: "/menu/", num: "I" },
  { label: "Про ресторан", href: "/about/", num: "II" },
  { label: "Шеф і команда", href: "/chef/", num: "III" },
  { label: "Галерея", href: "/gallery/", num: "IV" },
  { label: "Бронювання", href: "/booking/", num: "V" },
  { label: "Контакти", href: "/contacts/", num: "VI" },
];

export const mapsRoute = `https://www.google.com/maps/dir/?api=1&destination=${SITE.coords.lat},${SITE.coords.lng}`;
export const mapsEmbed = `https://maps.google.com/maps?q=${SITE.coords.lat},${SITE.coords.lng}&t=m&z=16&ie=UTF8&iwloc=B&output=embed`;
