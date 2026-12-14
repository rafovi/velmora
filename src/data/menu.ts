// Меню VELMORA (демо). Цены — демонстрационные, в гривнах. Каждое блюдо описано по своему фото.
// Тексты на сайте — на украинском. Структура готова к замене на данные из CMS или API: тот же тип Dish.

export type Allergen =
  | "gluten" | "milk" | "eggs" | "fish" | "crustaceans" | "molluscs"
  | "nuts" | "celery" | "mustard" | "sesame" | "sulphites" | "soy";

export const ALLERGENS: Record<Allergen, string> = {
  gluten: "глютен",
  milk: "молоко",
  eggs: "яйця",
  fish: "риба",
  crustaceans: "ракоподібні",
  molluscs: "молюски",
  nuts: "горіхи",
  celery: "селера",
  mustard: "гірчиця",
  sesame: "кунжут",
  sulphites: "сульфіти",
  soy: "соя",
};

export type Dish = {
  id: string;
  name: string;
  /** Название по-итальянски — как подпись в меню */
  it: string;
  desc: string;
  ingredients: string[];
  weight: string;
  price: number;
  allergens: Allergen[];
  photo: string;
  /** Позиция кадра, если блюдо не по центру */
  pos?: string;
  veg?: boolean;
  signature?: boolean;
};

export type Category = { id: string; name: string; it: string; note: string; dishes: Dish[] };

export const MENU: Category[] = [
  {
    id: "antipasti",
    name: "Закуски",
    it: "Antipasti",
    note: "Відкривають вечір: небагато, але яскраво.",
    dishes: [
      {
        id: "burrata", name: "Буррата з томатами", it: "Burrata e pomodorini",
        desc: "Вершкова буррата з Апулії на тартарі з томатів черрі, краплі витриманого бальзаміку та фісташкова крихта.",
        ingredients: ["буррата", "томати черрі", "бальзамічний оцет 12 років", "фісташка", "базилік", "оливкова олія"],
        weight: "260 г", price: 590, allergens: ["milk", "nuts", "sulphites"], photo: "m-burrata", veg: true,
      },
      {
        id: "carpaccio", name: "Карпачо з яловичини", it: "Carpaccio di manzo",
        desc: "Тонкі скибочки яловичої вирізки, рукола, стружка пармиджано та лимонна заправка з каперсами.",
        ingredients: ["яловича вирізка", "рукола", "пармиджано реджано 24 міс.", "каперси", "лимон", "діжонська гірчиця"],
        weight: "160 г", price: 640, allergens: ["milk", "mustard"], photo: "m-carpaccio",
      },
      {
        id: "tartare", name: "Тартар з яловичини", it: "Battuta di manzo",
        desc: "Яловичина, порубана ножем, із шалотом і каперсами. Зверху — кнель із пармезанового крему, довкола — олія копченої паприки.",
        ingredients: ["яловича вирізка", "шалот", "каперси", "жовток", "крем із пармезану", "копчена паприка", "петрушка"],
        weight: "180 г", price: 690, allergens: ["milk", "eggs", "mustard"], photo: "m-tartare", signature: true,
      },
      {
        id: "arancini", name: "Аранчині з моцарелою", it: "Arancini al ragù di pomodoro",
        desc: "Хрусткі рисові кульки із шафраном і тягучою моцарелою в соусі з томатів сан-марцано.",
        ingredients: ["рис карнаролі", "шафран", "моцарела", "панірування", "томати сан-марцано", "петрушка"],
        weight: "3 шт · 210 г", price: 420, allergens: ["gluten", "milk", "eggs"], photo: "m-arancini", veg: true,
      },
      {
        id: "bruschetta", name: "Брускета з томатами", it: "Bruschetta al pomodoro",
        desc: "Підсушена на вогні чіабата, томати з базиліком і часником, оливкова олія першого холодного віджиму.",
        ingredients: ["чіабата", "томати", "базилік", "часник", "оливкова олія", "морська сіль"],
        weight: "4 шт · 220 г", price: 360, allergens: ["gluten"], photo: "m-bruschetta", veg: true,
      },
      {
        id: "crudo", name: "Крудо із сібаса", it: "Crudo di branzino",
        desc: "Сирий сібас тонкими скибочками в цитрусовій заправці, кільця перцю чилі та краплі лимонного крему.",
        ingredients: ["сібас", "лимон", "апельсин", "перець чилі", "лимонний крем", "мікрозелень"],
        weight: "150 г", price: 720, allergens: ["fish", "milk"], photo: "m-crudo",
      },
      {
        id: "barbabietola", name: "Карпачо з печеного буряка", it: "Barbabietola e avocado",
        desc: "Буряк, запечений у солі, з рулетом з авокадо й огірка, червоною цибулею та малиновим оцтом.",
        ingredients: ["буряк", "авокадо", "огірок", "червона цибуля", "малиновий оцет", "оливкова олія"],
        weight: "190 г", price: 410, allergens: [], photo: "m-barbabietola", veg: true,
      },
    ],
  },
  {
    id: "insalate",
    name: "Салати",
    it: "Insalate",
    note: "Сезонні овочі, сири та трави.",
    dishes: [
      {
        id: "fave", name: "Буррата з бобами та м'ятою", it: "Burrata, fave e menta",
        desc: "Молоді боби й горошок у лимонній олії, буррата, смажений фундук і листя м'яти.",
        ingredients: ["буррата", "боби фава", "зелений горошок", "фундук", "м'ята", "лимонна олія"],
        weight: "280 г", price: 560, allergens: ["milk", "nuts"], photo: "m-fave", veg: true,
      },
      {
        id: "fichi", name: "Буррата з інжиром і персиком", it: "Burrata, fichi e pesche",
        desc: "Стиглий інжир, печений персик і томати черрі довкола буррати, базилік і мед із чорним перцем.",
        ingredients: ["буррата", "інжир", "персик", "томати черрі", "базилік", "мед", "чорний перець"],
        weight: "320 г", price: 620, allergens: ["milk"], photo: "m-fichi", veg: true,
      },
      {
        id: "caprese", name: "Капрезе", it: "Caprese",
        desc: "Томати «бичаче серце» й моцарела фіор ді латте шарами, базилік і густий бальзамічний крем.",
        ingredients: ["томати «бичаче серце»", "моцарела фіор ді латте", "базилік", "бальзамічний крем", "оливкова олія"],
        weight: "260 г", price: 460, allergens: ["milk", "sulphites"], photo: "m-caprese", veg: true,
      },
      {
        id: "rucola", name: "Рукола з прошуто", it: "Rucola e prosciutto crudo",
        desc: "Рукола, прошуто ді Парма 18 місяців, томати черрі та стружка пармиджано.",
        ingredients: ["рукола", "прошуто ді Парма", "томати черрі", "пармиджано реджано", "оливкова олія", "лимон"],
        weight: "220 г", price: 520, allergens: ["milk"], photo: "m-rucola",
      },
      {
        id: "arance", name: "Рукола із сицилійським апельсином", it: "Insalata di arance",
        desc: "Часточки сицилійського апельсина, рукола й тонка червона цибуля в цитрусовій заправці.",
        ingredients: ["апельсин", "рукола", "червона цибуля", "оливкова олія", "білий бальзамік"],
        weight: "200 г", price: 380, allergens: ["sulphites"], photo: "m-arance", veg: true,
      },
      {
        id: "fragole", name: "Рукола з полуницею", it: "Rucola, fragole e noci",
        desc: "Рукола, полуниця, волоський горіх і пармезан. Заправку з меду та витриманого бальзаміку подаємо окремо.",
        ingredients: ["рукола", "полуниця", "волоський горіх", "пармиджано реджано", "мед", "бальзамічний оцет"],
        weight: "210 г", price: 440, allergens: ["milk", "nuts", "sulphites"], photo: "m-fragole", veg: true,
      },
      {
        id: "romana", name: "Романо з анчоусною заправкою", it: "Lattuga romana",
        desc: "Хрустке листя романо, заправка з анчоусів і жовтка, стружка пармиджано та печені томати.",
        ingredients: ["салат романо", "анчоуси", "жовток", "пармиджано реджано", "томати черрі", "часник"],
        weight: "240 г", price: 420, allergens: ["milk", "eggs", "fish", "mustard"], photo: "m-romana",
      },
    ],
  },
  {
    id: "pasta",
    name: "Паста",
    it: "Pasta fresca",
    note: "Щоранку розкачуємо тісто на нашій кухні.",
    dishes: [
      {
        id: "pappardelle", name: "Папарделе з рагу з щоки", it: "Pappardelle al ragù di guancia",
        desc: "Широка яєчна паста та яловича щока, томлена вісім годин у червоному вині з овочами.",
        ingredients: ["папарделе", "яловича щока", "червоне вино", "морква", "селера", "пармиджано", "петрушка"],
        weight: "300 г", price: 620, allergens: ["gluten", "eggs", "milk", "celery", "sulphites"], photo: "m-pappardelle",
      },
      {
        id: "tagliatelle", name: "Тальятеле з трюфелем", it: "Tagliatelle al tartufo",
        desc: "Домашні тальятеле у вершковому маслі з пармиджано, свіжий чорний трюфель натираємо при гостях.",
        ingredients: ["тальятеле", "вершкове масло", "пармиджано реджано", "чорний трюфель"],
        weight: "240 г", price: 890, allergens: ["gluten", "eggs", "milk"], photo: "m-tagliatelle", veg: true, signature: true,
      },
      {
        id: "ravioli", name: "Равіолі з рикотою та шавлією", it: "Ravioli burro e salvia",
        desc: "Тонкі равіолі з рикотою та лимонною цедрою в коричневому маслі з хрусткою шавлією.",
        ingredients: ["равіолі", "рикота", "лимонна цедра", "вершкове масло", "шавлія", "пармиджано"],
        weight: "260 г", price: 540, allergens: ["gluten", "eggs", "milk"], photo: "m-ravioli", veg: true,
      },
      {
        id: "vongole", name: "Спагеті алле вонголе", it: "Spaghetti alle vongole",
        desc: "Спагеті з венерками, що розкрилися в білому вині з часником, петрушкою та дрібкою чилі.",
        ingredients: ["спагеті", "венерки (вонголе)", "біле вино", "часник", "петрушка", "перець чилі"],
        weight: "320 г", price: 690, allergens: ["gluten", "molluscs", "sulphites"], photo: "m-vongole",
      },
      {
        id: "carbonara", name: "Рігатоні карбонара", it: "Rigatoni alla carbonara",
        desc: "Рігатоні, хрусткий гуанчале, крем із жовтків і пекоріно романо, багато чорного перцю.",
        ingredients: ["рігатоні", "гуанчале", "жовток", "пекоріно романо", "чорний перець"],
        weight: "300 г", price: 520, allergens: ["gluten", "eggs", "milk"], photo: "m-carbonara",
      },
      {
        id: "cacio", name: "Тоннарелі качо е пепе", it: "Tonnarelli cacio e pepe",
        desc: "Римська класика: квадратні спагеті, соус із пекоріно романо та підсмаженого чорного перцю.",
        ingredients: ["тоннарелі", "пекоріно романо", "чорний перець"],
        weight: "260 г", price: 460, allergens: ["gluten", "eggs", "milk"], photo: "m-cacio", veg: true,
      },
      {
        id: "trofie", name: "Трофіє з песто", it: "Trofie al pesto genovese",
        desc: "Лігурійські трофіє в песто з базиліку, кедрових горіхів і пармиджано, порубаному вручну.",
        ingredients: ["трофіє", "базилік", "кедрові горіхи", "пармиджано", "пекоріно", "часник", "оливкова олія"],
        weight: "260 г", price: 480, allergens: ["gluten", "milk", "nuts"], photo: "m-trofie", veg: true,
      },
      {
        id: "gnocchi", name: "Ньокі зі страчателою", it: "Gnocchi, pomodoro e stracciatella",
        desc: "Картопляні ньокі в томатному соусі, зверху — прохолодна страчатела та листок базиліку.",
        ingredients: ["картопляні ньокі", "томати", "страчатела", "базилік", "оливкова олія"],
        weight: "300 г", price: 490, allergens: ["gluten", "eggs", "milk"], photo: "m-gnocchi", veg: true,
      },
    ],
  },
  {
    id: "risotto",
    name: "Різото",
    it: "Risotti",
    note: "Карнаролі, бульйон і вісімнадцять хвилин біля плити.",
    dishes: [
      {
        id: "ris-parmigiano", name: "Різото з пармиджано", it: "Risotto al parmigiano",
        desc: "Карнаролі на овочевому бульйоні, пармиджано 36 місяців і тонка хрустка сирна вафля.",
        ingredients: ["рис карнаролі", "овочевий бульйон", "пармиджано реджано 36 міс.", "вершкове масло", "біле вино"],
        weight: "280 г", price: 540, allergens: ["milk", "celery", "sulphites"], photo: "m-ris-parmigiano", veg: true,
      },
      {
        id: "ris-porcini", name: "Різото з білими грибами", it: "Risotto ai porcini",
        desc: "Білі гриби, підсмажені на вершковому маслі, чебрець і пармиджано.",
        ingredients: ["рис карнаролі", "білі гриби", "чебрець", "пармиджано", "вершкове масло", "грибний бульйон"],
        weight: "290 г", price: 690, allergens: ["milk", "celery", "sulphites"], photo: "m-ris-porcini", veg: true,
      },
      {
        id: "ris-piselli", name: "Зелене різото із шавлією", it: "Risotto verde",
        desc: "Різото з кремом зі шпинату й горошку, хрустке листя шавлії та рикота салата.",
        ingredients: ["рис карнаролі", "шпинат", "зелений горошок", "шавлія", "рикота салата", "вершкове масло"],
        weight: "290 г", price: 520, allergens: ["milk", "celery"], photo: "m-ris-piselli", veg: true,
      },
      {
        id: "ris-milanese", name: "Різото по-міланськи", it: "Risotto alla milanese",
        desc: "Золоте різото із шафраном на яловичому бульйоні, вершкове масло та пармиджано.",
        ingredients: ["рис карнаролі", "шафран", "яловичий бульйон", "вершкове масло", "пармиджано", "біле вино"],
        weight: "280 г", price: 580, allergens: ["milk", "celery", "sulphites"], photo: "m-ris-milanese",
      },
      {
        id: "ris-mare", name: "Різото з морепродуктами", it: "Risotto ai frutti di mare",
        desc: "Креветки, мідії та венерки, томатна вода й біск із панцирів, краплі перцевої олії.",
        ingredients: ["рис карнаролі", "креветки", "мідії", "венерки", "біск", "томати", "петрушка"],
        weight: "320 г", price: 860, allergens: ["crustaceans", "molluscs", "celery", "sulphites"], photo: "m-ris-mare",
      },
      {
        id: "ris-anatra", name: "Різото з глазурованою качкою", it: "Risotto all'anatra",
        desc: "Різото на міцному качиному бульйоні та качина ніжка конфі в глазурі з меду й бальзаміку.",
        ingredients: ["рис карнаролі", "качина ніжка конфі", "качиний бульйон", "мед", "бальзамічний оцет", "чебрець"],
        weight: "330 г", price: 760, allergens: ["milk", "celery", "sulphites"], photo: "m-ris-anatra", signature: true,
      },
      {
        id: "ris-zucchine", name: "Різото з цукіні та м'ятою", it: "Risotto zucchine e menta",
        desc: "Цукіні з гриля, м'ятна олія та лимонна цедра — легке літнє різото.",
        ingredients: ["рис карнаролі", "цукіні", "м'ята", "лимонна цедра", "пармиджано", "овочевий бульйон"],
        weight: "290 г", price: 490, allergens: ["milk", "celery"], photo: "m-ris-zucchine", veg: true,
      },
    ],
  },
  {
    id: "secondi",
    name: "Основні страви",
    it: "Secondi",
    note: "М'ясо й дичина, вогонь і довге томління.",
    dishes: [
      {
        id: "guancia", name: "Томлена яловича щока", it: "Guancia brasata",
        desc: "Щока, томлена дванадцять годин у червоному вині, картопляне пюре та печені овочі.",
        ingredients: ["яловича щока", "червоне вино", "картопля", "вершкове масло", "морква", "броколі"],
        weight: "320 г", price: 890, allergens: ["milk", "celery", "sulphites"], photo: "m-guancia",
      },
      {
        id: "cervo", name: "Оленина з брусницею", it: "Cervo e mirtilli rossi",
        desc: "Філе оленя середнього просмаження, крем із пастернаку, брусниця та зелена спаржа.",
        ingredients: ["філе оленя", "пастернак", "брусниця", "спаржа", "вершки", "соус із червоного вина"],
        weight: "280 г", price: 1290, allergens: ["milk", "sulphites"], photo: "m-cervo", signature: true,
      },
      {
        id: "anatra", name: "Качина грудка з полентою", it: "Petto d'anatra e polenta",
        desc: "Рожева качина грудка, хрустка полента, мангольд і печений гарбуз, соус на качиних кістках.",
        ingredients: ["качина грудка", "полента", "мангольд", "гарбуз", "качиний соус"],
        weight: "340 г", price: 980, allergens: ["milk", "celery"], photo: "m-anatra",
      },
      {
        id: "agnello", name: "Каре ягняти", it: "Carré d'agnello",
        desc: "Каре в трав'яній скоринці, печений томат, пюре з баклажана та соус на кістках ягняти.",
        ingredients: ["каре ягняти", "розмарин", "томат", "баклажан", "часник", "соус з ягняти"],
        weight: "360 г", price: 1380, allergens: ["celery", "sulphites"], photo: "m-agnello",
      },
      {
        id: "vitello", name: "Телятина з весняними овочами", it: "Vitello primavera",
        desc: "Теляча вирізка, крем із броколі, молодий горошок і зморшки у вершковому соусі.",
        ingredients: ["теляча вирізка", "броколі", "зелений горошок", "зморшки", "вершки", "мікрозелень"],
        weight: "300 г", price: 1180, allergens: ["milk"], photo: "m-vitello",
      },
      {
        id: "filetto", name: "Філе-міньйон із крокетом", it: "Filetto e crocchetta",
        desc: "Яловича вирізка з рожевою серединою, крокет із бичачого хвоста, гриби та крем із селери.",
        ingredients: ["яловича вирізка", "бичачий хвіст", "панірування", "лисички", "корінь селери", "соус демі-глас"],
        weight: "320 г", price: 1490, allergens: ["gluten", "milk", "eggs", "celery"], photo: "m-filetto",
      },
      {
        id: "tagliata", name: "Тальята з рибаю", it: "Tagliata di manzo",
        desc: "Рибай із гриля, нарізаний скибами, печені томати черрі та хрустка капуста кале зверху.",
        ingredients: ["рибай", "томати черрі", "капуста кале", "розмарин", "морська сіль", "оливкова олія"],
        weight: "350 г", price: 1650, allergens: [], photo: "m-tagliata",
      },
    ],
  },
  {
    id: "mare",
    name: "Морепродукти",
    it: "Dal mare",
    note: "Риба й морепродукти — кілька поставок на тиждень.",
    dishes: [
      {
        id: "polpo", name: "Восьминіг на грилі", it: "Polpo alla griglia",
        desc: "Восьминіг, томлений і обпалений на вугіллі, крем із копченої паприки та шпинат.",
        ingredients: ["восьминіг", "копчена паприка", "шпинат", "часник", "лимон", "оливкова олія"],
        weight: "220 г", price: 980, allergens: ["molluscs"], photo: "m-polpo", signature: true,
      },
      {
        id: "capesante", name: "Гребінці зі спаржею та ікрою", it: "Capesante e caviale",
        desc: "Обсмажені гребінці, зелена спаржа, кубики авокадо, ікра та соус бер-блан.",
        ingredients: ["морські гребінці", "спаржа", "авокадо", "ікра", "вершкове масло", "біле вино"],
        weight: "200 г", price: 1190, allergens: ["molluscs", "fish", "milk", "sulphites"], photo: "m-capesante",
      },
      {
        id: "branzino", name: "Сібас на травах", it: "Branzino alle erbe",
        desc: "Філе сібаса з хрусткою шкіркою на зеленому кремі зі шпинату, авокадо та крихта з чорних оливок.",
        ingredients: ["філе сібаса", "шпинат", "петрушка", "авокадо", "чорні оливки", "лимон"],
        weight: "260 г", price: 990, allergens: ["fish"], photo: "m-branzino",
      },
      {
        id: "nero", name: "Чорні тальоліні з морепродуктами", it: "Tagliolini al nero di seppia",
        desc: "Тальоліні з чорнилом каракатиці, мідії та креветки, стружка твердого сиру й лимонна цедра.",
        ingredients: ["тальоліні з чорнилом", "мідії", "креветки", "часник", "біле вино", "лимон"],
        weight: "320 г", price: 780, allergens: ["gluten", "eggs", "crustaceans", "molluscs", "milk", "sulphites"], photo: "m-nero",
      },
      {
        id: "cozze", name: "Мідії в білому вині", it: "Cozze al vino bianco",
        desc: "Мідії, що розкрилися в білому вині з вершковим маслом, часником і петрушкою. Подаємо з лимоном.",
        ingredients: ["мідії", "біле вино", "вершкове масло", "часник", "петрушка", "лимон"],
        weight: "500 г", price: 690, allergens: ["molluscs", "milk", "sulphites"], photo: "m-cozze",
      },
      {
        id: "ostriche", name: "Устриці на льоду", it: "Ostriche",
        desc: "Устриці на колотому льоду, лимон і соус міньйонет із шалоту та червоного винного оцту.",
        ingredients: ["устриці", "лимон", "шалот", "червоний винний оцет", "чорний перець"],
        weight: "6 шт", price: 1290, allergens: ["molluscs", "sulphites"], photo: "m-ostriche",
      },
      {
        id: "salmone", name: "Лосось зі спаржею та гранатом", it: "Salmone, asparagi e melograno",
        desc: "Лосось із хрусткою шкіркою, зелена спаржа, горошок, маринована червона цибуля та зерна граната.",
        ingredients: ["філе лосося", "спаржа", "зелений горошок", "червона цибуля", "гранат", "оливкова олія"],
        weight: "240 г", price: 890, allergens: ["fish"], photo: "m-salmone",
      },
      {
        id: "gamberi", name: "Креветки в біску", it: "Gamberi in bisque",
        desc: "Тигрові креветки в гарячому біску з панцирів із томатами та зеленню — подаємо, поки йде пара.",
        ingredients: ["тигрові креветки", "біск", "томати", "вершки", "бренді", "петрушка"],
        weight: "280 г", price: 920, allergens: ["crustaceans", "milk", "celery"], photo: "m-gamberi",
      },
    ],
  },
  {
    id: "dolci",
    name: "Десерти",
    it: "Dolci",
    note: "Кондитерський цех працює з полудня.",
    dishes: [
      {
        id: "tiramisu", name: "Тірамісу", it: "Tiramisù",
        desc: "Савоярді в еспресо, крем із маскарпоне та какао. Подаємо з ягодами.",
        ingredients: ["маскарпоне", "савоярді", "еспресо", "жовток", "какао", "ягоди"],
        weight: "160 г", price: 290, allergens: ["gluten", "eggs", "milk"], photo: "m-tiramisu",
      },
      {
        id: "pannacotta", name: "Панакота з полуницею", it: "Panna cotta alle fragole",
        desc: "Ванільна панакота на вершках, свіжа полуниця та м'ята.",
        ingredients: ["вершки", "ваніль", "полуниця", "м'ята", "цукор"],
        weight: "170 г", price: 260, allergens: ["milk"], photo: "m-pannacotta",
      },
      {
        id: "caramello", name: "Крем-карамель із персиком", it: "Crème caramel e pesca",
        desc: "Крем-карамель, сорбет із білого персика, листок карамельного тюїлю та квіти лаванди.",
        ingredients: ["молоко", "яйця", "карамель", "персиковий сорбет", "тюїль", "лаванда"],
        weight: "180 г", price: 320, allergens: ["milk", "eggs", "gluten"], photo: "m-caramello",
      },
      {
        id: "pistacchio", name: "Фісташкова сфера", it: "Sfera al pistacchio",
        desc: "Мус із сицилійської фісташки у фісташковій крихті, усередині — малинове конфі.",
        ingredients: ["фісташка", "білий шоколад", "вершки", "малина", "пісочне тісто"],
        weight: "140 г", price: 380, allergens: ["nuts", "milk", "eggs", "gluten"], photo: "m-pistacchio",
      },
      {
        id: "fondente", name: "Шоколадний фондан", it: "Tortino al cioccolato",
        desc: "Гарячий фондан із рідкою серединою з темного шоколаду, ягоди та ванільний крем.",
        ingredients: ["темний шоколад 70%", "вершкове масло", "яйця", "борошно", "полуниця", "ожина"],
        weight: "170 г", price: 340, allergens: ["gluten", "eggs", "milk"], photo: "m-fondente",
      },
      {
        id: "cannoli", name: "Канолі з рикотою", it: "Cannoli siciliani",
        desc: "Хрусткі трубочки з кремом із рикоти та фісташками по краях.",
        ingredients: ["тісто для канолі", "рикота", "цукрова пудра", "фісташка", "апельсинова цедра"],
        weight: "3 шт", price: 290, allergens: ["gluten", "milk", "eggs", "nuts"], photo: "m-cannoli",
      },
      {
        id: "pigna", name: "Шоколадна шишка", it: "La pigna",
        desc: "Фірмовий десерт: шоколадний мус у формі шишки на кедровому праліне та какао-крихті.",
        ingredients: ["темний шоколад", "кедровий горіх", "праліне", "вершки", "какао-крихта"],
        weight: "150 г", price: 420, allergens: ["milk", "eggs", "nuts", "gluten"], photo: "m-pigna", signature: true,
      },
      {
        id: "gelato", name: "Джелато з лісового горіха", it: "Gelato alla nocciola",
        desc: "Горіхове джелато власного приготування, карамелізований фундук і вафельна крихта.",
        ingredients: ["молоко", "вершки", "фундук із П'ємонту", "цукор", "вафля"],
        weight: "120 г", price: 220, allergens: ["milk", "nuts", "gluten"], photo: "m-gelato", veg: true,
      },
    ],
  },
  {
    id: "bevande",
    name: "Безалкогольні напої",
    it: "Bevande",
    note: "Домашні лимонади, холодний чай і кава.",
    dishes: [
      {
        id: "amalfi", name: "Лимонад «Амальфі»", it: "Limonata Amalfi",
        desc: "Лимон і апельсин, м'ята й тонік — освіжальний і не солодкий.",
        ingredients: ["лимон", "апельсин", "м'ята", "тонік", "лід"],
        weight: "350 мл", price: 190, allergens: [], photo: "m-amalfi", veg: true,
      },
      {
        id: "rosmarino", name: "Червоний апельсин і розмарин", it: "Arancia rossa e rosmarino",
        desc: "Сік червоного апельсина, сироп із розмарину та содова.",
        ingredients: ["червоний апельсин", "розмарин", "содова", "лід"],
        weight: "350 мл", price: 190, allergens: [], photo: "m-rosmarino", veg: true,
      },
      {
        id: "tramonto", name: "«Захід сонця»", it: "Tramonto",
        desc: "Шари малини, маракуї та апельсина, зверху — легка піна. Подаємо з ягодою.",
        ingredients: ["малина", "маракуя", "апельсин", "піна з аквафаби"],
        weight: "300 мл", price: 220, allergens: [], photo: "m-tramonto", veg: true,
      },
      {
        id: "cetriolo", name: "Огірок, лайм і м'ята", it: "Cetriolo e lime",
        desc: "Огірок, лайм і м'ята з колотим льодом — безалкогольна класика на спекотний вечір.",
        ingredients: ["огірок", "лайм", "м'ята", "тростинний сироп", "содова"],
        weight: "350 мл", price: 180, allergens: [], photo: "m-cetriolo", veg: true,
      },
      {
        id: "arancia", name: "«Сицилія»", it: "Sicilia",
        desc: "Гібіскус, червоний апельсин і м'ята в келиху на ніжці.",
        ingredients: ["гібіскус", "червоний апельсин", "м'ята", "лід"],
        weight: "250 мл", price: 210, allergens: [], photo: "m-arancia", veg: true,
      },
      {
        id: "te", name: "Холодний чай із лаймом", it: "Tè freddo",
        desc: "Чорний чай холодного заварювання, лайм і трохи меду.",
        ingredients: ["чорний чай", "лайм", "мед", "лід"],
        weight: "400 мл", price: 160, allergens: [], photo: "m-te", veg: true,
      },
      {
        id: "espresso", name: "Еспресо", it: "Espresso",
        desc: "Суміш арабіки та робусти середнього обсмаження, щільний і з густою пінкою.",
        ingredients: ["кава арабіка", "кава робуста"],
        weight: "30 мл", price: 90, allergens: [], photo: "m-espresso", veg: true,
      },
      {
        id: "cappuccino", name: "Капучино", it: "Cappuccino",
        desc: "Подвійний еспресо та щільна молочна піна.",
        ingredients: ["еспресо", "молоко"],
        weight: "180 мл", price: 120, allergens: ["milk"], photo: "m-cappuccino", veg: true,
      },
    ],
  },
];

export const ALL_DISHES = MENU.flatMap((c) => c.dishes.map((d) => ({ ...d, cat: c.id })));
export const dishById = (id: string) => ALL_DISHES.find((d) => d.id === id);
export const formatPrice = (n: number) => `${n.toLocaleString("uk-UA")} ₴`;
