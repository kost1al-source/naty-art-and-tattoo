export type Locale = 'ru' | 'cs' | 'en';

export type PortfolioCategory = 'all' | 'surreal' | 'mini' | 'emblems' | 'promo';
export type FinishedCategory = 'all' | 'graphic' | 'floral' | 'minimal';

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'all'>;
  image: string;
  priceBadge: Record<Locale, string>;
  defaultSize: Record<Locale, string>;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  description: Record<Locale, string>;
  details: Record<Locale, string[]>;
  tag: Record<Locale, string>;
}

export interface FinishedWorkItem {
  id: string;
  category: Exclude<FinishedCategory, 'all'>;
  image: string;
  styleTag: Record<Locale, string>;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
}

export interface SizeTier {
  id: string;
  label: Record<Locale, string>;
  priceText: Record<Locale, string>;
  scaleFactor: number;
  isExactAnchor: boolean;
  note: Record<Locale, string>;
}

export const INSTAGRAM_URL =
  'https://www.instagram.com/naty_art_and_tattoo?knvt=N2NjZnRrY2tnYTdq';

export const INSTAGRAM_HANDLE = '@naty_art_and_tattoo';

const BASE = import.meta.env.BASE_URL;

export const IMAGES = {
  heroSilhouetteBg: `${BASE}images/bg-gothic-silhouette.jpg?v=3`,
  smokeBg: `${BASE}images/bg-gothic-smoke.jpg?v=3`,
  artistPortrait: `${BASE}images/artist-natali.jpg`,
  studioKabinet: `${BASE}images/studio-kabinet.jpg?v=3`,
  browsWork: `${BASE}images/brows-work.jpg?v=4`,
  sizeGuide: `${BASE}images/size-guide.jpg`,
};

export const FINISHED_TATTOOS: FinishedWorkItem[] = [
  {
    id: 'finished-lily',
    category: 'floral',
    image: `${BASE}images/tattoo-work-1.jpg?v=3`,
    styleTag: {
      ru: 'Флористика · Алый акцент',
      cs: 'Květiny · Karmínový akcent',
      en: 'Floral · Crimson Accent',
    },
    title: {
      ru: 'Лилия с алыми линиями на рёбрах',
      cs: 'Lilie s karmínovými liniemi na žebrech',
      en: 'Lily with Crimson Lines on Ribs',
    },
    caption: {
      ru: 'Изящный цветок с выразительными красными тычинками и плавным стеблем вдоль линии тела.',
      cs: 'Jemný květ s karmínovými detaily a plynulou linií podél těla.',
      en: 'Delicate lily with crisp crimson highlights flowing naturally along the torso.',
    },
  },
  {
    id: 'finished-cross',
    category: 'graphic',
    image: `${BASE}images/tattoo-work-cross.jpg`,
    styleTag: {
      ru: 'Готика · Орнамент',
      cs: 'Gotika · Ornament',
      en: 'Gothic · Ornament',
    },
    title: {
      ru: 'Готический орнаментальный крест на спине',
      cs: 'Gotický ornamentální kříž na zádech',
      en: 'Gothic Ornamental Cross on Back',
    },
    caption: {
      ru: 'Симметричный крупный крест с плотной детализацией, тенями и филигранными узорами по оси позвоночника.',
      cs: 'Symetrický kříž s detailním stínováním a filigránskými vzory podél páteře.',
      en: 'Symmetrical back centerpiece featuring rich gothic filigree and balanced shading.',
    },
  },
  {
    id: 'finished-reaper',
    category: 'graphic',
    image: `${BASE}images/tattoo-work-reaper.jpg`,
    styleTag: {
      ru: 'Графика · Тёмная эстетика',
      cs: 'Grafika · Temná estetika',
      en: 'Graphic · Dark Aesthetic',
    },
    title: {
      ru: 'Палач с топором на предплечье',
      cs: 'Kat se sekerou na předloktí',
      en: 'Executioner with Axe on Forearm',
    },
    caption: {
      ru: 'Контрастный чёрно-серый сюжет с проработкой капюшона и складок плаща.',
      cs: 'Kontrastní černošedý motiv s propracovanými detaily kápě a záhybů pláště.',
      en: 'High-contrast black & grey gothic piece with crisp hood and robe shading.',
    },
  },
  {
    id: 'finished-angel',
    category: 'graphic',
    image: `${BASE}images/tattoo-work-angel.jpg`,
    styleTag: {
      ru: 'Графика · Блэкворк',
      cs: 'Grafika · Blackwork',
      en: 'Graphic · Blackwork',
    },
    title: {
      ru: 'Архангел в доспехах с мечом',
      cs: 'Archanděl ve zbroji s mečem',
      en: 'Armored Archangel with Sword',
    },
    caption: {
      ru: 'Детализированная композиция на плече с крыльями, латами и мечом.',
      cs: 'Detailní kompozice na rameni s křídly, zbrojí a mečem.',
      en: 'Detailed upper-arm piece featuring textured wings, armor, and blade.',
    },
  },
  {
    id: 'finished-koi',
    category: 'graphic',
    image: `${BASE}images/tattoo-work-koi.jpg`,
    styleTag: {
      ru: 'Графика · Символика',
      cs: 'Grafika · Symbolika',
      en: 'Graphic · Symbolism',
    },
    title: {
      ru: 'Два карпа Кои на предплечье',
      cs: 'Dva kapři Koi na předloktí',
      en: 'Twin Koi Fish on Forearm',
    },
    caption: {
      ru: 'Чистые контуры, динамика движения и аккуратная точечная штриховка плавников.',
      cs: 'Čisté linie, dynamický pohyb a jemné stínování ploutví.',
      en: 'Clean linework and dynamic twin koi motion with delicate fin shading.',
    },
  },
  {
    id: 'finished-back-flora',
    category: 'floral',
    image: `${BASE}images/tattoo-work-back-flora.jpg`,
    styleTag: {
      ru: 'Графика · Флористика',
      cs: 'Grafika · Květiny',
      en: 'Fine Line · Floral',
    },
    title: {
      ru: 'Феникс с цветами и солнцем на спине',
      cs: 'Fénix s květy a sluncem na zádech',
      en: 'Phoenix with Flowers & Sun on Back',
    },
    caption: {
      ru: 'Утончённый феникс с цветочным шлейфом под солнцем и полумесяцем между лопаток.',
      cs: 'Jemný fénix s květinovým ocasem pod sluncem a půlměsícem mezi lopatkami.',
      en: 'Delicate phoenix with floral tail beneath a celestial sun and crescent moon.',
    },
  },
  {
    id: 'finished-arm-flora',
    category: 'floral',
    image: `${BASE}images/tattoo-work-arm-flora.jpg`,
    styleTag: {
      ru: 'Флористика · Тонкая линия',
      cs: 'Květiny · Jemná linka',
      en: 'Floral · Fine Line',
    },
    title: {
      ru: 'Ветвь с цветами на предплечье',
      cs: 'Květinová větvička na předloktí',
      en: 'Botanical Branch on Forearm',
    },
    caption: {
      ru: 'Плавная растительная композиция, повторяющая естественный изгиб руки.',
      cs: 'Plynulá rostlinná kompozice kopírující přirozený tvar ruky.',
      en: 'Flowing floral stem wrapping softly along the forearm contour.',
    },
  },
  {
    id: 'finished-ankle',
    category: 'floral',
    image: `${BASE}images/tattoo-work-ankle.jpg`,
    styleTag: {
      ru: 'Флористика · Щиколотка',
      cs: 'Květiny · Kotník',
      en: 'Floral · Ankle',
    },
    title: {
      ru: 'Цветочный браслет на щиколотке',
      cs: 'Květinový náramek na kotníku',
      en: 'Floral Wrap on Ankle',
    },
    caption: {
      ru: 'Лёгкие бутоны и листья с чётким контрастным штрихом.',
      cs: 'Jemné květy a lístky s čistým stínováním.',
      en: 'Delicate blossoms and leaves wrapping cleanly around the ankle.',
    },
  },
  {
    id: 'finished-script-1',
    category: 'minimal',
    image: `${BASE}images/tattoo-work-2.jpg?v=3`,
    styleTag: {
      ru: 'Минимализм · Леттеринг',
      cs: 'Minimalismus · Lettering',
      en: 'Minimalism · Script',
    },
    title: {
      ru: 'Каллиграфическая надпись «Self love»',
      cs: 'Kaligrafický nápis „Self love“',
      en: 'Calligraphic Script “Self love”',
    },
    caption: {
      ru: 'Тончайшая игла и ровный плавный росчерк — аккуратная надпись на линии рёбер.',
      cs: 'Nejtenčí jehla a plynulý tah — jemný nápis na žebrech.',
      en: 'Ultra-fine needle precision with clean lettering along the ribcage.',
    },
  },
  {
    id: 'finished-script-2',
    category: 'minimal',
    image: `${BASE}images/tattoo-work-3.jpg?v=3`,
    styleTag: {
      ru: 'Минимализм · Надпись',
      cs: 'Minimalismus · Nápis',
      en: 'Minimalism · Script',
    },
    title: {
      ru: 'Надпись «Under the wing of an angel»',
      cs: 'Nápis „Under the wing of an angel“',
      en: 'Script “Under the wing of an angel”',
    },
    caption: {
      ru: 'Тонкий рукописный шрифт под линией груди на рёбрах.',
      cs: 'Jemné ručně psané písmo pod linií hrudníku na žebrech.',
      en: 'Delicate handwritten script placed cleanly along the ribcage.',
    },
  },
  {
    id: 'finished-hands',
    category: 'minimal',
    image: `${BASE}images/tattoo-work-hands.jpg`,
    styleTag: {
      ru: 'Минимализм · Семья',
      cs: 'Minimalismus · Rodina',
      en: 'Minimalism · Family',
    },
    title: {
      ru: 'Рука мамы и детские ручки',
      cs: 'Ruka mámy a dětské ručičky',
      en: 'Parent Hand & Two Baby Hands',
    },
    caption: {
      ru: 'Трогательный семейный контур: две маленькие детские ручки держатся за руку родителя в окружении алых сердечек.',
      cs: 'Něžná rodinná linie: dvě malé dětské ručičky drží ruku rodiče v obklopení drobných červených srdíček.',
      en: 'Tender family line-art of two tiny hands holding a parent’s hand accented with three tiny red hearts.',
    },
  },
  {
    id: 'finished-stars',
    category: 'minimal',
    image: `${BASE}images/tattoo-work-stars.jpg`,
    styleTag: {
      ru: 'Минимализм · Микро-линия',
      cs: 'Minimalismus · Mikro linka',
      en: 'Minimalism · Micro Line',
    },
    title: {
      ru: 'Созвездие и звёзды на ключице',
      cs: 'Souhvězdí a hvězdy na klíční kosti',
      en: 'Constellation & Stars on Collarbone',
    },
    caption: {
      ru: 'Невесомые точки, звёзды и тонкие лучи на линии плеча и ключицы.',
      cs: 'Jemné tečky, hvězdy a tenké paprsky v oblasti klíční kosti.',
      en: 'Featherlight fine-line stars and cosmic sparkles across the collarbone.',
    },
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'surreal-flash',
    category: 'surreal',
    image: `${BASE}images/flash-surreal.jpg`,
    priceBadge: {
      ru: 'от 1 500 Kč',
      cs: 'od 1 500 Kč',
      en: 'from 1,500 Kč',
    },
    defaultSize: {
      ru: '6 см',
      cs: '6 cm',
      en: '6 cm',
    },
    tag: {
      ru: 'Ищу моделей',
      cs: 'Hledám modely',
      en: 'Models wanted',
    },
    title: {
      ru: 'Готический сюрреализм: Око и Гриб',
      cs: 'Gotický surrealismus: Oko a Houba',
      en: 'Gothic Surrealism: Botanical Eye & Mushroom',
    },
    subtitle: {
      ru: 'Свободные авторские эскизы · Графика',
      cs: 'Volné autorské návrhy · Grafika',
      en: 'Original available flash · Blackwork',
    },
    description: {
      ru: 'Два авторских эскиза, которые ждут своего воплощения на коже. Плотный чёрный контур, штриховка и паутина — итоговая стоимость от 1 500 Kč в зависимости от выбранного размера.',
      cs: 'Dva autorské návrhy čekající na realizaci. Precizní černá linka, stínování a pavučina — cena od 1 500 Kč podle zvolené velikosti.',
      en: 'Two original flash illustrations ready to be tattooed. Crisp black linework, hatching, and cobwebs — priced from 1,500 Kč depending on final size.',
    },
    details: {
      ru: [
        'Авторские эскизы мастера (по 1 реализации)',
        'Стоимость от 1 500 Kč в зависимости от размера',
        'Идеально для предплечья, плеча или голени',
      ],
      cs: [
        'Autorské návrhy tatérky (pouze 1×)',
        'Cena od 1 500 Kč podle velikosti',
        'Ideální na předloktí, rameno nebo lýtko',
      ],
      en: [
        'Original artist flash (1 piece per design)',
        'From 1,500 Kč depending on size',
        'Best suited for forearm, upper arm, or calf',
      ],
    },
  },
  {
    id: 'mini-dragons',
    category: 'mini',
    image: `${BASE}images/flash-dragons.jpg`,
    priceBadge: {
      ru: '1 200 Kč',
      cs: '1 200 Kč',
      en: '1,200 Kč',
    },
    defaultSize: {
      ru: '4 см',
      cs: '4 cm',
      en: '4 cm',
    },
    tag: {
      ru: 'Цветная модель',
      cs: 'Barevný model',
      en: 'Color Model Slot',
    },
    title: {
      ru: 'Мини-тату «Дракончик» в цвете',
      cs: 'Mini-tetování „Dráček“ v barvě',
      en: 'Color Mini-Dragon Flash',
    },
    subtitle: {
      ru: 'Синий, фиолетовый, алый — цвет на ваш вкус',
      cs: 'Modrá, fialová, karmínová — barva podle vás',
      en: 'Sapphire, violet, crimson — any color',
    },
    description: {
      ru: 'Специальное модельное предложение на цветную мини-татуировку с дракончиком. Оттенок выбираете сами (любой цвет, кроме чисто чёрного) — фиксированная цена 1 200 Kč.',
      cs: 'Speciální nabídka pro modely na barevné mini-tetování dráčka. Odstín si vyberete sami (jakákoli barva kromě čistě černé) — fixní cena 1 200 Kč.',
      en: 'Special model call for a color mini-dragon tattoo. Choose any color palette you want (except solid black) at a fixed 1,200 Kč model rate.',
    },
    details: {
      ru: [
        'Фиксированная стоимость для модели — 1 200 Kč',
        'Цвет на ваш вкус (кроме чёрного)',
        'Варианты с надписью или без неё',
      ],
      cs: [
        'Fixní cena pro model — 1 200 Kč',
        'Barva dle vašeho přání (kromě černé)',
        'Varianta s nápisem i bez něj',
      ],
      en: [
        'Fixed model rate — 1,200 Kč',
        'Your choice of color (except solid black)',
        'Available with or without small script',
      ],
    },
  },
  {
    id: 'sports-emblems',
    category: 'emblems',
    image: `${BASE}images/flash-sports.jpg`,
    priceBadge: {
      ru: 'Договорная',
      cs: 'Dohodou',
      en: 'By quote',
    },
    defaultSize: {
      ru: '6+ см',
      cs: '6+ cm',
      en: '6+ cm',
    },
    tag: {
      ru: 'Ищу моделей',
      cs: 'Hledám modely',
      en: 'Models wanted',
    },
    title: {
      ru: 'Эмблемы спортивных клубов',
      cs: 'Znaky a erby sportovních klubů',
      en: 'Sports Club Crests & Emblems',
    },
    subtitle: {
      ru: 'Bílí Tygři Liberec, FC Slovan Liberec, Basket Liberec, FCB, Real Madrid',
      cs: 'Bílí Tygři Liberec, FC Slovan Liberec, Basket Liberec, FCB, Real Madrid',
      en: 'Bílí Tygři Liberec, FC Slovan Liberec, Basket Liberec, FCB, Real Madrid',
    },
    description: {
      ru: 'Набор моделей на татуировки с эмблемами хоккейных, футбольных и баскетбольных клубов. Точная геометрия, плотный цвет или монохром — стоимость рассчитывается индивидуально.',
      cs: 'Hledám modely na tetování znaků hokejových, fotbalových a basketbalových klubů. Přesná geometrie, plná barva nebo monochrom — cena po domluvě.',
      en: 'Model spots for hockey, football, and basketball club crests. Clean geometry in full color or monochrome — quoted individually by size and detail.',
    },
    details: {
      ru: [
        'Локальные клубы Либереца и мировые гранды',
        'Симметрия мелких букв и контуров герба',
        'Стоимость договорная — зависит от размера и цвета',
      ],
      cs: [
        'Liberecké kluby i světové týmy',
        'Přesnost drobných písmen a linií erbu',
        'Cena dohodou dle velikosti a barevnosti',
      ],
      en: [
        'Liberec local clubs & international teams',
        'Crisp lettering and crest symmetry',
        'Quoted individually based on size & color',
      ],
    },
  },
  {
    id: 'random-tattoo',
    category: 'promo',
    image: `${BASE}images/promo-random-800.jpg?v=4`,
    priceBadge: {
      ru: '800 Kč',
      cs: '800 Kč',
      en: '800 Kč',
    },
    defaultSize: {
      ru: '2–3 см',
      cs: '2–3 cm',
      en: '2–3 cm',
    },
    tag: {
      ru: 'Рубрика · Акция',
      cs: 'Speciální rubrika',
      en: 'Special Promo',
    },
    title: {
      ru: 'Рубрика «Рандомное мини-тату»',
      cs: 'Rubrika „Náhodné mini-tetování“',
      en: 'Mystery Wheel Mini-Tattoo',
    },
    subtitle: {
      ru: 'Крути колесо фортуны — мини-татуировка всего за 800 Kč',
      cs: 'Roztočte kolo štěstí — mini-tetování jen za 800 Kč',
      en: 'Spin the wheel — mini-tattoo for just 800 Kč',
    },
    description: {
      ru: 'Интерактивная рубрика для тех, кто хочет яркий сюрприз! Мини-татуировка со стерильными расходниками и аккуратной линией по фиксированной цене 800 Kč.',
      cs: 'Zábavná rubrika pro milovníky překvapení! Mini-tetování s kompletním sterilním servisem za fixních 800 Kč.',
      en: 'A playful mystery session for spontaneous ink lovers — a crisp mini-tattoo at a fixed 800 Kč rate.',
    },
    details: {
      ru: [
        'Фиксированная стоимость — 800 Kč',
        'Формат мини-татуировки',
        'Только качественные стерильные материалы',
      ],
      cs: [
        'Fixní cena — 800 Kč',
        'Formát mini-tetování',
        'Kompletní sterilní materiály',
      ],
      en: [
        'Fixed price — 800 Kč',
        'Mini-tattoo format',
        'Full sterile single-use setup',
      ],
    },
  },
  {
    id: 'gift-certificate',
    category: 'promo',
    image: `${BASE}images/promo-certificate.jpg?v=4`,
    priceBadge: {
      ru: 'Подарок',
      cs: 'Dárkový poukaz',
      en: 'Gift Voucher',
    },
    defaultSize: {
      ru: 'Договорной номинал',
      cs: 'Hodnota dle výběru',
      en: 'Custom value',
    },
    tag: {
      ru: 'Подарочный сертификат',
      cs: 'Dárkový poukaz',
      en: 'Gift Certificate',
    },
    title: {
      ru: 'Подарочный сертификат на татуировку',
      cs: 'Dárkový poukaz na tetování',
      en: 'Tattoo Gift Certificate',
    },
    subtitle: {
      ru: 'Готический дизайнерский сертификат для ваших близких',
      cs: 'Gotický dárkový poukaz pro vaše blízké',
      en: 'Signature gothic gift voucher for someone special',
    },
    description: {
      ru: 'Эстетичный бумажный или электронный сертификат в фирменном стиле Naty Art & Tattoo на любую сумму или выбранный формат сеанса.',
      cs: 'Stylový tištěný nebo elektronický poukaz Naty Art & Tattoo na libovolnou částku či konkrétní sezení.',
      en: 'Printed or digital Naty Art & Tattoo gift voucher available for any amount or session format.',
    },
    details: {
      ru: [
        'Фирменное готическое оформление',
        'Любой номинал на ваш выбор',
        'Можно забрать в студии или оформить онлайн',
      ],
      cs: [
        'Originální gotické zpracování',
        'Libovolná částka dle přání',
        'K vyzvednutí ve studiu i elektronicky',
      ],
      en: [
        'Signature gothic print design',
        'Custom value of your choice',
        'Studio pickup or digital delivery',
      ],
    },
  },
];

export const SIZE_TIERS: SizeTier[] = [
  {
    id: 's15',
    label: { ru: '1,5 см', cs: '1,5 cm', en: '1.5 cm' },
    priceText: { ru: 'от 800 Kč', cs: 'od 800 Kč', en: 'from 800 Kč' },
    scaleFactor: 0.34,
    isExactAnchor: true,
    note: {
      ru: 'Базовый ориентир из таблицы мастера для микро-тату: запястье, щиколотка, ключица или за ухом.',
      cs: 'Základní orientace z ceníku pro mikro-tetování: zápěstí, kotník, klíční kost nebo za ucho.',
      en: 'Artist chart anchor for micro-tattoos: wrist, ankle, collarbone, or behind the ear.',
    },
  },
  {
    id: 's23',
    label: { ru: '2–3 см', cs: '2–3 cm', en: '2–3 cm' },
    priceText: { ru: '800 – 1 200 Kč', cs: '800 – 1 200 Kč', en: '800 – 1,200 Kč' },
    scaleFactor: 0.52,
    isExactAnchor: false,
    note: {
      ru: 'Промежуточный формат между 1,5 см и 4 см. Точная сумма зависит от количества мелких деталей.',
      cs: 'Meziformát mezi 1,5 cm a 4 cm. Přesná částka závisí na množství detailů.',
      en: 'Intermediate range between 1.5 cm and 4 cm. Final rate depends on fine-line density.',
    },
  },
  {
    id: 's4',
    label: { ru: '4 см', cs: '4 cm', en: '4 cm' },
    priceText: { ru: 'от 1 200 Kč', cs: 'od 1 200 Kč', en: 'from 1,200 Kč' },
    scaleFactor: 0.72,
    isExactAnchor: true,
    note: {
      ru: 'Ключевая ступень из памятки мастера — подходит для изящных бабочек, символов и мини-драконов.',
      cs: 'Klíčový stupeň z ceníku tatérky — ideální pro jemné motýlky, symboly i mini-dráčky.',
      en: 'Key artist chart anchor — ideal for delicate butterflies, symbols, and mini-dragons.',
    },
  },
  {
    id: 's5',
    label: { ru: '5 см', cs: '5 cm', en: '5 cm' },
    priceText: { ru: '1 200 – 1 500 Kč', cs: '1 200 – 1 500 Kč', en: '1,200 – 1,500 Kč' },
    scaleFactor: 0.86,
    isExactAnchor: false,
    note: {
      ru: 'Промежуточный формат между 4 см и 6 см — больше места для мягкой тени и градиента.',
      cs: 'Meziformát mezi 4 cm a 6 cm — více prostoru pro jemné stínování a přechody.',
      en: 'Intermediate range between 4 cm and 6 cm — more space for smooth shading.',
    },
  },
  {
    id: 's6',
    label: { ru: '6 см', cs: '6 cm', en: '6 cm' },
    priceText: { ru: 'от 1 500 Kč', cs: 'od 1 500 Kč', en: 'from 1,500 Kč' },
    scaleFactor: 1.0,
    isExactAnchor: true,
    note: {
      ru: 'Верхний ориентир из таблицы размеров — оптимально для детализированных авторских эскизов.',
      cs: 'Horní hranice z tabulky velikostí — optimální pro detailní autorské návrhy.',
      en: 'Upper chart anchor — optimal for detailed original flash compositions.',
    },
  },
  {
    id: 'scustom',
    label: { ru: '7+ см', cs: '7+ cm', en: '7+ cm' },
    priceText: { ru: 'Договорная', cs: 'Dohodou', en: 'Custom quote' },
    scaleFactor: 1.15,
    isExactAnchor: false,
    note: {
      ru: 'Крупные композиции, олдскул и сложные гербы оцениваются индивидуально после обсуждения эскиза и зоны.',
      cs: 'Větší kompozice, old school a složitější erby se oceňují individuálně po domluvě motivu a místa.',
      en: 'Larger compositions, old school pieces, and crests are quoted individually after discussing placement.',
    },
  },
];

export const COPY = {
  ru: {
    nav: {
      works: 'Эскизы и акции',
      gallery: 'Работы',
      brows: 'Брови PMU',
      pricing: 'Цены',
      artist: 'О мастере',
      book: 'Записаться',
    },
    hero: {
      eyebrow: 'Либерец · Натали Омелаева',
      titleStart: 'Искусство на коже',
      titleAccent: 'в тёмной эстетике',
      subtitle:
        'Графика, олдскул, минимализм и перманентный макияж бровей в Либерце. Создаю индивидуальные эскизы и воплощаю авторские работы с вниманием к безопасности и комфорту.',
      ctaPrimary: 'Записаться на сеанс',
      ctaSecondary: 'Смотреть работы',
      metaLocation: 'Либерец, Чехия',
      metaPrice: 'от 800 Kč',
      metaModels: 'Тату и перманент бровей',
      badgeTop: 'Модель: Дракончик · 1 200 Kč',
      badgeBottom: 'Эскизы: Сюрреализм · от 1 500 Kč',
    },
    artist: {
      eyebrow: 'О мастере и кабинете',
      title: 'Привет! Я Натали — тату-мастер из Либерца',
      quote: '«Для меня татуировка — это не просто рисунок на теле, а часть вашей истории. Давайте создадим что-то уникальное вместе!»',
      paragraphs: [
        'Рисование и творчество всегда были частью моей жизни. Татуировка стала возможностью воплощать искусство на коже.',
        'Работаю в разных стилях, но особенно люблю графику, олдскул и минимализм. Также профессионально занимаюсь перманентным макияжем бровей.',
        'Создаю индивидуальные эскизы, учитывая ваши пожелания, и уделяю особое внимание качеству, безопасности и комфорту на каждом этапе.',
      ],
      stylesLabel: 'Ключевые направления',
      styles: ['Графика', 'Олдскул', 'Минимализм', 'Цветные мини-тату', 'Перманент бровей'],
      kabinetTitle: 'Мой кабинет в Либерце',
      kabinetSubtitle: 'Приватное, чистое и уютное пространство, где всё подготовлено для спокойного и безопасного сеанса.',
      studioFacts: [
        { label: 'Город', value: 'Либерец, Чехия' },
        { label: 'Стерильность', value: 'Одноразовые стерильные модули и сертифицированные пигменты' },
        { label: 'Подготовка', value: 'Индивидуальный эскиз и примерка размера перед началом' },
        { label: 'Услуги', value: 'Татуировки (графика, олдскул, минимализм) и перманент бровей' },
      ],
    },
    finishedGallery: {
      eyebrow: 'Готовые работы на коже',
      title: 'Галерея татуировок',
      subtitle:
        'Реальные реализованные татуировки: от готической графики до тонких ботанических линий и минимализма. Нажмите на любую работу, чтобы рассмотреть её целиком.',
      filters: {
        all: 'Все работы (12)',
        graphic: 'Графика и готика',
        floral: 'Флористика',
        minimal: 'Минимализм и надписи',
      },
      wantSimilar: 'Хочу похожий стиль',
      zoom: 'Увеличить',
    },
    brows: {
      eyebrow: 'Перманентный макияж',
      title: 'Перманентный макияж бровей',
      lead: 'Естественная красота каждый день без долгого утреннего макияжа.',
      description:
        'Выполняю перманентный макияж бровей с мягким пудровым эффектом: форма отрисовывается индивидуально с учётом черт лица до начала процедуры, а оттенок подбирается под ваш цветотип.',
      stepsTitle: 'Этапы и преимущества процедуры',
      steps: [
        'До — оценка исходной формы, симметрии и пожеланий',
        'Постановка эскиза — точное согласование формы до пигментации',
        'После — естественный результат, аккуратная форма и долгий эффект',
      ],
      galleryTitle: 'До · Постановка эскиза · После',
      cta: 'Записаться на брови',
      zoom: 'Рассмотреть постер',
    },
    portfolio: {
      eyebrow: 'Свободные эскизы, акции и сертификаты',
      title: 'Предложения для моделей и подарки',
      subtitle:
        'Актуальные предложения студии: свободные эскизы, рубрика «Рандомное мини-тату за 800 Kč» и подарочные сертификаты.',
      filters: {
        all: 'Все предложения',
        surreal: 'Готика и сюрреализм',
        mini: 'Мини-тату и цвет',
        emblems: 'Спорт-эмблемы',
        promo: 'Акции и сертификаты',
      },
      wantSketch: 'Выбрать предложение',
      zoom: 'Рассмотреть',
    },
    calculator: {
      eyebrow: 'Ориентир по таблице размеров мастера',
      title: 'Размер и цена татуировки',
      subtitle:
        'В таблице мастера зафиксированы базовые пороги: 1,5 см (от 800 Kč), 4 см (от 1 200 Kč) и 6 см (от 1 500 Kč). Выберите формат, чтобы увидеть масштаб на предплечье.',
      modeLabel: 'Формат работы',
      modeChart: 'По шкале размеров (1,5–6 см)',
      modeDragon: 'Модель: Мини-дракон (фикс 1 200 Kč)',
      modeCustom: 'Спортивный герб / Крупный эскиз',
      sizeLabel: 'Размер работы',
      dragonColorLabel: 'Оттенок дракончика (кроме чёрного)',
      resultLabel: 'Стоимость',
      dragonPrice: '1 200 Kč (фикс)',
      dragonNote:
        'Условие модельного предложения: любой цвет на ваш вкус (кроме чисто чёрного), фиксированная стоимость — 1 200 Kč.',
      customPrice: 'Договорная',
      customNote:
        'Для эмблем спортивных клубов и крупных индивидуальных проектов стоимость рассчитывается в личной переписке по эскизу.',
      anchorBadge: 'Точная цена из памятки',
      posterToggleShow: 'Открыть оригинальную памятку мастера',
      posterToggleHide: 'Вернуть интерактивный масштаб',
      ctaSize: 'Перенести в заявку',
      dragonColors: [
        { id: 'crimson', label: 'Алый', hex: '#C81E28' },
        { id: 'violet', label: 'Фиолетовый', hex: '#8B3DFF' },
        { id: 'sapphire', label: 'Сапфировый', hex: '#2B6CE6' },
      ],
    },
    process: {
      eyebrow: 'Как проходит работа',
      title: 'От сообщения до готового результата',
      steps: [
        {
          num: '01',
          title: 'Заявка в Direct',
          text: 'Выбираете эскиз, готовую работу или перманент бровей и отправляете пожелания в Direct.',
        },
        {
          num: '02',
          title: 'Согласование деталей',
          text: 'Уточняем оттенки, размер, стоимость в Kč и подбираем удобное время в Либерце.',
        },
        {
          num: '03',
          title: 'Примерка и процедура',
          text: 'Отрисовываем форму бровей или примеряем трансфер татуировки на коже до начала работы.',
        },
        {
          num: '04',
          title: 'Уход и заживление',
          text: 'Получаете подробные рекомендации по заживлению и поддержку мастера на каждом этапе.',
        },
      ],
      faqTitle: 'Частые вопросы',
      faqs: [
        {
          q: 'Как записаться моделью на эскиз или «Рандомное тату»?',
          a: 'Выберите нужную карточку в разделе предложений («Дракончик» за 1 200 Kč, «Рандомное тату» за 800 Kč, «Око / Гриб» от 1 500 Kč) и нажмите «Выбрать предложение» — заявка подставится в форму для Direct.',
        },
        {
          q: 'Можно ли записаться к вам на перманентный макияж бровей?',
          a: 'Да! В форме записи выберите пункт «Перманент бровей», укажите желаемые дни — и сразу перейдите в Instagram Direct для подбора времени.',
        },
        {
          q: 'Сколько стоит небольшая татуировка по своему эскизу?',
          a: 'По памятке мастера: 1,5 см — от 800 Kč, 4 см — от 1 200 Kč, 6 см — от 1 500 Kč. Промежуточные и крупные размеры уточняются по сложности.',
        },
        {
          q: 'Где находится ваш кабинет?',
          a: 'Я принимаю в уютном приватном кабинете в Либерце (Чехия). Точный адрес отправляю в личных сообщениях после подтверждения записи.',
        },
      ],
    },
    booking: {
      eyebrow: 'Быстрая запись через Instagram Direct',
      title: 'Собрать заявку для Натали',
      subtitle:
        'Выберите услугу и укажите детали — сайт сформирует готовое сообщение, скопирует его и откроет Instagram Direct мастера.',
      typeLabel: 'Что вас интересует',
      typeModel: 'Модель / Акция',
      typeCustom: 'Тату по своей идее',
      typeBrows: 'Перманент бровей',
      typeEmblem: 'Эмблема клуба',
      sketchLabel: 'Эскиз, стиль или пожелание',
      sketchPlaceholder: 'Например: флористика на рёбрах или пудровые брови',
      sizeLabel: 'Размер (для тату)',
      sizeOptions: ['1,5 см', '2–3 см', '4 см', '5 см', '6 см', '7+ см'],
      zoneLabel: 'Зона / примечание',
      zonePlaceholder: 'Предплечье, рёбра, запястье или форма бровей…',
      commentLabel: 'Удобные дни и оттенки',
      commentPlaceholder: 'Например: выходные, алый или графитовый…',
      previewTitle: 'Готовый текст для вставки в Direct',
      submitBtn: 'Скопировать и открыть Instagram',
      copyBtn: 'Скопировать текст',
      copiedToast: 'Текст заявки скопирован! Вставьте его в личные сообщения @naty_art_and_tattoo.',
      directLinkHint: 'Или напишите напрямую в свободной форме:',
    },
    footer: {
      city: 'Либерец · Чехия',
      rights: 'Тату-мастерская и перманентный макияж бровей',
    },
  },
  cs: {
    nav: {
      works: 'Návrhy a akce',
      gallery: 'Hotové práce',
      brows: 'Obočí PMU',
      pricing: 'Ceny',
      artist: 'O mně',
      book: 'Objednat se',
    },
    hero: {
      eyebrow: 'Liberec · Nataliia Omelaieva',
      titleStart: 'Umění na kůži',
      titleAccent: 'v temné estetice',
      subtitle:
        'Grafika, old school, minimalismus a permanentní make-up obočí v Liberci. Tvořím individuální návrhy s důrazem na kvalitu, bezpečnost a pohodlí.',
      ctaPrimary: 'Objednat se na sezení',
      ctaSecondary: 'Prohlédnout práce',
      metaLocation: 'Liberec, Česko',
      metaPrice: 'od 800 Kč',
      metaModels: 'Tetování a PMU obočí',
      badgeTop: 'Model: Dráček · 1 200 Kč',
      badgeBottom: 'Flash: Surrealismus · od 1 500 Kč',
    },
    artist: {
      eyebrow: 'O tatérce a studiu',
      title: 'Ahoj! Jsem Natali — tatérka z Liberce',
      quote: '„Tetování pro mě není jen obrázek na těle, ale součást vašeho příběhu. Pojďme společně vytvořit něco jedinečného!“',
      paragraphs: [
        'Kreslení a tvoření byly vždy součástí mého života. Tetování se stalo cestou, jak přenést umění přímo na kůži.',
        'Pracuji v různých stylech, ale nejraději mám grafiku, old school a minimalismus. Věnuji se také permanentnímu make-upu obočí.',
        'Navrhuji motivy na míru podle vašich představ a kladu velký důraz na kvalitu, hygienu, bezpečnost a vaše pohodlí.',
      ],
      stylesLabel: 'Hlavní zaměření',
      styles: ['Grafika', 'Old School', 'Minimalismus', 'Barevné mini-tetování', 'PMU obočí'],
      kabinetTitle: 'Můj salon v Liberci',
      kabinetSubtitle: 'Čisté, klidné a soukromé studio, kde je vše připraveno pro bezpečné a příjemné sezení.',
      studioFacts: [
        { label: 'Město', value: 'Liberec, Česká republika' },
        { label: 'Sterilita', value: 'Jednorázové sterilní moduly a certifikované pigmenty' },
        { label: 'Příprava', value: 'Individuální návrh a zkouška velikosti předem' },
        { label: 'Služby', value: 'Tetování (grafika, old school, minimalismus) a PMU obočí' },
      ],
    },
    finishedGallery: {
      eyebrow: 'Hotové práce na kůži',
      title: 'Galerie tetování',
      subtitle:
        'Skutečné realizované práce od gotické grafiky po jemnou botaniku a minimalismus. Kliknutím zvětšíte detail nebo poptáte podobný styl.',
      filters: {
        all: 'Všechny práce (12)',
        graphic: 'Grafika & Gotika',
        floral: 'Květiny & Botanika',
        minimal: 'Minimalismus & Nápisy',
      },
      wantSimilar: 'Chci podobný styl',
      zoom: 'Detail',
    },
    brows: {
      eyebrow: 'Permanentní make-up',
      title: 'Permanentní make-up obočí',
      lead: 'Přirozená krása každý den bez zdlouhavého ranního líčení.',
      description:
        'Provádím pudrové stínování obočí s jemným přechodem: tvar navrhuji a zakresluji individuálně před samotným zákrokem a odstín ladím podle vašeho barevného typu.',
      stepsTitle: 'Průběh a výhody procedury',
      steps: [
        'Před — zhodnocení přirozeného tvaru, symetrie a přání',
        'Návrh tvaru — přesné odsouhlasení linie před pigmentací',
        'Po — přirozený pudrový výsledek a dlouhotrvající efekt',
      ],
      galleryTitle: 'Před · Návrh tvaru · Po',
      cta: 'Objednat se na obočí',
      zoom: 'Zobrazit plakát',
    },
    portfolio: {
      eyebrow: 'Volné návrhy, akce a poukazy',
      title: 'Nabídky pro modely a dárky',
      subtitle:
        'Aktuální nabídky studia: volné flash návrhy, rubrika „Náhodné mini-tetování za 800 Kč“ a dárkové poukazy.',
      filters: {
        all: 'Všechny nabídky',
        surreal: 'Gotika & Surrealismus',
        mini: 'Mini-tetování & Barva',
        emblems: 'Sportovní znaky',
        promo: 'Akce & Poukazy',
      },
      wantSketch: 'Vybrat nabídku',
      zoom: 'Detail',
    },
    calculator: {
      eyebrow: 'Orientační ceník dle tabulky tatérky',
      title: 'Velikost a cena tetování',
      subtitle:
        'Tabulka tatérky uvádí základní body: 1,5 cm (od 800 Kč), 4 cm (od 1 200 Kč) a 6 cm (od 1 500 Kč). Zvolte variantu pro náhled poměru na předloktí.',
      modeLabel: 'Typ provedení',
      modeChart: 'Dle stupnice velikostí (1,5–6 cm)',
      modeDragon: 'Model: Mini-dráček (fix 1 200 Kč)',
      modeCustom: 'Klubový erb / Větší návrh',
      sizeLabel: 'Velikost motivu',
      dragonColorLabel: 'Odstín dráčka (kromě černé)',
      resultLabel: 'Cena',
      dragonPrice: '1 200 Kč (fixní)',
      dragonNote:
        'Podmínka nabídky pro modely: libovolná barva dle vašeho výběru (kromě čistě černé), fixní cena 1 200 Kč.',
      customPrice: 'Dohodou',
      customNote:
        'U sportovních znaků a větších individuálních motivů se cena určuje po domluvě v Directu.',
      anchorBadge: 'Přesná hodnota z ceníku',
      posterToggleShow: 'Zobrazit původní ceník tatérky',
      posterToggleHide: 'Zpět na interaktivní měřítko',
      ctaSize: 'Přenést do poptávky',
      dragonColors: [
        { id: 'crimson', label: 'Karmínová', hex: '#C81E28' },
        { id: 'violet', label: 'Fialová', hex: '#8B3DFF' },
        { id: 'sapphire', label: 'Safírová', hex: '#2B6CE6' },
      ],
    },
    process: {
      eyebrow: 'Jak to probíhá',
      title: 'Od zprávy k hotovému výsledku',
      steps: [
        {
          num: '01',
          title: 'Zpráva do Directu',
          text: 'Vyberete návrh, hotový styl nebo PMU obočí a pošlete poptávku do Directu.',
        },
        {
          num: '02',
          title: 'Domluva detailů',
          text: 'Doladíme odstíny, velikost, cenu v Kč a vybereme termín v Liberci.',
        },
        {
          num: '03',
          title: 'Zkouška a procedura',
          text: 'Před zahájením zakreslíme tvar obočí nebo přiložíme obtisk tetování v ideálním měřítku.',
        },
        {
          num: '04',
          title: 'Péče a hojení',
          text: 'Dostanete jasný návod k následné péči a podporu během celého hojení.',
        },
      ],
      faqTitle: 'Časté dotazy',
      faqs: [
        {
          q: 'Jak se přihlásit jako model na volný flash?',
          a: 'Vyberte kartu v sekci nabídek (Dráček za 1 200 Kč, Náhodné tetování za 800 Kč, Oko / Houba od 1 500 Kč) a klikněte na „Vybrat nabídku“ — text se automaticky předvyplní.',
        },
        {
          q: 'Mohu se objednat i na permanentní make-up obočí?',
          a: 'Ano! Ve formuláři zvolte „PMU obočí“, připište preferované termíny a pokračujte do Instagram Directu.',
        },
        {
          q: 'Kolik stojí vlastní malý motiv mimo flash?',
          a: 'Orientačně dle tabulky: 1,5 cm od 800 Kč, 4 cm od 1 200 Kč, 6 cm od 1 500 Kč. Finální cena závisí na složitosti.',
        },
        {
          q: 'Kde v Liberci tetujete?',
          a: 'Pracuji v útulném soukromém studiu v Liberci. Přesnou adresu zasílám do zpráv po potvrzení termínu.',
        },
      ],
    },
    booking: {
      eyebrow: 'Rychlá poptávka přes Instagram Direct',
      title: 'Připravit zprávu pro Natali',
      subtitle:
        'Vyplňte základní údaje — formulář sestaví přehlednou zprávu, zkopíruje ji a otevře Instagram Direct tatérky.',
      typeLabel: 'O jakou službu máte zájem',
      typeModel: 'Model / Akce',
      typeCustom: 'Tetování na míru',
      typeBrows: 'PMU obočí',
      typeEmblem: 'Znak klubu',
      sketchLabel: 'Motiv, styl nebo přání',
      sketchPlaceholder: 'Např. květinový motiv na žebra nebo pudrové obočí',
      sizeLabel: 'Velikost (pro tetování)',
      sizeOptions: ['1,5 cm', '2–3 cm', '4 cm', '5 cm', '6 cm', '7+ cm'],
      zoneLabel: 'Místo / poznámka',
      zonePlaceholder: 'Předloktí, žebra, zápěstí nebo tvar obočí…',
      commentLabel: 'Preferovaný termín a odstín',
      commentPlaceholder: 'Např. víkend, karmínová nebo přírodní hnědá…',
      previewTitle: 'Připravený text do Directu',
      submitBtn: 'Zkopírovat a otevřít Instagram',
      copyBtn: 'Zkopírovat text',
      copiedToast: 'Text poptávky je zkopírovaný! Vložte jej do zpráv @naty_art_and_tattoo.',
      directLinkHint: 'Nebo napište rovnou bez formuláře:',
    },
    footer: {
      city: 'Liberec · Česká republika',
      rights: 'Tetovací studio a permanentní make-up obočí',
    },
  },
  en: {
    nav: {
      works: 'Flash & Promos',
      gallery: 'Gallery',
      brows: 'PMU Brows',
      pricing: 'Pricing',
      artist: 'About Me',
      book: 'Book Session',
    },
    hero: {
      eyebrow: 'Liberec · Nataliia Omelaieva',
      titleStart: 'Skin Artistry',
      titleAccent: 'in Dark Aesthetic',
      subtitle:
        'Fine-line graphics, old school, minimalism, and permanent eyebrow makeup in Liberec. Custom designs crafted with full focus on quality, safety, and comfort.',
      ctaPrimary: 'Book a Session',
      ctaSecondary: 'Explore Works',
      metaLocation: 'Liberec, Czechia',
      metaPrice: 'from 800 Kč',
      metaModels: 'Tattoos & PMU Brows',
      badgeTop: 'Model: Mini-Dragon · 1,200 Kč',
      badgeBottom: 'Flash: Surrealism · from 1,500 Kč',
    },
    artist: {
      eyebrow: 'About the Artist & Studio',
      title: 'Hi! I’m Natali — Tattoo Artist in Liberec',
      quote: '“For me, a tattoo is not just a drawing on the skin — it is part of your story. Let’s create something unique together!”',
      paragraphs: [
        'Drawing and art have always been part of my life. Tattooing became my way to bring art to life on skin.',
        'I work across multiple styles, with a special love for graphic blackwork, old school, and minimalism. I also specialize in permanent eyebrow makeup.',
        'Every custom design is tailored to your wishes with meticulous attention to hygiene, safety, and comfort.',
      ],
      stylesLabel: 'Core Specialties',
      styles: ['Graphic Blackwork', 'Old School', 'Minimalism', 'Color Mini-Tattoos', 'PMU Brows'],
      kabinetTitle: 'My Studio Room in Liberec',
      kabinetSubtitle: 'A clean, private, and calm studio space prepared for safe and comfortable sessions.',
      studioFacts: [
        { label: 'City', value: 'Liberec, Czech Republic' },
        { label: 'Hygiene', value: 'Single-use sterile needle cartridges & certified pigments' },
        { label: 'Preparation', value: 'Custom design & multi-size stencil fitting before starting' },
        { label: 'Services', value: 'Tattoos (graphic, old school, minimalism) & PMU brows' },
      ],
    },
    finishedGallery: {
      eyebrow: 'Finished Works on Skin',
      title: 'Tattoo Portfolio Gallery',
      subtitle:
        'Real completed tattoos from gothic blackwork to fine botanical lines and minimalism. Click any piece to inspect up close or request a similar style.',
      filters: {
        all: 'All works (12)',
        graphic: 'Graphic & Gothic',
        floral: 'Floral & Botanical',
        minimal: 'Minimalism & Script',
      },
      wantSimilar: 'Request Similar Style',
      zoom: 'Inspect',
    },
    brows: {
      eyebrow: 'Permanent Makeup',
      title: 'Permanent Eyebrow Makeup',
      lead: 'Effortless natural beauty every day without daily brow makeup.',
      description:
        'I perform soft powder / ombré permanent brow makeup: brow geometry is carefully mapped to your facial features before pigment application, and shades are matched to your natural undertone.',
      stepsTitle: 'Procedure Highlights',
      steps: [
        'Before — assessing natural symmetry, hair growth, and desired shape',
        'Shape mapping — exact outline approved together prior to shading',
        'After — natural powdery finish and long-lasting definition',
      ],
      galleryTitle: 'Before · Shape Mapping · After',
      cta: 'Book Brow Appointment',
      zoom: 'Inspect Poster',
    },
    portfolio: {
      eyebrow: 'Available Flash, Promos & Vouchers',
      title: 'Model Calls & Offers',
      subtitle:
        'Current studio offers: original flash designs, Mystery Mini-Tattoo (800 Kč), and gothic gift certificates.',
      filters: {
        all: 'All offers',
        surreal: 'Dark & Surreal',
        mini: 'Mini & Color',
        emblems: 'Club Emblems',
        promo: 'Promos & Gifts',
      },
      wantSketch: 'Select Offer',
      zoom: 'Inspect',
    },
    calculator: {
      eyebrow: 'Artist Size Reference Chart',
      title: 'Tattoo Size & Rate Guide',
      subtitle:
        'The artist chart sets three core anchors: 1.5 cm (from 800 Kč), 4 cm (from 1,200 Kč), and 6 cm (from 1,500 Kč). Select an option to preview scale.',
      modeLabel: 'Commission Type',
      modeChart: 'Size Chart Scale (1.5–6 cm)',
      modeDragon: 'Model: Mini-Dragon (fixed 1,200 Kč)',
      modeCustom: 'Sports Crest / Larger Custom',
      sizeLabel: 'Tattoo Size',
      dragonColorLabel: 'Dragon Hue (any except black)',
      resultLabel: 'Rate',
      dragonPrice: '1,200 Kč (fixed)',
      dragonNote:
        'Model offer terms: any color shade you prefer (except solid black) at a fixed 1,200 Kč rate.',
      customPrice: 'Custom quote',
      customNote:
        'Sports club crests and larger custom concepts are priced individually in Instagram DM.',
      anchorBadge: 'Chart anchor rate',
      posterToggleShow: 'View original artist chart',
      posterToggleHide: 'Back to interactive scale',
      ctaSize: 'Carry to Booking',
      dragonColors: [
        { id: 'crimson', label: 'Crimson', hex: '#C81E28' },
        { id: 'violet', label: 'Violet', hex: '#8B3DFF' },
        { id: 'sapphire', label: 'Sapphire', hex: '#2B6CE6' },
      ],
    },
    process: {
      eyebrow: 'Session Workflow',
      title: 'From DM to Finished Result',
      steps: [
        {
          num: '01',
          title: 'Send Brief',
          text: 'Choose a flash piece, finished tattoo style, or PMU brows and message via Instagram DM.',
        },
        {
          num: '02',
          title: 'Confirm Details',
          text: 'We align on shades, size, exact CZK pricing, and pick your date in Liberec.',
        },
        {
          num: '03',
          title: 'Mapping & Session',
          text: 'We map brow geometry or test tattoo stencil placement on your skin before starting.',
        },
        {
          num: '04',
          title: 'Healing Care',
          text: 'You receive clear aftercare guidance and direct support throughout recovery.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'How do I apply for a model flash slot?',
          a: 'Choose a card in the offers section (1,200 Kč Mini-Dragon, 800 Kč Mystery Mini, or Surrealism from 1,500 Kč) and click "Select Offer" to pre-fill your DM brief.',
        },
        {
          q: 'Can I book permanent eyebrow makeup as well?',
          a: 'Yes! Select "PMU Brows" in the booking section, add your preferred dates, and send the brief directly in Instagram DM.',
        },
        {
          q: 'How much does a small custom tattoo cost?',
          a: 'According to the artist chart: 1.5 cm from 800 Kč, 4 cm from 1,200 Kč, 6 cm from 1,500 Kč. Larger or detailed pieces are quoted individually.',
        },
        {
          q: 'Where in Liberec is your studio located?',
          a: 'I work in a private, comfortable studio room in Liberec, Czechia. Exact directions are sent once your appointment is confirmed.',
        },
      ],
    },
    booking: {
      eyebrow: 'Quick Instagram Direct Brief',
      title: 'Prepare Your Message for Natali',
      subtitle:
        'Select your service and fill in the essentials — your structured brief is copied and Instagram opens ready to paste.',
      typeLabel: 'Service',
      typeModel: 'Model / Promo',
      typeCustom: 'Custom Tattoo',
      typeBrows: 'PMU Brows',
      typeEmblem: 'Club Emblem',
      sketchLabel: 'Design, Style or Request',
      sketchPlaceholder: 'E.g. Floral rib tattoo or powder brows',
      sizeLabel: 'Size (for tattoos)',
      sizeOptions: ['1.5 cm', '2–3 cm', '4 cm', '5 cm', '6 cm', '7+ cm'],
      zoneLabel: 'Placement / Note',
      zonePlaceholder: 'Forearm, ribs, wrist or brow shape…',
      commentLabel: 'Preferred Dates & Shades',
      commentPlaceholder: 'E.g. weekends, crimson or soft brown…',
      previewTitle: 'Ready-to-paste DM Message',
      submitBtn: 'Copy Brief & Open Instagram',
      copyBtn: 'Copy Text',
      copiedToast: 'Inquiry copied! Paste it into @naty_art_and_tattoo Direct.',
      directLinkHint: 'Or send a free-form message directly:',
    },
    footer: {
      city: 'Liberec · Czech Republic',
      rights: 'Tattoo Atelier & Permanent Eyebrow Makeup',
    },
  },
} as const;
