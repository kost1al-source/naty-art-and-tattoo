export type Locale = 'ru' | 'cs' | 'en';

export type PortfolioCategory = 'all' | 'surreal' | 'mini' | 'emblems';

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
      ru: 'Свободные авторские эскизы · Blackwork',
      cs: 'Volné autorské návrhy · Blackwork',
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
      ru: 'Крупные композиции и сложные гербы оцениваются индивидуально после обсуждения эскиза и зоны.',
      cs: 'Větší kompozice a složitější erby se oceňují individuálně po domluvě motivu a místa.',
      en: 'Larger compositions and detailed crests are quoted individually after discussing placement.',
    },
  },
];

export const COPY = {
  ru: {
    nav: {
      works: 'Эскизы',
      pricing: 'Размеры и цены',
      artist: 'О мастере',
      process: 'Сеанс',
      book: 'Записаться',
    },
    hero: {
      eyebrow: 'Либерец · Наталия Омелаева',
      titleStart: 'Искусство на коже',
      titleAccent: 'в тёмной эстетике',
      subtitle:
        'Авторские готические эскизы, цветные мини-тату и эмблемы клубов в Либереце. Открыта запись на индивидуальные работы и модельные места по особой цене.',
      ctaPrimary: 'Записаться на сеанс',
      ctaSecondary: 'Смотреть эскизы',
      metaLocation: 'Либерец, Чехия',
      metaPrice: 'от 800 Kč',
      metaModels: 'Набор моделей открыт',
      badgeTop: 'Модель: Дракончик · 1 200 Kč',
      badgeBottom: 'Эскизы: Сюрреализм · от 1 500 Kč',
    },
    portfolio: {
      eyebrow: 'Свободные эскизы и направления',
      title: 'Предложения для моделей и портфолио',
      subtitle:
        'Каждая афиша — реальное предложение мастера. Откройте эскиз, чтобы рассмотреть детали, или сразу перенесите его в заявку.',
      filters: {
        all: 'Все направления',
        surreal: 'Готика и сюрреализм',
        mini: 'Мини-тату и цвет',
        emblems: 'Спорт-эмблемы',
      },
      wantSketch: 'Выбрать эскиз',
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
    artist: {
      eyebrow: 'Мастерская Naty Art & Tattoo',
      title: 'Наталия Омелаева',
      lead: 'Тату-мастер в Либереце. Работает на стыке готического блэкворка, тонких миниатюр и аккуратных цветных акцентов.',
      body: 'Каждый эскиз адаптируется под место нанесения и пропорции тела. Если вы приходите моделью на авторскую задумку — получаете особую цену при том же уровне стерильности, пигментов и внимания к линиям.',
      studioCardTitle: 'Условия работы в студии',
      studioFacts: [
        { label: 'Город', value: 'Либерец, Чехия' },
        { label: 'Расходные материалы', value: 'Одноразовые стерильные модули и сертифицированные пигменты' },
        { label: 'Подготовка', value: 'Примерка трансфера в нескольких размерах перед стартом' },
        { label: 'Связь и запись', value: 'Личные сообщения в Instagram @naty_art_and_tattoo' },
      ],
      pillars: [
        {
          title: 'Авторские модельные эскизы',
          text: 'Регулярный набор моделей на готовые готические задумки (от 1 500 Kč) и цветных мини-драконов (1 200 Kč).',
        },
        {
          title: 'Цвет или чёрно-серый контур',
          text: 'Насыщенные цветные градиенты для мини-тату и эмблем или строгая монохромная штриховка.',
        },
        {
          title: 'Точная геометрия эмблем',
          text: 'Гербы хоккейных, футбольных и баскетбольных клубов Либереца и мировых команд с ровной симметрией.',
        },
        {
          title: 'Понятная система цен в Kč',
          text: 'Чёткие ориентиры от 800 Kč за миниатюру; нестандартные проекты оцениваются заранее до начала сеанса.',
        },
      ],
    },
    process: {
      eyebrow: 'Как проходит работа',
      title: 'От сообщения до готовой татуировки',
      steps: [
        {
          num: '01',
          title: 'Заявка в Direct',
          text: 'Выбираете свободный эскиз на сайте или присылаете свою идею, указываете размер и зону.',
        },
        {
          num: '02',
          title: 'Согласование цены',
          text: 'Уточняем оттенки, детали и точную стоимость в Kč, подбираем удобное окно в Либереце.',
        },
        {
          num: '03',
          title: 'Примерка и сеанс',
          text: 'Прикладываем трансфер к коже в нужном масштабе, чтобы композиция сидела ровно, и приступаем к работе.',
        },
        {
          num: '04',
          title: 'Уход и заживление',
          text: 'Получаете подробную памятку по заживлению и остаётесь на связи по любым вопросам.',
        },
      ],
      faqTitle: 'Частые вопросы',
      faqs: [
        {
          q: 'Как записаться моделью на эскиз из публикаций?',
          a: 'Выберите нужную карточку в разделе эскизов («Дракончик» за 1 200 Kč, «Око / Гриб» от 1 500 Kč или «Эмблемы клубов») и нажмите «Выбрать эскиз» — заявка сразу подставится в форму для отправки в Direct.',
        },
        {
          q: 'Сколько стоит небольшая татуировка не из флеша?',
          a: 'По памятке мастера: 1,5 см — от 800 Kč, 4 см — от 1 200 Kč, 6 см — от 1 500 Kč. Промежуточные и крупные размеры уточняются по сложности эскиза.',
        },
        {
          q: 'Можно ли выбрать другой цвет для мини-дракона?',
          a: 'Да, условие акции — любой цвет на ваш вкус (синий, фиолетовый, красный, изумрудный и др.), кроме чисто чёрного.',
        },
        {
          q: 'Где находится мастер и как узнать точный адрес?',
          a: 'Мастер принимает в Либереце (Чехия). Точный адрес и время сеанса отправляются в личных сообщениях Instagram после согласования записи.',
        },
      ],
    },
    booking: {
      eyebrow: 'Быстрая запись через Instagram Direct',
      title: 'Собрать заявку для мастера',
      subtitle:
        'Укажите основные детали: сайт сформирует готовое сообщение, скопирует его в буфер обмена и откроет профиль мастера.',
      typeLabel: 'Что вы хотите сделать',
      typeModel: 'Пойти моделью на флеш',
      typeCustom: 'Своя идея / Размер по сетке',
      typeEmblem: 'Эмблема спортивного клуба',
      sketchLabel: 'Эскиз или описание идеи',
      sketchPlaceholder: 'Например: Красный дракончик «Not Today» или своя идея',
      sizeLabel: 'Размер',
      sizeOptions: ['1,5 см', '2–3 см', '4 см', '5 см', '6 см', '7+ см'],
      zoneLabel: 'Зона нанесения',
      zonePlaceholder: 'Предплечье, запястье, ключица, голень…',
      commentLabel: 'Цвет или желаемые дни',
      commentPlaceholder: 'Например: фиолетовый цвет, выходные…',
      previewTitle: 'Готовый текст для вставки в Direct',
      submitBtn: 'Скопировать и открыть Instagram',
      copyBtn: 'Скопировать текст',
      copiedToast: 'Текст заявки скопирован! Вставьте его в личные сообщения @naty_art_and_tattoo.',
      directLinkHint: 'Или напишите в свободной форме напрямую:',
    },
    footer: {
      city: 'Либерец · Чехия',
      rights: 'Авторские татуировки и эскизы',
    },
  },
  cs: {
    nav: {
      works: 'Návrhy',
      pricing: 'Velikosti a ceny',
      artist: 'O tatérce',
      process: 'Sezení',
      book: 'Objednat se',
    },
    hero: {
      eyebrow: 'Liberec · Nataliia Omelaieva',
      titleStart: 'Umění na kůži',
      titleAccent: 'v temné estetice',
      subtitle:
        'Autorské gotické návrhy, barevné mini-tetování a sportovní znaky v Liberci. Volné termíny pro individuální motivy i zvýhodněná místa pro modely.',
      ctaPrimary: 'Objednat se na sezení',
      ctaSecondary: 'Prohlédnout návrhy',
      metaLocation: 'Liberec, Česko',
      metaPrice: 'od 800 Kč',
      metaModels: 'Hledám modely',
      badgeTop: 'Model: Dráček · 1 200 Kč',
      badgeBottom: 'Flash: Surrealismus · od 1 500 Kč',
    },
    portfolio: {
      eyebrow: 'Volné návrhy a směry',
      title: 'Nabídky pro modely a portfolio',
      subtitle:
        'Každá karta vychází ze skutečné nabídky tatérky. Prohlédněte si detaily nebo motiv rovnou přeneste do poptávky.',
      filters: {
        all: 'Všechny styly',
        surreal: 'Gotika & Surrealismus',
        mini: 'Mini-tetování & Barva',
        emblems: 'Sportovní znaky',
      },
      wantSketch: 'Vybrat návrh',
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
    artist: {
      eyebrow: 'Ateliér Naty Art & Tattoo',
      title: 'Nataliia Omelaieva',
      lead: 'Tatérka v Liberci zaměřená na gotický blackwork, jemné miniatury a čisté barevné akcenty.',
      body: 'Každý návrh se přizpůsobuje anatomii těla a zvolenému místu. Pokud se hlásíte jako model na autorský flash, získáte zvýhodněnou cenu při stejném standardu sterility a pigmentů.',
      studioCardTitle: 'Standardy studia',
      studioFacts: [
        { label: 'Město', value: 'Liberec, Česká republika' },
        { label: 'Hygiena', value: 'Jednorázové sterilní moduly a certifikované pigmenty' },
        { label: 'Příprava', value: 'Zkouška obtisku v několika velikostech před tetováním' },
        { label: 'Kontakt', value: 'Zprávy na Instagramu @naty_art_and_tattoo' },
      ],
      pillars: [
        {
          title: 'Autorské modely',
          text: 'Pravidelné nabídky pro modely na gotické návrhy (od 1 500 Kč) i barevné mini-dráčky (1 200 Kč).',
        },
        {
          title: 'Barva i čistá grafika',
          text: 'Syté barevné přechody pro mini-tetování a erby, nebo ostré černošedé stínování.',
        },
        {
          title: 'Přesné sportovní erby',
          text: 'Znaky libereckých i světových hokejových, fotbalových a basketbalových týmů s čistou symetrií.',
        },
        {
          title: 'Jasné ceny v Kč',
          text: 'Miniatury od 800 Kč, individuální projekty vždy naceněné předem bez skrytých příplatků.',
        },
      ],
    },
    process: {
      eyebrow: 'Jak to probíhá',
      title: 'Od zprávy k hotovému tetování',
      steps: [
        {
          num: '01',
          title: 'Zpráva do Directu',
          text: 'Vyberete volný návrh nebo pošlete vlastní představu, velikost a místo na těle.',
        },
        {
          num: '02',
          title: 'Domluva ceny',
          text: 'Doladíme odstíny, detaily a přesnou cenu v Kč, vybereme termín v Liberci.',
        },
        {
          num: '03',
          title: 'Obtisk a sezení',
          text: 'Před zahájením přiložíme obtisk v ideálním měřítku, aby motiv přirozeně seděl.',
        },
        {
          num: '04',
          title: 'Hojení a podpora',
          text: 'Dostanete jasný návod k péči a v případě otázek zůstáváme v kontaktu.',
        },
      ],
      faqTitle: 'Časté dotazy',
      faqs: [
        {
          q: 'Jak se přihlásit jako model na volný flash?',
          a: 'Vyberte kartu v galerii výše (Dráček za 1 200 Kč, Oko / Houba od 1 500 Kč nebo Znaky klubů) a klikněte na „Vybrat návrh“ — text se automaticky předvyplní.',
        },
        {
          q: 'Kolik stojí vlastní malý motiv mimo flash?',
          a: 'Orientačně dle tabulky: 1,5 cm od 800 Kč, 4 cm od 1 200 Kč, 6 cm od 1 500 Kč. Finální cena závisí na složitosti.',
        },
        {
          q: 'Mohu si u dráčka vybrat jinou barvu?',
          a: 'Ano, podmínkou nabídky je jakákoli barva podle vašeho výběru (modrá, fialová, červená aj.) kromě čistě černé.',
        },
        {
          q: 'Kde přesně v Liberci tetujete?',
          a: 'Přesnou adresu studia a dostupné termíny posílám v soukromých zprávách po domluvě motivu.',
        },
      ],
    },
    booking: {
      eyebrow: 'Rychlá poptávka přes Instagram Direct',
      title: 'Připravit zprávu pro tatérku',
      subtitle:
        'Vyplňte základní údaje — formulář sestaví přehlednou zprávu, zkopíruje ji a otevře profil tatérky.',
      typeLabel: 'O co máte zájem',
      typeModel: 'Hlásím se jako model na flash',
      typeCustom: 'Vlastní motiv / Dle velikosti',
      typeEmblem: 'Znak sportovního klubu',
      sketchLabel: 'Vybraný motiv nebo představa',
      sketchPlaceholder: 'Např. červený dráček „Not Today“ nebo vlastní motiv',
      sizeLabel: 'Velikost',
      sizeOptions: ['1,5 cm', '2–3 cm', '4 cm', '5 cm', '6 cm', '7+ cm'],
      zoneLabel: 'Umístění na těle',
      zonePlaceholder: 'Předloktí, zápěstí, klíční kost, lýtko…',
      commentLabel: 'Barva nebo termín',
      commentPlaceholder: 'Např. fialová barva, víkend…',
      previewTitle: 'Připravený text do Directu',
      submitBtn: 'Zkopírovat a otevřít Instagram',
      copyBtn: 'Zkopírovat text',
      copiedToast: 'Text poptávky je zkopírovaný! Vložte jej do zpráv @naty_art_and_tattoo.',
      directLinkHint: 'Nebo napište rovnou bez formuláře:',
    },
    footer: {
      city: 'Liberec · Česká republika',
      rights: 'Autorské tetování a návrhy',
    },
  },
  en: {
    nav: {
      works: 'Flash & Art',
      pricing: 'Sizing & Rates',
      artist: 'Artist',
      process: 'Process',
      book: 'Book Session',
    },
    hero: {
      eyebrow: 'Liberec · Nataliia Omelaieva',
      titleStart: 'Skin Artistry',
      titleAccent: 'in Dark Aesthetic',
      subtitle:
        'Original gothic flash, vibrant mini-tattoos, and sports club crests in Liberec. Open for custom commissions and special-rate model slots.',
      ctaPrimary: 'Book a Session',
      ctaSecondary: 'Explore Flash',
      metaLocation: 'Liberec, Czechia',
      metaPrice: 'from 800 Kč',
      metaModels: 'Model calls open',
      badgeTop: 'Model: Mini-Dragon · 1,200 Kč',
      badgeBottom: 'Flash: Surrealism · from 1,500 Kč',
    },
    portfolio: {
      eyebrow: 'Available Flash & Directions',
      title: 'Model Calls & Portfolio',
      subtitle:
        'Each card represents a real studio offer. Inspect any design up close or carry it straight into your booking brief.',
      filters: {
        all: 'All works',
        surreal: 'Dark & Surreal',
        mini: 'Mini & Color',
        emblems: 'Club Emblems',
      },
      wantSketch: 'Select Piece',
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
    artist: {
      eyebrow: 'Naty Art & Tattoo Atelier',
      title: 'Nataliia Omelaieva',
      lead: 'Liberec-based tattoo artist combining dark gothic blackwork, fine miniatures, and expressive color accents.',
      body: 'Every design is scaled to fit your body flow and placement. Applying as a model for original flash gives you a special studio rate with the exact same hygiene, inks, and attention to detail.',
      studioCardTitle: 'Studio Standards',
      studioFacts: [
        { label: 'City', value: 'Liberec, Czech Republic' },
        { label: 'Hygiene', value: 'Single-use sterile needle cartridges & certified inks' },
        { label: 'Preparation', value: 'Multi-size stencil check on skin before starting' },
        { label: 'Booking', value: 'Instagram Direct @naty_art_and_tattoo' },
      ],
      pillars: [
        {
          title: 'Original Model Calls',
          text: 'Regular model spots for gothic surreal flash (from 1,500 Kč) and color mini-dragons (1,200 Kč).',
        },
        {
          title: 'Color or Monochrome',
          text: 'Smooth color gradients for mini pieces and crests, or crisp black-and-grey linework.',
        },
        {
          title: 'Precision Club Emblems',
          text: 'Hockey, football, and basketball crests from Liberec and European clubs with clean symmetry.',
        },
        {
          title: 'Clear CZK Pricing',
          text: 'Miniatures start at 800 Kč; larger custom projects are always quoted upfront.',
        },
      ],
    },
    process: {
      eyebrow: 'Session Workflow',
      title: 'From DM to Healed Ink',
      steps: [
        {
          num: '01',
          title: 'Send Brief',
          text: 'Pick an available flash piece or share your idea, size, and placement via Instagram DM.',
        },
        {
          num: '02',
          title: 'Confirm Quote',
          text: 'We align on colors, details, and exact CZK pricing, then lock in your date in Liberec.',
        },
        {
          num: '03',
          title: 'Stencil & Session',
          text: 'We test stencil placement and scale directly on your skin before starting the session.',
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
          a: 'Choose a card in the portfolio above (1,200 Kč Mini-Dragon, Surrealism from 1,500 Kč, or Sports Emblems) and click "Select Piece" to pre-fill your DM brief.',
        },
        {
          q: 'How much does a small custom tattoo cost?',
          a: 'According to the artist chart: 1.5 cm from 800 Kč, 4 cm from 1,200 Kč, 6 cm from 1,500 Kč. Intermediate or larger pieces are quoted by detail.',
        },
        {
          q: 'Can I pick any color for the mini-dragon?',
          a: 'Yes! Any color of your choice (blue, purple, crimson, emerald, etc.) except solid black is included in the 1,200 Kč model offer.',
        },
        {
          q: 'Where in Liberec is the studio located?',
          a: 'Exact studio directions and available time slots are sent privately in Instagram Direct once your booking is confirmed.',
        },
      ],
    },
    booking: {
      eyebrow: 'Quick Instagram Direct Brief',
      title: 'Prepare Your Inquiry',
      subtitle:
        'Fill in the essentials — your structured brief is copied to clipboard and Instagram opens ready to paste.',
      typeLabel: 'Inquiry Type',
      typeModel: 'Model Flash Slot',
      typeCustom: 'Custom Idea / Size Chart',
      typeEmblem: 'Sports Club Emblem',
      sketchLabel: 'Chosen Flash or Idea',
      sketchPlaceholder: 'E.g. Crimson mini-dragon "Not Today" or custom concept',
      sizeLabel: 'Size',
      sizeOptions: ['1.5 cm', '2–3 cm', '4 cm', '5 cm', '6 cm', '7+ cm'],
      zoneLabel: 'Body Placement',
      zonePlaceholder: 'Forearm, wrist, collarbone, calf…',
      commentLabel: 'Color or Schedule Notes',
      commentPlaceholder: 'E.g. violet shade, weekends…',
      previewTitle: 'Ready-to-paste DM Message',
      submitBtn: 'Copy Brief & Open Instagram',
      copyBtn: 'Copy Text',
      copiedToast: 'Inquiry copied! Paste it into @naty_art_and_tattoo Direct.',
      directLinkHint: 'Or send a free-form message directly:',
    },
    footer: {
      city: 'Liberec · Czech Republic',
      rights: 'Bespoke Tattoos & Original Flash',
    },
  },
} as const;
