export type HomeService = {
  active?: boolean;
  icon: string;
  text: string;
  title: string;
};

export type HomeProduct = {
  accent: string;
  category: string;
  icon: string;
  image: null | string;
  name: string;
  price: number;
  rating: string;
};

export type Review = {
  avatar: string;
  initials: string;
  name: string;
  text: string;
};

export type CatalogType = {
  id: string;
  title: string;
};

export type CatalogCategory = {
  description: string;
  icon: string;
  id: string;
  title: string;
  types: CatalogType[];
};

export type CatalogPart = {
  accent: string;
  category: string;
  icon: string;
  id: string;
  image: null | string;
  name: string;
  note: string;
  price: number;
  rating: string;
};

type ServiceSeed = {
  focus: string;
  id: string;
  outcome: string;
  partIds: string[];
  price: number;
  slug: string;
  summary: string;
  title: string;
  typeId: string;
  categoryId: string;
  duration: string;
};

export type CatalogListItem = {
  categoryId: string;
  categoryTitle: string;
  duration: string;
  icon: string;
  id: string;
  image: null | string;
  price: number;
  slug: string;
  summary: string;
  title: string;
  typeId: string;
  typeTitle: string;
};

export type ServiceDetail = CatalogListItem & {
  description: string[];
  parts: CatalogPart[];
};

export type ServicesCatalogResponse = {
  categories: CatalogCategory[];
  items: CatalogListItem[];
};

export const serviceHighlights: HomeService[] = [
  {
    active: true,
    icon: 'Activity',
    text: 'Находим причину неисправности до начала ремонта и объясняем, на что стоит потратить бюджет в первую очередь.',
    title: 'Диагностика',
  },
  {
    icon: 'Settings',
    text: 'Проводим регламентное обслуживание, ремонт узлов и работы по электрике в одном сервисном контуре.',
    title: 'Техническое обслуживание',
  },
  {
    icon: 'Disc3',
    text: 'Меняем резину, балансируем колеса и готовим автомобиль к сезону без лишних поездок по разным мастерским.',
    title: 'Шиномонтаж',
  },
];

export const catalogCategories: CatalogCategory[] = [
  {
    description: 'Сканирование, проверка узлов и поиск причин неисправностей.',
    icon: 'Activity',
    id: 'diagnostics',
    title: 'Диагностика',
    types: [
      { id: 'computer-diagnostics', title: 'Компьютерная диагностика' },
      { id: 'chassis-diagnostics', title: 'Диагностика ходовой' },
      { id: 'engine-check', title: 'Проверка двигателя' },
    ],
  },
  {
    description: 'Регламентные работы, ремонт агрегатов и обслуживание жидкостей.',
    icon: 'Settings',
    id: 'maintenance',
    title: 'Техническое обслуживание',
    types: [
      { id: 'engine-repair', title: 'Ремонт двигателя' },
      { id: 'transmission-repair', title: 'Ремонт трансмиссии' },
      { id: 'steering-repair', title: 'Ремонт рулевого управления' },
      { id: 'scheduled-maintenance', title: 'Регламентное ТО' },
      { id: 'electrical-repair', title: 'Ремонт электрооборудования' },
      { id: 'fluids-filters', title: 'Обслуживание фильтров и жидкостей' },
    ],
  },
  {
    description: 'Установка оборудования, которое делает поездки удобнее и безопаснее.',
    icon: 'KeyRound',
    id: 'equipment',
    title: 'Дополнительное оборудование',
    types: [
      { id: 'alarms', title: 'Сигнализация' },
      { id: 'parking-sensors', title: 'Парктроники' },
      { id: 'multimedia', title: 'Мультимедиа' },
    ],
  },
  {
    description: 'Уход за кузовом и салоном с акцентом на внешний вид и защиту.',
    icon: 'MapPin',
    id: 'detailing',
    title: 'Детейлинг',
    types: [
      { id: 'polishing', title: 'Полировка' },
      { id: 'dry-cleaning', title: 'Химчистка' },
      { id: 'protective-coatings', title: 'Защитные покрытия' },
    ],
  },
  {
    description: 'Сезонная замена, балансировка и локальный ремонт шин.',
    icon: 'Disc3',
    id: 'tires',
    title: 'Шиномонтаж',
    types: [
      { id: 'balancing', title: 'Балансировка' },
      { id: 'seasonal-change', title: 'Сезонная замена' },
      { id: 'tire-repair', title: 'Ремонт шин' },
    ],
  },
];

export const catalogParts: CatalogPart[] = [
  {
    accent: 'oil',
    category: 'Моторное масло',
    icon: 'Fuel',
    id: 'engine-oil',
    image: '/assets/detail-oil.png',
    name: 'Моторное масло LIQUI MOLY Top Tec 4200 5W-30, 5 л',
    note: 'Подходит для планового обслуживания бензиновых и дизельных двигателей.',
    price: 8910,
    rating: '4,8',
  },
  {
    accent: 'fluid',
    category: 'Тормозная жидкость',
    icon: 'Droplets',
    id: 'brake-fluid',
    image: '/assets/detail-brake-fluid.png',
    name: 'Тормозная жидкость FELIX DOT 4, 0.9 л',
    note: 'Для регламентной замены в легковых автомобилях и кроссоверах.',
    price: 360,
    rating: '4,7',
  },
  {
    accent: 'foam',
    category: 'Уход за автомобилем',
    icon: 'SprayCan',
    id: 'foam-pink',
    image: '/assets/product-foam.png',
    name: 'Активная пена Active Foam Pink, 1 л',
    note: 'Дает плотную пену и помогает безопасно снять дорожную грязь.',
    price: 460,
    rating: '4,4',
  },
  {
    accent: 'antifreeze',
    category: 'Антифриз',
    icon: 'FlaskConical',
    id: 'coolant',
    image: '/assets/detail-antifreeze.png',
    name: 'Антифриз FELIX Carbox G12+, 5 кг',
    note: 'Для полной или частичной замены охлаждающей жидкости.',
    price: 1120,
    rating: '4,9',
  },
  {
    accent: 'battery',
    category: 'Аккумулятор',
    icon: 'BatteryCharging',
    id: 'battery',
    image: '/assets/product-battery.png',
    name: 'АКБ Mercedes-Benz A001982820826',
    note: 'Оригинальный аккумулятор с высокой пусковой мощностью.',
    price: 35510,
    rating: '4,7',
  },
  {
    accent: 'tire',
    category: 'Шины',
    icon: 'CircleDot',
    id: 'tire-r16',
    image: '/assets/product-tire.png',
    name: 'Автошина R16 205/55 Tunga Zodiak 2 PS-7',
    note: 'Популярный вариант для сезонной замены и комплектов на каждый день.',
    price: 3680,
    rating: '4,9',
  },
  {
    accent: 'disc',
    category: 'Диски',
    icon: 'Disc3',
    id: 'disc-marseille',
    image: '/assets/product-disc.png',
    name: 'Диск СКАД Marseille R17x7 Almaz',
    note: 'Подходит для обновления комплекта колес и замены поврежденного диска.',
    price: 10120,
    rating: '5,0',
  },
  {
    accent: 'filter',
    category: 'Воздушный фильтр',
    icon: 'CameraOff',
    id: 'air-filter',
    image: null,
    name: 'Воздушный фильтр двигателя Mahle LX 3482',
    note: 'Снижает попадание пыли в двигатель и помогает держать стабильный расход.',
    price: 1290,
    rating: '4,6',
  },
  {
    accent: 'filter',
    category: 'Салонный фильтр',
    icon: 'CameraOff',
    id: 'cabin-filter',
    image: null,
    name: 'Салонный фильтр угольный Mann CUK 26009',
    note: 'Для чистого воздуха в салоне и более эффективной работы климатической системы.',
    price: 1440,
    rating: '4,7',
  },
  {
    accent: 'transmission',
    category: 'Трансмиссионная жидкость',
    icon: 'CameraOff',
    id: 'transmission-fluid',
    image: null,
    name: 'Трансмиссионная жидкость ATF Multi Vehicle, 4 л',
    note: 'Подходит для обслуживания автоматических коробок передач и вариаторов.',
    price: 3280,
    rating: '4,5',
  },
  {
    accent: 'care',
    category: 'Уход и защита',
    icon: 'ShieldCheck',
    id: 'protective-wax',
    image: null,
    name: 'Защитный воск Ceramic Shield, 500 мл',
    note: 'Помогает дольше сохранять блеск кузова после полировки и мойки.',
    price: 1790,
    rating: '4,6',
  },
  {
    accent: 'electrics',
    category: 'Автоэлектрика',
    icon: 'CameraOff',
    id: 'contact-cleaner',
    image: null,
    name: 'Очиститель электрических контактов Kontakt Cleaner, 400 мл',
    note: 'Используется при обслуживании разъемов, датчиков и соединений.',
    price: 520,
    rating: '4,5',
  },
  {
    accent: 'service',
    category: 'Расходники',
    icon: 'CameraOff',
    id: 'washer-fluid',
    image: null,
    name: 'Жидкость стеклоомывателя концентрат, 1 л',
    note: 'Полезный расходник, который часто обновляют во время сезонного сервиса.',
    price: 390,
    rating: '4,3',
  },
  {
    accent: 'service',
    category: 'Шиномонтаж',
    icon: 'CameraOff',
    id: 'sealant-kit',
    image: null,
    name: 'Ремкомплект для бескамерных шин',
    note: 'Подходит для оперативного ремонта проколов и подготовки к дороге.',
    price: 890,
    rating: '4,4',
  },
];

const serviceSeeds: ServiceSeed[] = [
  {
    categoryId: 'diagnostics',
    duration: '45 минут',
    focus: 'быстро понять состояние электронных систем и убрать неопределенность перед ремонтом',
    id: 'svc-computer-scan-basic',
    outcome: 'вы получаете список ошибок, комментарии мастера и понятный следующий шаг без лишних работ',
    partIds: ['battery', 'contact-cleaner'],
    price: 1900,
    slug: 'computer-scan-basic',
    summary: 'Считываем ошибки блоков управления и готовим понятную карту дальнейших работ.',
    title: 'Компьютерная диагностика электронных систем',
    typeId: 'computer-diagnostics',
  },
  {
    categoryId: 'diagnostics',
    duration: '60 минут',
    focus: 'поймать плавающие ошибки и проверить поведение датчиков в реальном времени',
    id: 'svc-computer-scan-advanced',
    outcome: 'после визита видно, какие параметры выходят за норму и где искать причину нестабильной работы',
    partIds: ['battery', 'contact-cleaner'],
    price: 2600,
    slug: 'computer-scan-advanced',
    summary: 'Расширенная проверка с параметрами в потоке данных и разбором нестабильных ошибок.',
    title: 'Расширенная диагностика блоков и датчиков',
    typeId: 'computer-diagnostics',
  },
  {
    categoryId: 'diagnostics',
    duration: '50 минут',
    focus: 'найти люфты, изношенные элементы и скрытые причины стуков на неровностях',
    id: 'svc-chassis-check-front',
    outcome: 'мастер показывает, какие узлы требуют замены сейчас, а какие можно планировать позже',
    partIds: ['tire-r16', 'disc-marseille'],
    price: 2100,
    slug: 'chassis-check-front',
    summary: 'Осматриваем подвеску, сайлентблоки, стойки и крепления с подъемником.',
    title: 'Диагностика передней подвески',
    typeId: 'chassis-diagnostics',
  },
  {
    categoryId: 'diagnostics',
    duration: '55 минут',
    focus: 'проверить заднюю подвеску, ступичные узлы и влияние нагрузки на управляемость',
    id: 'svc-chassis-check-rear',
    outcome: 'вы понимаете, какие элементы ходовой уже влияют на комфорт и безопасность движения',
    partIds: ['tire-r16', 'disc-marseille'],
    price: 2200,
    slug: 'chassis-check-rear',
    summary: 'Проверяем заднюю подвеску и ступицы перед дальними поездками и сезонным обслуживанием.',
    title: 'Диагностика задней подвески и ступиц',
    typeId: 'chassis-diagnostics',
  },
  {
    categoryId: 'diagnostics',
    duration: '70 минут',
    focus: 'оценить компрессию, работу навесного оборудования и поведение двигателя под нагрузкой',
    id: 'svc-engine-health-check',
    outcome: 'после проверки легче принять решение между локальным ремонтом и большим восстановлением',
    partIds: ['engine-oil', 'air-filter'],
    price: 3200,
    slug: 'engine-health-check',
    summary: 'Комплексная проверка двигателя перед покупкой автомобиля или серьезным ремонтом.',
    title: 'Комплексная проверка состояния двигателя',
    typeId: 'engine-check',
  },
  {
    categoryId: 'diagnostics',
    duration: '40 минут',
    focus: 'понять, почему мотор нестабильно запускается и как на это влияют зажигание и подача воздуха',
    id: 'svc-engine-cold-start',
    outcome: 'вы получаете список причин трудного запуска и рекомендации, что исправить в первую очередь',
    partIds: ['battery', 'air-filter'],
    price: 1800,
    slug: 'engine-cold-start',
    summary: 'Проверяем систему запуска, впуск и базовые параметры двигателя на холодном старте.',
    title: 'Диагностика запуска и холостого хода',
    typeId: 'engine-check',
  },
  {
    categoryId: 'maintenance',
    duration: '1 день',
    focus: 'устранить расход масла, посторонние шумы и нестабильную тягу без лишней замены исправных узлов',
    id: 'svc-engine-top-repair',
    outcome: 'двигатель работает ровнее, а план ремонта становится прозрачным по срокам и бюджету',
    partIds: ['engine-oil', 'air-filter', 'cabin-filter'],
    price: 18900,
    slug: 'engine-top-repair',
    summary: 'Локальный ремонт двигателя с заменой расходников и проверкой базовых настроек.',
    title: 'Локальный ремонт двигателя',
    typeId: 'engine-repair',
  },
  {
    categoryId: 'maintenance',
    duration: '2 дня',
    focus: 'восстановить стабильную работу ГРМ, навесного оборудования и уплотнений после износа',
    id: 'svc-engine-major-repair',
    outcome: 'после ремонта мотор сохраняет ресурс и работает предсказуемо в городском цикле и на трассе',
    partIds: ['engine-oil', 'coolant', 'air-filter'],
    price: 34900,
    slug: 'engine-major-repair',
    summary: 'Большой ремонт двигателя с осмотром ключевых узлов и заменой сопутствующих жидкостей.',
    title: 'Капитальный ремонт верхней части двигателя',
    typeId: 'engine-repair',
  },
  {
    categoryId: 'maintenance',
    duration: '1 день',
    focus: 'убрать толчки, задержки переключений и перегрев коробки после интенсивной эксплуатации',
    id: 'svc-transmission-service',
    outcome: 'коробка переключается плавнее, а риск дальнейшего износа снижается за счет свежей жидкости и настройки',
    partIds: ['transmission-fluid', 'contact-cleaner'],
    price: 12800,
    slug: 'transmission-service',
    summary: 'Ремонт и обслуживание автоматической коробки с проверкой гидроблока и адаптаций.',
    title: 'Ремонт и адаптация АКПП',
    typeId: 'transmission-repair',
  },
  {
    categoryId: 'maintenance',
    duration: '1 день',
    focus: 'восстановить работу механической коробки и убрать шумы при переключении передач',
    id: 'svc-transmission-manual',
    outcome: 'после обслуживания трансмиссия работает понятнее, а включение передач не требует усилия',
    partIds: ['transmission-fluid', 'disc-marseille'],
    price: 10900,
    slug: 'transmission-manual',
    summary: 'Проверяем сцепление, приводы и состояние масла в механической коробке передач.',
    title: 'Ремонт и обслуживание МКПП',
    typeId: 'transmission-repair',
  },
  {
    categoryId: 'maintenance',
    duration: '6 часов',
    focus: 'убрать люфт руля, стуки и неуверенную реакцию автомобиля на маневры',
    id: 'svc-steering-rack',
    outcome: 'руль становится точнее, а управление снова остается предсказуемым на высокой скорости',
    partIds: ['brake-fluid', 'contact-cleaner'],
    price: 15600,
    slug: 'steering-rack',
    summary: 'Проверяем рейку, наконечники и гидравлическую часть рулевого управления.',
    title: 'Ремонт рулевой рейки',
    typeId: 'steering-repair',
  },
  {
    categoryId: 'maintenance',
    duration: '4 часа',
    focus: 'восстановить легкость вращения руля и убрать посторонние шумы насоса и магистралей',
    id: 'svc-power-steering',
    outcome: 'после работ рулевое усилие выравнивается, а система работает тише и стабильнее',
    partIds: ['brake-fluid', 'washer-fluid'],
    price: 9400,
    slug: 'power-steering',
    summary: 'Обслуживаем гидроусилитель или электроусилитель с проверкой давления и соединений.',
    title: 'Обслуживание усилителя рулевого управления',
    typeId: 'steering-repair',
  },
  {
    categoryId: 'maintenance',
    duration: '2 часа',
    focus: 'вовремя обновить ключевые расходники и не допустить накопления мелких неисправностей',
    id: 'svc-scheduled-basic',
    outcome: 'автомобиль остается в регламенте производителя, а история обслуживания становится прозрачной',
    partIds: ['engine-oil', 'air-filter', 'cabin-filter'],
    price: 5900,
    slug: 'scheduled-basic',
    summary: 'Базовое ТО с заменой масла, фильтров и проверкой технических жидкостей.',
    title: 'Базовое регламентное ТО',
    typeId: 'scheduled-maintenance',
  },
  {
    categoryId: 'maintenance',
    duration: '3 часа',
    focus: 'подготовить автомобиль к новому сезону и обновить расширенный комплект расходников',
    id: 'svc-scheduled-extended',
    outcome: 'после визита понятен следующий интервал обслуживания и меньше шансов на незапланированные остановки',
    partIds: ['engine-oil', 'coolant', 'brake-fluid', 'cabin-filter'],
    price: 8900,
    slug: 'scheduled-extended',
    summary: 'Расширенное ТО с проверкой тормозов, охлаждения и состояния приводных ремней.',
    title: 'Расширенное сезонное ТО',
    typeId: 'scheduled-maintenance',
  },
  {
    categoryId: 'maintenance',
    duration: '5 часов',
    focus: 'устранить проблемы в проводке, освещении и работе исполнительных механизмов',
    id: 'svc-electrics-basic',
    outcome: 'электроцепи работают стабильно, а повторные ошибки не возвращаются после первой же поездки',
    partIds: ['battery', 'contact-cleaner'],
    price: 7800,
    slug: 'electrics-basic',
    summary: 'Локализуем неисправности в проводке и ремонтируем проблемные цепи без полной разборки салона.',
    title: 'Ремонт проводки и электрических цепей',
    typeId: 'electrical-repair',
  },
  {
    categoryId: 'maintenance',
    duration: '4 часа',
    focus: 'восстановить работу генератора, стартера и цепей питания перед зимним сезоном',
    id: 'svc-electrics-charging',
    outcome: 'автомобиль увереннее запускается, а система зарядки работает без скачков напряжения',
    partIds: ['battery', 'contact-cleaner'],
    price: 8600,
    slug: 'electrics-charging',
    summary: 'Проверяем узлы запуска и зарядки, чтобы исключить проблемы с пуском и просадкой напряжения.',
    title: 'Обслуживание системы запуска и зарядки',
    typeId: 'electrical-repair',
  },
  {
    categoryId: 'maintenance',
    duration: '90 минут',
    focus: 'обновить рабочие жидкости и фильтры без потери времени на отдельные визиты по каждой позиции',
    id: 'svc-fluids-standard',
    outcome: 'двигатель, тормоза и климат работают стабильнее, а все ключевые расходники обновлены за одно посещение',
    partIds: ['engine-oil', 'brake-fluid', 'air-filter', 'cabin-filter'],
    price: 6400,
    slug: 'fluids-standard',
    summary: 'Комплексная замена фильтров и рабочих жидкостей по стандартному регламенту.',
    title: 'Комплексная замена фильтров и жидкостей',
    typeId: 'fluids-filters',
  },
  {
    categoryId: 'maintenance',
    duration: '2 часа',
    focus: 'обслужить автомобиль перед трассой, жарой или холодами и снизить риск отказов в дороге',
    id: 'svc-fluids-trip',
    outcome: 'перед поездкой понятно, что с автомобилем все в порядке и основные жидкости приведены к норме',
    partIds: ['engine-oil', 'coolant', 'washer-fluid'],
    price: 7200,
    slug: 'fluids-trip',
    summary: 'Подготовка к сезону и дальней поездке с обновлением критичных расходников.',
    title: 'Сезонное обслуживание жидкостей',
    typeId: 'fluids-filters',
  },
  {
    categoryId: 'equipment',
    duration: '6 часов',
    focus: 'защитить автомобиль от угона и настроить понятные сценарии ежедневного использования',
    id: 'svc-alarm-install',
    outcome: 'система работает предсказуемо, а владелец получает понятное управление и обратную связь',
    partIds: ['battery', 'contact-cleaner'],
    price: 14900,
    slug: 'alarm-install',
    summary: 'Устанавливаем современную охранную систему с настройкой брелока и мобильного доступа.',
    title: 'Установка охранной сигнализации',
    typeId: 'alarms',
  },
  {
    categoryId: 'equipment',
    duration: '4 часа',
    focus: 'обновить существующую сигнализацию, убрать ложные срабатывания и добавить удобные функции',
    id: 'svc-alarm-upgrade',
    outcome: 'охрана становится надежнее, а ежедневное использование автомобиля остается комфортным',
    partIds: ['battery', 'contact-cleaner'],
    price: 9800,
    slug: 'alarm-upgrade',
    summary: 'Диагностика и модернизация уже установленной сигнализации без полной замены комплекта.',
    title: 'Модернизация сигнализации',
    typeId: 'alarms',
  },
  {
    categoryId: 'equipment',
    duration: '3 часа',
    focus: 'сделать парковку в городе спокойнее и сократить риск мелких касаний бамперов',
    id: 'svc-parking-sensors-install',
    outcome: 'маневры задним ходом становятся понятнее, а парковка в тесных местах занимает меньше времени',
    partIds: ['contact-cleaner', 'washer-fluid'],
    price: 7900,
    slug: 'parking-sensors-install',
    summary: 'Устанавливаем передние и задние парктроники с аккуратной интеграцией в кузов.',
    title: 'Установка парктроников',
    typeId: 'parking-sensors',
  },
  {
    categoryId: 'equipment',
    duration: '2 часа',
    focus: 'починить неработающие датчики и вернуть точное предупреждение при парковке',
    id: 'svc-parking-sensors-repair',
    outcome: 'система снова корректно определяет препятствия и не раздражает постоянными ложными сигналами',
    partIds: ['contact-cleaner', 'battery'],
    price: 4200,
    slug: 'parking-sensors-repair',
    summary: 'Находим неисправный датчик, проводку или блок и возвращаем системе корректную работу.',
    title: 'Ремонт парктроников',
    typeId: 'parking-sensors',
  },
  {
    categoryId: 'equipment',
    duration: '5 часов',
    focus: 'обновить мультимедиа без проблем с совместимостью, питанием и управлением с руля',
    id: 'svc-multimedia-install',
    outcome: 'после установки удобно пользоваться навигацией, камерой и аудио без кустарных доработок',
    partIds: ['battery', 'contact-cleaner'],
    price: 13200,
    slug: 'multimedia-install',
    summary: 'Подключаем головное устройство, камеру и микрофон с аккуратной интеграцией в салон.',
    title: 'Установка мультимедийной системы',
    typeId: 'multimedia',
  },
  {
    categoryId: 'equipment',
    duration: '3 часа',
    focus: 'исправить пропадающий звук, нестабильное питание и проблемы с подключением смартфона',
    id: 'svc-multimedia-repair',
    outcome: 'система работает стабильнее, а пользоваться навигацией и громкой связью снова удобно',
    partIds: ['contact-cleaner', 'battery'],
    price: 5600,
    slug: 'multimedia-repair',
    summary: 'Диагностируем и восстанавливаем штатную или нештатную мультимедиа без лишней замены модулей.',
    title: 'Ремонт мультимедийной системы',
    typeId: 'multimedia',
  },
  {
    categoryId: 'detailing',
    duration: '5 часов',
    focus: 'вернуть лаку глубину цвета и убрать заметные следы городской эксплуатации',
    id: 'svc-polishing-refresh',
    outcome: 'кузов выглядит свежо, а автомобиль производит более аккуратное впечатление даже без перекраски',
    partIds: ['foam-pink', 'protective-wax'],
    price: 11800,
    slug: 'polishing-refresh',
    summary: 'Освежающая полировка кузова для удаления мелкой паутины и помутнений.',
    title: 'Освежающая полировка кузова',
    typeId: 'polishing',
  },
  {
    categoryId: 'detailing',
    duration: '1 день',
    focus: 'убрать более глубокие следы эксплуатации и подготовить кузов под защитное покрытие',
    id: 'svc-polishing-deep',
    outcome: 'лак становится ровнее по отражению, а защитный состав ложится заметно качественнее',
    partIds: ['foam-pink', 'protective-wax'],
    price: 18600,
    slug: 'polishing-deep',
    summary: 'Глубокая многошаговая полировка кузова с проработкой сложных участков.',
    title: 'Глубокая восстановительная полировка',
    typeId: 'polishing',
  },
  {
    categoryId: 'detailing',
    duration: '6 часов',
    focus: 'очистить салон от пыли, пятен и запахов без перегрузки материалами и влагой',
    id: 'svc-dry-cleaning-basic',
    outcome: 'салон выглядит аккуратнее, а ежедневные поездки становятся приятнее и свежее',
    partIds: ['foam-pink', 'cabin-filter'],
    price: 9400,
    slug: 'dry-cleaning-basic',
    summary: 'Комплексная химчистка сидений, пола и пластика для повседневного восстановления салона.',
    title: 'Базовая химчистка салона',
    typeId: 'dry-cleaning',
  },
  {
    categoryId: 'detailing',
    duration: '1 день',
    focus: 'восстановить салон после длительной эксплуатации, детей, животных и сезонной грязи',
    id: 'svc-dry-cleaning-deep',
    outcome: 'после глубокой химчистки салон чище визуально и комфортнее по ощущениям и запаху',
    partIds: ['foam-pink', 'cabin-filter'],
    price: 14500,
    slug: 'dry-cleaning-deep',
    summary: 'Глубокая химчистка салона с проработкой потолка, багажника и труднодоступных зон.',
    title: 'Глубокая химчистка салона',
    typeId: 'dry-cleaning',
  },
  {
    categoryId: 'detailing',
    duration: '4 часа',
    focus: 'защитить кузов от воды, реагентов и частых моек без изменения заводского цвета',
    id: 'svc-coating-wax',
    outcome: 'покрытие помогает дольше удерживать блеск и упрощает дальнейший уход за автомобилем',
    partIds: ['protective-wax', 'foam-pink'],
    price: 7900,
    slug: 'coating-wax',
    summary: 'Наносим защитный воск после подготовки кузова и легкой очистки поверхности.',
    title: 'Нанесение защитного воска',
    typeId: 'protective-coatings',
  },
  {
    categoryId: 'detailing',
    duration: '8 часов',
    focus: 'максимально продлить внешний вид кузова и сократить влияние городской среды на лак',
    id: 'svc-coating-ceramic',
    outcome: 'автомобиль дольше сохраняет ухоженный вид, а последующие мойки становятся проще',
    partIds: ['protective-wax', 'foam-pink'],
    price: 22900,
    slug: 'coating-ceramic',
    summary: 'Подготовка кузова и нанесение керамического защитного покрытия.',
    title: 'Керамическое защитное покрытие кузова',
    typeId: 'protective-coatings',
  },
  {
    categoryId: 'tires',
    duration: '40 минут',
    focus: 'убрать вибрации на скорости и равномерно распределить нагрузку на колесо',
    id: 'svc-balancing-standard',
    outcome: 'автомобиль идет ровнее, а шины изнашиваются более предсказуемо и спокойно',
    partIds: ['tire-r16', 'disc-marseille'],
    price: 1800,
    slug: 'balancing-standard',
    summary: 'Балансируем комплект колес после переобувки, ремонта или сезонного хранения.',
    title: 'Балансировка колес',
    typeId: 'balancing',
  },
  {
    categoryId: 'tires',
    duration: '60 минут',
    focus: 'проверить геометрию дисков и исключить скрытые причины вибраций после ударов',
    id: 'svc-balancing-precision',
    outcome: 'видно, какие проблемы связаны именно с колесом, а какие требуют отдельного ремонта подвески',
    partIds: ['tire-r16', 'disc-marseille'],
    price: 2500,
    slug: 'balancing-precision',
    summary: 'Точная балансировка с дополнительной проверкой биения колеса и состояния диска.',
    title: 'Точная балансировка и проверка биения',
    typeId: 'balancing',
  },
  {
    categoryId: 'tires',
    duration: '70 минут',
    focus: 'быстро и аккуратно переобуть автомобиль перед сезоном без повреждения дисков и датчиков',
    id: 'svc-seasonal-change-standard',
    outcome: 'колеса готовы к сезону, а водитель экономит время на отдельной балансировке и проверке давления',
    partIds: ['tire-r16', 'washer-fluid'],
    price: 3200,
    slug: 'seasonal-change-standard',
    summary: 'Снимаем, устанавливаем и балансируем комплект колес в одном визите.',
    title: 'Сезонная замена колес',
    typeId: 'seasonal-change',
  },
  {
    categoryId: 'tires',
    duration: '90 минут',
    focus: 'подготовить автомобиль к сезону вместе с мойкой колес и проверкой состояния резины',
    id: 'svc-seasonal-change-storage',
    outcome: 'после визита понятно, на сколько еще хватит комплекта и что стоит докупить заранее',
    partIds: ['tire-r16', 'disc-marseille'],
    price: 4100,
    slug: 'seasonal-change-storage',
    summary: 'Расширенная сезонная замена с оценкой износа резины и рекомендациями по комплекту.',
    title: 'Сезонная замена с диагностикой комплекта',
    typeId: 'seasonal-change',
  },
  {
    categoryId: 'tires',
    duration: '35 минут',
    focus: 'оперативно устранить прокол и вернуть колесо в работу без потери лишнего времени',
    id: 'svc-tire-repair-puncture',
    outcome: 'шина снова держит давление, а риск внезапной потери воздуха снижается',
    partIds: ['sealant-kit', 'tire-r16'],
    price: 1400,
    slug: 'tire-repair-puncture',
    summary: 'Ремонтируем стандартные проколы и проверяем колесо на повторные утечки.',
    title: 'Ремонт прокола шины',
    typeId: 'tire-repair',
  },
  {
    categoryId: 'tires',
    duration: '50 минут',
    focus: 'оценить повреждение боковины и подобрать безопасное решение для дальнейшей эксплуатации',
    id: 'svc-tire-repair-sidewall',
    outcome: 'водитель понимает, подлежит ли шина ремонту или комплект уже требует замены',
    partIds: ['sealant-kit', 'tire-r16'],
    price: 2100,
    slug: 'tire-repair-sidewall',
    summary: 'Диагностика и локальный ремонт сложных повреждений шины, если это допустимо по безопасности.',
    title: 'Диагностика и ремонт повреждения шины',
    typeId: 'tire-repair',
  },
];

const categoryById = new Map<string, CatalogCategory>(catalogCategories.map((category) => [category.id, category]));
const partById = new Map<string, CatalogPart>(catalogParts.map((part) => [part.id, part]));

function getCategory(categoryId: string): CatalogCategory {
  const category = categoryById.get(categoryId);
  if (!category) {
    throw new Error(`Unknown category: ${categoryId}`);
  }

  return category;
}

function getTypeTitle(categoryId: string, typeId: string): string {
  const category = getCategory(categoryId);
  const type = category.types.find((item) => item.id === typeId);

  if (!type) {
    throw new Error(`Unknown service type: ${typeId}`);
  }

  return type.title;
}

function getPart(partId: string): CatalogPart {
  const part = partById.get(partId);
  if (!part) {
    throw new Error(`Unknown part: ${partId}`);
  }

  return part;
}

function buildDescription(seed: ServiceSeed): string[] {
  return [
    `${seed.title} помогает ${seed.focus}. Перед началом работ мастер фиксирует исходное состояние автомобиля, уточняет условия эксплуатации и сверяет результат с симптомами, которые замечает владелец.`,
    `Во время обслуживания мы работаем по понятному сценарию и не перегружаем клиента лишними заменами. В итоге ${seed.outcome}, а вместе с работой можно сразу подобрать нужные расходники и детали.`,
  ];
}

function toCatalogListItem(seed: ServiceSeed): CatalogListItem {
  return {
    categoryId: seed.categoryId,
    categoryTitle: getCategory(seed.categoryId).title,
    duration: seed.duration,
    icon: 'CameraOff',
    id: seed.id,
    image: null,
    price: seed.price,
    slug: seed.slug,
    summary: seed.summary,
    title: seed.title,
    typeId: seed.typeId,
    typeTitle: getTypeTitle(seed.categoryId, seed.typeId),
  };
}

const catalogItems = serviceSeeds.map(toCatalogListItem);
const serviceSeedBySlug = new Map<string, ServiceSeed>(serviceSeeds.map((service) => [service.slug, service]));

export const homeProducts: HomeProduct[] = [
  {
    accent: 'battery',
    category: 'Аккумулятор',
    icon: 'BatteryCharging',
    image: '/assets/product-battery.png',
    name: 'АКБ Mercedes-Benz A001982820826',
    price: 35510,
    rating: '4,7',
  },
  {
    accent: 'tire',
    category: 'Шины',
    icon: 'CircleDot',
    image: '/assets/product-tire.png',
    name: 'Автошина R16 205/55 Tunga Zodiak 2 PS-7',
    price: 3680,
    rating: '4,9',
  },
  {
    accent: 'foam',
    category: 'Уход за автомобилем',
    icon: 'SprayCan',
    image: '/assets/product-foam.png',
    name: 'Активная пена Active Foam Pink, 1 л',
    price: 460,
    rating: '4,4',
  },
  {
    accent: 'disc',
    category: 'Диски',
    icon: 'Disc3',
    image: '/assets/product-disc.png',
    name: 'Диск СКАД Marseille R17x7 Almaz',
    price: 10120,
    rating: '5,0',
  },
];

export const reviews: Review[] = [
  {
    avatar: '/assets/review-andrey.png',
    initials: 'АС',
    name: 'Андрей С.',
    text: 'Отличный сервис: быстро нашли причину вибрации, согласовали работы и ничего лишнего не навязали.',
  },
  {
    avatar: '/assets/review-elena.png',
    initials: 'ЕВ',
    name: 'Елена В.',
    text: 'Понравилось, что по каждой услуге объяснили, зачем она нужна и какие детали лучше взять сразу.',
  },
  {
    avatar: '/assets/review-igor.png',
    initials: 'ИМ',
    name: 'Игорь М.',
    text: 'Делал ТО и шиномонтаж в одном месте. Все выдали вовремя, машина поехала заметно спокойнее.',
  },
];

export function getServicesCatalog(): ServicesCatalogResponse {
  return {
    categories: catalogCategories,
    items: catalogItems,
  };
}

export function getServiceDetail(slug: string): null | ServiceDetail {
  const seed = serviceSeedBySlug.get(slug);

  if (!seed) {
    return null;
  }

  const base = toCatalogListItem(seed);

  return {
    ...base,
    description: buildDescription(seed),
    parts: seed.partIds.map(getPart),
  };
}
