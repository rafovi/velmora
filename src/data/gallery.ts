// Галерея VELMORA: 4 категорії. Фото — Unsplash (тепла тонування під стиль сайту).

export type GalleryCat = "dishes" | "interior" | "evening" | "kitchen";
export const GALLERY_CATS: { id: GalleryCat; name: string }[] = [
  { id: "dishes", name: "Страви" },
  { id: "interior", name: "Інтер'єр" },
  { id: "evening", name: "Атмосфера" },
  { id: "kitchen", name: "Кухня" },
];

export type GalleryItem = { photo: string; cat: GalleryCat; alt: string };

export const GALLERY: GalleryItem[] = [
  { photo: "i-hall", cat: "interior", alt: "Головна зала з лампами над столами" },
  { photo: "m-tartare", cat: "dishes", alt: "Тартар з яловичини з кремом із пармезану" },
  { photo: "a-pour", cat: "evening", alt: "Сомельє наливає вино в келих" },
  { photo: "c-plating", cat: "kitchen", alt: "Шеф викладає страву на тарілку" },
  { photo: "i-arcade", cat: "interior", alt: "Фасад з арками та вечірня тераса" },
  { photo: "m-tagliatelle", cat: "dishes", alt: "Тальятеле з трюфелем на виделці" },
  { photo: "i-candle", cat: "evening", alt: "Свічка на столі ввечері" },
  { photo: "c-fire", cat: "kitchen", alt: "Вогонь на сковороді" },
  { photo: "m-polpo", cat: "dishes", alt: "Восьминіг на грилі" },
  { photo: "i-longtable", cat: "interior", alt: "Довгий стіл під гірляндами" },
  { photo: "a-glasses", cat: "evening", alt: "Келихи червоного вина при свічках" },
  { photo: "c-sauce", cat: "kitchen", alt: "Соус ллється на тарілку" },
  { photo: "m-ris-anatra", cat: "dishes", alt: "Різото з глазурованою качкою" },
  { photo: "i-corner", cat: "interior", alt: "Свічки й лампа на столі серед зелені" },
  { photo: "a-bottle", cat: "evening", alt: "Сомельє тримає пляшку вина" },
  { photo: "c-hands", cat: "kitchen", alt: "Руки кухаря під час подачі" },
  { photo: "m-cervo", cat: "dishes", alt: "Оленина з брусницею" },
  { photo: "i-booths", cat: "interior", alt: "Зала з диванами вздовж стіни й картинами" },
  { photo: "a-red", cat: "evening", alt: "Келих червоного вина" },
  { photo: "c-pass", cat: "kitchen", alt: "Кухарі на роздачі" },
  { photo: "m-pigna", cat: "dishes", alt: "Шоколадний десерт у формі шишки" },
  { photo: "i-arch", cat: "interior", alt: "Арка в залі з теплим світлом" },
  { photo: "i-lamp", cat: "evening", alt: "Настільна лампа на столі біля бару" },
  { photo: "c-pan", cat: "kitchen", alt: "Пара над сковородою на плиті" },
  { photo: "m-capesante", cat: "dishes", alt: "Гребінці зі спаржею та ікрою" },
  { photo: "i-corridor", cat: "interior", alt: "Вузька зала з м'якими диванами" },
  { photo: "a-glass", cat: "evening", alt: "Гість тримає келих білого вина" },
  { photo: "c-tools", cat: "kitchen", alt: "Кухарський посуд на стіні" },
  { photo: "m-ravioli", cat: "dishes", alt: "Равіолі з рикотою та шавлією" },
  { photo: "i-window-2", cat: "interior", alt: "Столи біля вікна" },
  { photo: "i-blur", cat: "evening", alt: "Стіл зі свічкою на тлі вогнів" },
  { photo: "c-saucing", cat: "kitchen", alt: "Шеф поливає страву соусом" },
  { photo: "m-tiramisu", cat: "dishes", alt: "Тірамісу з ягодами" },
  { photo: "i-lounge", cat: "interior", alt: "Лаунж у напівтемряві зі свічками" },
  { photo: "i-table-3", cat: "evening", alt: "Сервірований стіл при свічках" },
  { photo: "p-oven", cat: "kitchen", alt: "Оливкова олія та ступка на камені" },
  { photo: "m-burrata", cat: "dishes", alt: "Буррата з томатами" },
  { photo: "c-dark", cat: "kitchen", alt: "Кухар приправляє страву в напівтемряві" },
  { photo: "p-cutting", cat: "kitchen", alt: "Свіжа паста з-під машинки" },
  { photo: "a-cellar", cat: "evening", alt: "Винний стелаж із підсвіткою" },
];
