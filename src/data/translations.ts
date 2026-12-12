export type Lang = "en" | "ru" | "ky";

export type ProductCategoryKey =
  | "all"
  | "classic_shirts"
  | "casual_shirts"
  | "custom_shirts"
  | "wholesale_shirts";

export interface ProductItem {
  id: string;
  number: string;
  category: Exclude<ProductCategoryKey, "all">;
  image: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  description: Record<Lang, string>;
  specs: Record<Lang, string>;
  imageAlt: Record<Lang, string>;
}

export interface ProductionHighlight {
  number: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  metric: Record<Lang, string>;
}

export interface WhyChooseItem {
  number: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}

export const IMAGES = {
  heroFactory: "/src/assets/images/hero_baziko_factory_1797068358427.jpg",
  mensShirts: "/src/assets/images/line_mens_shirts_1797068356381.jpg",
  automatedTech: "/src/assets/images/line_automated_tech_1797068358978.jpg",
  qualityControl: "/src/assets/images/production_quality_control_1797068954175.jpg",
};

export const CONTACT_INFO = {
  whatsappDisplay: "+996 998 154 550",
  whatsappUrl: "https://wa.me/996998154550",
  instagramHandle: "@baziko.premium",
  instagramUrl: "https://instagram.com/baziko.premium",
  location: {
    en: "Kyrgyzstan",
    ru: "Кыргызстан",
    ky: "Кыргызстан",
  },
};

export const PRODUCTS: ProductItem[] = [
  {
    id: "classic-shirts",
    number: "01",
    category: "classic_shirts",
    image: IMAGES.mensShirts,
    title: {
      en: "Classic Dress Shirts",
      ru: "Классические мужские рубашки",
      ky: "Классикалык эркектер рубашкалары",
    },
    subtitle: {
      en: "Business & Formal Tailoring",
      ru: "Деловой и классический крой",
      ky: "Ишкердик жана классикалык тигиш",
    },
    description: {
      en: "Precision-fused collars, balanced cuffs, and single-needle finishing crafted in fine cotton poplin, twill, and non-iron weaves for formalwear brands.",
      ru: "Безупречная посадка воротника, точная обработка манжет и ровная строчка из премиального хлопкового поплина, твила и сатина для деловых коллекций.",
      ky: "Жака жана манжеттери автоматтык станокто так иштелген, премиум пахта поплин, твил жана сатин кездемелеринен тигилген классикалык рубашкалар.",
    },
    specs: {
      en: "100% Cotton / Poplin · Automated Collar Press · Private Label",
      ru: "100% хлопок / поплин · Автомат-пресс воротника · Private Label",
      ky: "100% пахта / поплин · Автоматтык жака пресси · Private Label",
    },
    imageAlt: {
      en: "Tailored classic dress shirts produced at BAZIKO PREMIUM",
      ru: "Классические мужские рубашки производства BAZIKO PREMIUM",
      ky: "BAZIKO PREMIUM фабрикасында тигилген классикалык рубашкалар",
    },
  },
  {
    id: "casual-shirts",
    number: "02",
    category: "casual_shirts",
    image: IMAGES.qualityControl,
    title: {
      en: "Smart-Casual & Oxford Shirts",
      ru: "Повседневные и Oxford рубашки",
      ky: "Күнүмдүк жана Oxford рубашкалар",
    },
    subtitle: {
      en: "Oxford, Linen & Everyday Silhouettes",
      ru: "Оксфорд, лён и современный крой",
      ky: "Оксфорд, зыгыр жана заманбап крой",
    },
    description: {
      en: "Breathable oxford, washed cotton, and linen-blend shirts engineered with reinforced seams and illuminated 3-stage quality control before packing.",
      ru: "Дышащие рубашки из ткани оксфорд, умягчённого хлопка и льна с прочной прошивкой и 3-этапным контролем качества каждого изделия.",
      ky: "Оксфорд, жумшартылган пахта жана зыгырдан тигилген күнүмдүк рубашкалар — бекем тигиш жана 3 баскычтуу ОТК текшерүүсү менен.",
    },
    specs: {
      en: "Oxford / Linen / Flannel · Reinforced Plackets · 3-Stage QC",
      ru: "Оксфорд / лён / фланель · Усиленная планка · 3 этапа ОТК",
      ky: "Оксфорд / зыгыр / фланель · Бекем планка · 3 баскычтуу ОТК",
    },
    imageAlt: {
      en: "Quality control specialists inspecting tailored shirts at BAZIKO PREMIUM",
      ru: "Контроль качества готовых рубашек в цехе BAZIKO PREMIUM",
      ky: "BAZIKO PREMIUM цехинде даяр рубашкаларды сапат текшерүүсү",
    },
  },
  {
    id: "custom-shirts",
    number: "03",
    category: "custom_shirts",
    image: IMAGES.automatedTech,
    title: {
      en: "Custom Shirt Manufacturing",
      ru: "Пошив рубашек под бренд (OEM/ODM)",
      ky: "Жеке бренд үчүн рубашка тигүү (OEM/ODM)",
    },
    subtitle: {
      en: "From CAD Pattern to Branded Packaging",
      ru: "От разработки лекал до брендированной упаковки",
      ky: "Лекалодон даяр таңгакка чейин",
    },
    description: {
      en: "End-to-end private-label shirt production: CAD digital pattern engineering, collar & cuff customization, woven labels, and export-ready packaging.",
      ru: "Полный цикл производства рубашек под вашим брендом: цифровое проектирование лекал в CAD, индивидуальные воротники, ваши бирки и упаковка.",
      ky: "Сиздин брендиңиздин атынан толук циклдүү рубашка өндүрүшү: CAD санариптик лекало, жеке жака формасы, бирка жана экспорттук таңгактоо.",
    },
    specs: {
      en: "CAD Digitizing · Sample Approval · Custom Labels & Tags",
      ru: "CAD-проектирование · Утверждение образца · Ваши бирки",
      ky: "CAD долбоорлоо · Үлгү бекитүү · Жеке биркалар",
    },
    imageAlt: {
      en: "Automated CNC laser cutting system for shirt patterns at BAZIKO PREMIUM",
      ru: "Автоматизированный лазерный раскрой лекал рубашек BAZIKO PREMIUM",
      ky: "BAZIKO PREMIUM рубашка лекалолорун автоматташтырылган лазердик бычуу",
    },
  },
  {
    id: "wholesale-shirts",
    number: "04",
    category: "wholesale_shirts",
    image: IMAGES.heroFactory,
    title: {
      en: "Wholesale Shirt Production",
      ru: "Оптовое производство рубашек",
      ky: "Рубашкаларды дүңүнөн өндүрүү",
    },
    subtitle: {
      en: "High-Volume Scale · Up to 80,000 Shirts / Month",
      ru: "Крупные партии · До 80 000 рубашек в месяц",
      ky: "Ири партиялар · Айына 80 000 рубашкага чейин",
    },
    description: {
      en: "Predictable lead times and factory-direct wholesale pricing for retail chains, boutiques, marketplace sellers, and international distributors.",
      ru: "Чёткие сроки и прямые фабричные цены для торговых сетей, бутиков, селлеров маркетплейсов и оптовых дистрибьюторов по СНГ и за рубежом.",
      ky: "Дүкөн тармактары, бутиктер, маркетплейс сатуучулары жана эл аралык дүң өнөктөштөр үчүн так мөөнөт жана фабриканын түз баалары.",
    },
    specs: {
      en: "80,000 Shirts/Month · Export Logistics · Contract Deadlines",
      ru: "80 000 рубашек/мес. · Экспортная логистика · Гарантия сроков",
      ky: "80 000 рубашка/ай · Экспорттук логистика · Келишимдик мөөнөт",
    },
    imageAlt: {
      en: "Large-scale automated shirt sewing lines inside BAZIKO PREMIUM factory",
      ru: "Масштабные автоматизированные линии по пошиву рубашек BAZIKO PREMIUM",
      ky: "BAZIKO PREMIUM фабрикасынын масштабдуу рубашка тигүү цехи",
    },
  },
];

export const PRODUCTION_HIGHLIGHTS: ProductionHighlight[] = [
  {
    number: "01",
    title: {
      en: "Modern Sewing Equipment",
      ru: "Современное швейное оборудование",
      ky: "Заманбап тигүү жабдуулары",
    },
    description: {
      en: "High-speed Juki and automated programmable sewing units equipped with CNC laser cutters for millimetric pattern accuracy.",
      ru: "Скоростные программируемые швейные комплексы и автоматический лазерный раскрой с точностью до миллиметра.",
      ky: "Миллиметрдик тактык менен иштеген программаланган тигүү станоктору жана автоматташтырылган лазердик бычуу комплекстери.",
    },
    metric: { en: "CAD / CAM Automated", ru: "Автоматизация CAD/CAM", ky: "CAD / CAM Автоматташтыруу" },
  },
  {
    number: "02",
    title: {
      en: "Dedicated Production Lines",
      ru: "Специализированные линии",
      ky: "Адистештирилген өндүрүш линиялары",
    },
    description: {
      en: "Parallel assembly streams dedicated separately to classic dress shirts, smart-casual oxford shirts, and private-label shirt batches.",
      ru: "Параллельные потоковые линии, разделённые под классические деловые, повседневные oxford-рубашки и корпоративные партии.",
      ky: "Классикалык, күнүмдүк oxford рубашкалары жана жеке бренд партиялары үчүн өзүнчө бөлүнгөн агым линиялары.",
    },
    metric: { en: "Parallel Flow Lines", ru: "Параллельные потоки", ky: "Параллелдүү агымдар" },
  },
  {
    number: "03",
    title: {
      en: "Professional Employees",
      ru: "Профессиональная команда",
      ky: "Кесипкөй адистер командасы",
    },
    description: {
      en: "Experienced technologists, pattern engineers, and master seamstresses trained in international garment construction standards.",
      ru: "Опытные технологи, конструкторы лекал и мастера пошива, работающие по международным стандартам качества.",
      ky: "Эл аралык тигүү стандарттары боюнча тажрыйбалуу технологдор, лекало инженерлери жана чебер тикмечилер.",
    },
    metric: { en: "Master Technologists", ru: "Опытные технологи", ky: "Тажрыйбалуу технологдор" },
  },
  {
    number: "04",
    title: {
      en: "3-Stage Quality Control",
      ru: "Трёхэтапный контроль качества",
      ky: "3 баскычтуу сапат көзөмөлү",
    },
    description: {
      en: "Every textile roll, in-line seam, and finished garment undergoes illuminated table inspection before steam finishing and packing.",
      ru: "Проверка ткани на входе, межоперационный контроль швов и финальная инспекция готовых изделий перед упаковкой.",
      ky: "Кездемени кириш текшерүүсү, тигиш аралык көзөмөл жана даяр кийимдерди таңгактоо алдындагы толук инспекция.",
    },
    metric: { en: "Zero-Defect Standard", ru: "Контроль каждого шва", ky: "Ар бир тигиш көзөмөлдө" },
  },
  {
    number: "05",
    title: {
      en: "Finished Garments & Packing",
      ru: "Готовая продукция и упаковка",
      ky: "Даяр продукция жана таңгактоо",
    },
    description: {
      en: "Industrial steam pressing, size-sorted barcode labeling, and moisture-protected export cartons ready for immediate retail floors.",
      ru: "Промышленное ВТО, маркировка штрих-кодами по размерным рядам и влагозащищённые коробки для прямой поставки в магазины.",
      ky: "Өнөр жайлык үтүктөө, өлчөмдөр боюнча штрих-код маркировкасы жана дүкөнгө түз чыгарууга даяр экспорттук таңгак.",
    },
    metric: { en: "Retail-Ready Dispatch", ru: "Готово к продаже", ky: "Сатууга толук даяр" },
  },
  {
    number: "06",
    title: {
      en: "80,000 Pieces / Month Capacity",
      ru: "Мощность 80 000 единиц в месяц",
      ky: "Айына 80 000 даана кубаттуулук",
    },
    description: {
      en: "Scalable industrial throughput ensuring uninterrupted seasonal replenishment for growing fashion houses and wholesale buyers.",
      ru: "Масштабируемый объём выпуска, гарантирующий бесперебойные поставки в высокий сезон для сетей и оптовых партнёров.",
      ky: "Өсүп жаткан бренддерди жана дүң сатып алуучуларды сезон учурунда үзгүлтүксүз товар менен камсыздоочу өндүрүш кубаты.",
    },
    metric: { en: "80,000 Pcs / Month", ru: "80 000 ед. / месяц", ky: "80 000 даана / ай" },
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: "01",
    title: {
      en: "Modern Automated Factory",
      ru: "Современная автоматизированная фабрика",
      ky: "Заманбап автоматташтырылган фабрика",
    },
    description: {
      en: "Intelligent digital cutting, automated pocket & collar stations, and precision workflows eliminate manual variance.",
      ru: "Интеллектуальный цифровой раскрой и автоматизированные узлы исключают человеческий фактор и брак.",
      ky: "Санариптик бычуу жана автоматташтырылган тигүү түйүндөрү кол каталарын жокко чыгарат.",
    },
  },
  {
    number: "02",
    title: {
      en: "Large Production Capacity",
      ru: "Крупная производственная мощность",
      ky: "Жогорку өндүрүштүк кубаттуулук",
    },
    description: {
      en: "Up to 80,000 garments produced monthly under one roof—built for high-volume retail and seasonal scaling.",
      ru: "До 80 000 изделий в месяц на единой площадке — надёжная база для масштабирования вашего бренда.",
      ky: "Бир чатырдын астында айына 80 000 даанага чейинки кийим өндүрүү — ири масштабдагы бизнестер үчүн.",
    },
  },
  {
    number: "03",
    title: {
      en: "Professional Team",
      ru: "Профессиональная команда",
      ky: "Кесипкөй адистер",
    },
    description: {
      en: "Dedicated account managers, pattern engineers, and master tailors aligned with your brand’s exact technical pack.",
      ru: "Персональные менеджеры, конструкторы и технологи сопровождают заказ строго по вашему техзаданию.",
      ky: "Жеке менеджерлер, лекало конструкторлору жана технологдор заказыңызды так техникалык тапшырма боюнча аткарат.",
    },
  },
  {
    number: "04",
    title: {
      en: "Consistent Quality",
      ru: "Стабильное качество",
      ky: "Туруктуу премиум сапат",
    },
    description: {
      en: "Whether ordering 500 or 50,000 units, the final batch matches your approved golden sample stitch for stitch.",
      ru: "Независимо от тиража — 500 или 50 000 единиц — вся партия на 100% соответствует утверждённому эталону.",
      ky: "Партия 500 даанабы же 50 000 даанабы — ар бир буюм бекитилген эталондук үлгүгө 100% дал келет.",
    },
  },
  {
    number: "05",
    title: {
      en: "Wholesale Manufacturing",
      ru: "Прямое оптовое производство",
      ky: "Түз дүң өндүрүш",
    },
    description: {
      en: "Direct factory pricing with no middlemen, flexible private-label customization, and transparent cost breakdowns.",
      ru: "Прямые цены производителя без посредников, гибкие условия private label и прозрачный расчёт стоимости.",
      ky: "Ортомчусуз фабрика баалары, ийкемдүү private-label шарттары жана ачык-айкын эсептөө.",
    },
  },
  {
    number: "06",
    title: {
      en: "Reliable Cooperation",
      ru: "Надёжное долгосрочное партнёрство",
      ky: "Ишенимдүү өнөктөштүк",
    },
    description: {
      en: "Contract-backed delivery schedules, real-time production updates, and seamless export logistics from Kyrgyzstan.",
      ru: "Фиксированные договором сроки отгрузки, регулярная отчётность по этапам и отлаженная логистика из Кыргызстана.",
      ky: "Келишимде бекитилген так мөөнөттөр, ар бир этап боюнча отчет жана Кыргызстандан ыңгайлуу экспорттук логистика.",
    },
  },
];

export const UI_COPY = {
  nav: {
    about: { en: "About Us", ru: "О нас", ky: "Биз жөнүндө" },
    products: { en: "Products", ru: "Продукция", ky: "Продукция" },
    production: { en: "Production", ru: "Производство", ky: "Өндүрүш" },
    whyUs: { en: "Why Us", ru: "Преимущества", ky: "Артыкчылыктар" },
    contact: { en: "Contact", ru: "Контакты", ky: "Байланыш" },
    cta: { en: "Get a Quote", ru: "Запросить расчёт", ky: "Баа эсептетүү" },
  },
  hero: {
    eyebrow: {
      en: "Kyrgyzstan · Wholesale & Private Label Manufacturing",
      ru: "Кыргызстан · Оптовое производство и пошив под бренд",
      ky: "Кыргызстан · Дүң өндүрүш жана жеке бренд тигүү",
    },
    headline: {
      en: "YOUR TRUSTED CLOTHING MANUFACTURING PARTNER",
      ru: "ВАШ НАДЁЖНЫЙ ПАРТНЁР В ПРОИЗВОДСТВЕ ОДЕЖДЫ",
      ky: "КИЙИМ ӨНДҮРҮҮДӨГҮ ИШЕНИМДҮҮ ӨНӨКТӨШҮҢҮЗ",
    },
    subheadline: {
      en: "Modern production. Premium quality. Unlimited opportunities.",
      ru: "Современное производство. Премиальное качество. Безграничные возможности.",
      ky: "Заманбап өндүрүш. Премиум сапат. Чексиз мүмкүнчүлүктөр.",
    },
    primaryCta: {
      en: "Get a Quote",
      ru: "Получить расчёт",
      ky: "Баа сурап билүү",
    },
    secondaryCta: {
      en: "Contact Us",
      ru: "Связаться с нами",
      ky: "Биз менен байланышуу",
    },
    stats: [
      {
        value: "80,000",
        label: {
          en: "Shirts per month capacity",
          ru: "Рубашек в месяц",
          ky: "Рубашка / ай кубаттуулук",
        },
      },
      {
        value: "4",
        label: {
          en: "Specialized shirt lines",
          ru: "Направления по рубашкам",
          ky: "Рубашка тигүү багыты",
        },
      },
      {
        value: "100%",
        label: {
          en: "Automated CAD/CAM cutting",
          ru: "Автоматизированный раскрой",
          ky: "Автоматташтырылган бычуу",
        },
      },
      {
        value: "3-Stage",
        label: {
          en: "Quality inspection standard",
          ru: "Многоэтапный контроль ОТК",
          ky: "Баскычтуу сапат көзөмөлү",
        },
      },
    ],
  },
  about: {
    kicker: { en: "01. About Us", ru: "01. О компании", ky: "01. Биз жөнүндө" },
    title: {
      en: "Industrial Precision Meets Shirt Craftsmanship in Kyrgyzstan",
      ru: "Индустриальная точность и премиальный пошив рубашек в Кыргызстане",
      ky: "Кыргызстандагы индустриалдык тактык жана премиум рубашка тигүү",
    },
    p1: {
      en: "BAZIKO PREMIUM is a specialized, large-scale shirt manufacturing facility located in Kyrgyzstan, engineered for menswear brands, boutiques, and wholesale buyers demanding international tailoring standards.",
      ru: "BAZIKO PREMIUM — современная специализированная швейная фабрика по пошиву рубашек в Кыргызстане, созданная для брендов одежды, бутиков и оптовых компаний.",
      ky: "BAZIKO PREMIUM — Кыргызстандагы эл аралык стандарттарга жооп берген, жалаң рубашка тигүүгө адистешкен ири тигүү фабрикасы.",
    },
    p2: {
      en: "With an automated production floor capable of delivering up to 80,000 shirts per month, we combine CAD digital pattern engineering, automated collar-and-cuff presses, and multi-stage quality control to ensure every batch arrives on schedule.",
      ru: "Благодаря автоматизированному производству мощностью до 80 000 рубашек в месяц мы объединяем цифровое проектирование лекал, прессы для воротников и строгий ОТК, гарантируя точность каждой партии и соблюдение сроков.",
      ky: "Айына 80 000 рубашкага чейин өндүрүү мүмкүнчүлүгү, CAD санариптик лекало системасы, автоматтык жака пресстери жана көп баскычтуу ОТК ар бир партиянын так мөөнөттө даярдалышын кепилдейт.",
    },
    highlights: [
      {
        title: { en: "Automated Technology", ru: "Автоматизация процессов", ky: "Автоматташтырылган технология" },
        desc: {
          en: "CNC laser cutting & programmable stitch units.",
          ru: "Лазерный раскрой и программируемые станки.",
          ky: "Лазердик бычуу жана программаланган станоктор.",
        },
      },
      {
        title: { en: "Quality & Reliability", ru: "Надёжность и сроки", ky: "Сапат жана ишенимдүүлүк" },
        desc: {
          en: "Contract-backed timelines & export-ready QC.",
          ru: "Договорные сроки и экспортный контроль ОТК.",
          ky: "Келишимдик мөөнөттөр жана экспорттук ОТК.",
        },
      },
    ],
  },
  products: {
    kicker: { en: "02. Our Products", ru: "02. Наша продукция", ky: "02. Биздин продукция" },
    title: {
      en: "Specialized Shirt Lines & Wholesale Production",
      ru: "Специализированное производство рубашек",
      ky: "Рубашка өндүрүү багыттары жана дүң тигүү",
    },
    subtitle: {
      en: "We focus exclusively on premium shirt tailoring. Select any direction below to request a wholesale estimate.",
      ru: "Мы специализируемся исключительно на пошиве рубашек. Выберите направление для расчёта стоимости и сроков оптового заказа.",
      ky: "Фабрика жалаң рубашка тигүүгө адистешкен. Дүң эсептөө алуу үчүн каалаган багытты тандаңыз.",
    },
    filters: [
      { id: "all" as ProductCategoryKey, label: { en: "All Shirt Lines", ru: "Все направления", ky: "Баары" } },
      { id: "classic_shirts" as ProductCategoryKey, label: { en: "Classic Shirts", ru: "Классические рубашки", ky: "Классикалык" } },
      { id: "casual_shirts" as ProductCategoryKey, label: { en: "Smart-Casual", ru: "Повседневные / Oxford", ky: "Күнүмдүк / Oxford" } },
      { id: "custom_shirts" as ProductCategoryKey, label: { en: "Custom OEM/ODM", ru: "Под бренд (OEM)", ky: "Бренд үчүн (OEM)" } },
      { id: "wholesale_shirts" as ProductCategoryKey, label: { en: "Wholesale", ru: "Оптовые партии", ky: "Дүң партиялар" } },
    ],
    cardCta: {
      en: "Request Quote",
      ru: "Запросить расчёт",
      ky: "Баа сурап билүү",
    },
  },
  production: {
    kicker: { en: "03. Our Production", ru: "03. Наше производство", ky: "03. Биздин өндүрүш" },
    title: {
      en: "Engineered for Scale: 80,000 Garments Every Month",
      ru: "Масштаб и технологии: до 80 000 единиц в месяц",
      ky: "Масштаб жана технология: айына 80 000 даана",
    },
    subtitle: {
      en: "Inside BAZIKO PREMIUM’s automated facility in Kyrgyzstan—from precision cutting tables and synchronized sewing lines to illuminated quality-control inspection.",
      ru: "Внутри автоматизированной фабрики BAZIKO PREMIUM в Кыргызстане: от высокоточного раскроя и поточных линий до финальной инспекции готовых изделий.",
      ky: "BAZIKO PREMIUM фабрикасынын ички өндүрүш процесси — так бычуу столдорунан жана агым линияларынан баштап даяр буюмдардын ОТК текшерүүсүнө чейин.",
    },
    qcCaption: {
      en: "Illuminated quality inspection & finishing floor",
      ru: "Участок контроля качества и финальной отделки",
      ky: "Сапатты текшерүү жана даяр буюмдарды кабыл алуу участкасы",
    },
    floorCaption: {
      en: "Automated multi-line garment assembly · 80,000 pcs/mo",
      ru: "Автоматизированные поточные линии · 80 000 ед./мес.",
      ky: "Автоматташтырылган агым линиялары · 80 000 даана/ай",
    },
  },
  whyUs: {
    kicker: { en: "04. Why Choose Us", ru: "04. Почему выбирают нас", ky: "04. Эмне үчүн биз" },
    title: {
      en: "Built to Be the Backbone of Growing Fashion Brands",
      ru: "Надёжная производственная опора для вашего бренда",
      ky: "Өсүп жаткан кийим бренддеринин ишенимдүү тиреги",
    },
  },
  contact: {
    kicker: { en: "05. Contact & Wholesale Quote", ru: "05. Контакты и расчёт заказа", ky: "05. Байланыш жана заказ эсептөө" },
    title: {
      en: "Start Your Next Production Run with BAZIKO PREMIUM",
      ru: "Запустите производство коллекции с BAZIKO PREMIUM",
      ky: "Кийинки коллекцияңызды BAZIKO PREMIUM менен баштаңыз",
    },
    subtitle: {
      en: "Reach our production team directly via WhatsApp or submit your specifications below for a detailed wholesale quotation.",
      ru: "Свяжитесь с нашим отделом производства в WhatsApp или оставьте заявку ниже для детального расчёта стоимости и сроков.",
      ky: "Өндүрүш бөлүмүбүз менен WhatsApp аркылуу түз байланышыңыз же төмөнкү форма аркылуу деталдуу дүң эсептөө алыңыз.",
    },
    whatsappLabel: { en: "Direct WhatsApp", ru: "Прямой WhatsApp", ky: "Түз WhatsApp" },
    whatsappBtn: { en: "Chat on WhatsApp", ru: "Написать в WhatsApp", ky: "WhatsAppтан жазуу" },
    instagramLabel: { en: "Instagram", ru: "Instagram", ky: "Instagram" },
    locationLabel: { en: "Facility Location", ru: "Расположение фабрики", ky: "Фабриканын дареги" },
    capacityLabel: { en: "Monthly Output", ru: "Мощность в месяц", ky: "Айлык кубаттуулук" },
    capacityValue: { en: "Up to 80,000 garments", ru: "До 80 000 единиц", ky: "80 000 даанага чейин" },
    form: {
      fullName: { en: "Full Name", ru: "Полное имя", ky: "Толук аты-жөнүңүз" },
      fullNamePlaceholder: { en: "e.g., Timur Aliev", ru: "Например: Тимур Алиев", ky: "Мисалы: Тимур Алиев" },
      companyName: { en: "Company / Brand Name", ru: "Компания / Бренд", ky: "Компания / Бренддин аталышы" },
      companyPlaceholder: { en: "e.g., Atelier Nomad", ru: "Например: Atelier Nomad", ky: "Мисалы: Atelier Nomad" },
      phone: { en: "Phone / WhatsApp Number", ru: "Телефон / WhatsApp", ky: "Телефон / WhatsApp номери" },
      productType: { en: "Product Type", ru: "Тип продукции", ky: "Продукция түрү" },
      orderQuantity: { en: "Order Quantity", ru: "Количество (тираж)", ky: "Заказ көлөмү" },
      quantityPlaceholder: { en: "e.g., 2,500 pieces", ru: "Например: 2 500 единиц", ky: "Мисалы: 2 500 даана" },
      message: { en: "Message / Technical Notes", ru: "Сообщение / Детали заказа", ky: "Билдирүү / Кошумча талаптар" },
      messagePlaceholder: {
        en: "Tell us about fabrics, target delivery dates, or custom labeling requirements...",
        ru: "Укажите ткани, желаемые сроки или требования к маркировке и упаковке...",
        ky: "Кездеме түрүн, мөөнөтүн же жеке бирка талаптарын жазыңыз...",
      },
      submit: { en: "Submit Quote Request", ru: "Отправить заявку", ky: "Сурамды жөнөтүү" },
      errName: {
        en: "Please enter your full name.",
        ru: "Пожалуйста, укажите ваше имя.",
        ky: "Толук аты-жөнүңүздү киргизиңиз.",
      },
      errPhone: {
        en: "Please enter a valid phone or WhatsApp number.",
        ru: "Пожалуйста, введите корректный номер телефона или WhatsApp.",
        ky: "Туура телефон же WhatsApp номерин киргизиңиз.",
      },
      errQty: {
        en: "Please specify your estimated order quantity.",
        ru: "Пожалуйста, укажите планируемый объём заказа.",
        ky: "Болжолдуу заказ көлөмүн көрсөтүңүз.",
      },
      confirmedTitle: {
        en: "Quote Inquiry Prepared",
        ru: "Заявка на расчёт сформирована",
        ky: "Эсептөө сурамы даярдалды",
      },
      confirmedDesc: {
        en: "Send your structured specification directly to BAZIKO PREMIUM on WhatsApp (+996 998 154 550) for immediate confirmation.",
        ru: "Отправьте сформированную заявку напрямую на WhatsApp BAZIKO PREMIUM (+996 998 154 550) для быстрого ответа менеджера.",
        ky: "Даярдалган сурамды BAZIKO PREMIUMдун WhatsApp номерине (+996 998 154 550) түз жөнөтүп, менеджерден тез жооп алыңыз.",
      },
      sendWhatsappBtn: {
        en: "Send via WhatsApp Now",
        ru: "Отправить в WhatsApp",
        ky: "WhatsApp аркылуу жөнөтүү",
      },
      copyBtn: { en: "Copy Summary", ru: "Копировать текст", ky: "Текстти көчүрүү" },
      copiedBtn: { en: "Copied", ru: "Скопировано", ky: "Көчүрүлдү" },
      editBtn: { en: "Edit Inquiry", ru: "Редактировать", ky: "Өзгөртүү" },
    },
  },
  footer: {
    rights: {
      en: "BAZIKO PREMIUM. Clothing Manufacturing & Wholesale Production · Kyrgyzstan.",
      ru: "BAZIKO PREMIUM. Швейная фабрика и оптовое производство · Кыргызстан.",
      ky: "BAZIKO PREMIUM. Тигүү фабрикасы жана дүң өндүрүш · Кыргызстан.",
    },
  },
  marquee: {
    items: {
      ru: [
        "BAZIKO PREMIUM",
        "СПЕЦИАЛИЗИРОВАННАЯ ФАБРИКА РУБАШЕК",
        "ДО 80 000 РУБАШЕК В МЕСЯЦ",
        "КЛАССИЧЕСКИЕ МУЖСКИЕ РУБАШКИ",
        "OXFORD И SMART-CASUAL РУБАШКИ",
        "ПОШИВ ПОД ВАШ БРЕНД (OEM/ODM)",
        "АВТОМАТИЗИРОВАННОЕ ПРОИЗВОДСТВО",
        "ОПТОВЫЕ ПОСТАВКИ · КЫРГЫЗСТАН",
      ],
      ky: [
        "BAZIKO PREMIUM",
        "ЖАЛАҢ РУБАШКА ТИГҮҮЧҮ ФАБРИКА",
        "АЙЫНА 80 000 РУБАШКАГА ЧЕЙИН",
        "КЛАССИКАЛЫК ЭРКЕКТЕР РУБАШКАЛАРЫ",
        "OXFORD ЖАНА SMART-CASUAL РУБАШКАЛАР",
        "ЖЕКЕ БРЕНД ҮЧҮН ТИГҮҮ (OEM/ODM)",
        "АВТОМАТТАШТЫРЫЛГАН ӨНДҮРҮШ",
        "ДҮҢ ЖЕТКИРҮҮ · КЫРГЫЗСТАН",
      ],
      en: [
        "BAZIKO PREMIUM",
        "DEDICATED SHIRT MANUFACTURING FACTORY",
        "UP TO 80,000 SHIRTS / MONTH",
        "CLASSIC DRESS SHIRTS",
        "OXFORD & SMART-CASUAL SHIRTS",
        "PRIVATE LABEL OEM / ODM",
        "AUTOMATED PRODUCTION",
        "WHOLESALE MANUFACTURING · KYRGYZSTAN",
      ],
    },
  },
  map2gis: {
    label: {
      ru: "2ГИС · Локация фабрики",
      ky: "2ГИС · Фабриканын картасы",
      en: "2GIS · Factory Location",
    },
    address: {
      ru: "г. Бишкек, Кыргызская Республика",
      ky: "Бишкек ш., Кыргыз Республикасы",
      en: "Bishkek, Kyrgyz Republic",
    },
    openBtn: {
      ru: "Открыть в 2ГИС",
      ky: "2ГИСтен ачуу",
      en: "Open in 2GIS",
    },
    routeBtn: {
      ru: "Маршрут",
      ky: "Маршрут түзүү",
      en: "Directions",
    },
    corridor: {
      ru: "Прямая логистика: Бишкек — Алматы — Ташкент — ЕАЭС",
      ky: "Түз логистика: Бишкек — Алматы — Ташкент — ЕАЭБ",
      en: "Direct Logistics: Bishkek — Almaty — Tashkent — EAEU",
    },
  },
  chatbot: {
    buttonLabel: {
      ru: "AI Консультант",
      ky: "AI Кеңешчи",
      en: "AI Consultant",
    },
    title: {
      ru: "BAZIKO PREMIUM · Консультант",
      ky: "BAZIKO PREMIUM · Кеңешчи",
      en: "BAZIKO PREMIUM · Consultant",
    },
    subtitle: {
      ru: "Вопросы по пошиву, тиражам и срокам",
      ky: "Тигүү, көлөм жана мөөнөттөр боюнча суроолор",
      en: "Inquiries on production, MOQ & timelines",
    },
    welcome: {
      ru: "Здравствуйте! Я онлайн-консультант фабрики BAZIKO PREMIUM (до 80 000 изделий в месяц, Кыргызстан). Чем могу помочь по вашему заказу?",
      ky: "Саламатсызбы! Мен BAZIKO PREMIUM тигүү фабрикасынын онлайн-кеңешчисимин (айына 80 000 даанага чейин). Заказыңыз боюнча кандай сурооңуз бар?",
      en: "Hello! I’m the BAZIKO PREMIUM production consultant (up to 80,000 garments/month, Kyrgyzstan). How can I assist with your manufacturing inquiry?",
    },
    quickPrompts: {
      ru: ["Какие изделия вы шьёте?", "Мощность и сроки производства?", "Как оформить оптовый заказ?"],
      ky: ["Кандай кийимдерди тигесиздер?", "Өндүрүш кубаттуулугу жана мөөнөтү?", "Дүң заказ кантип берилет?"],
      en: ["What garments do you manufacture?", "Monthly capacity & lead times?", "How to place a wholesale order?"],
    },
    placeholder: {
      ru: "Задайте вопрос о производстве...",
      ky: "Өндүрүш боюнча суроо жазыңыз...",
      en: "Ask about garment manufacturing...",
    },
    whatsappLink: {
      ru: "Перейти в WhatsApp",
      ky: "WhatsAppка өтүү",
      en: "Continue on WhatsApp",
    },
  },
};

