const staticEntries = [
  {
    badge: 'Раздел',
    description: 'Кратко о компании, формате работы и преимуществах сервиса.',
    id: 'home-about',
    keywords: 'главная о нас компания команда сервис',
    route: { path: '/', hash: '#about' },
    title: 'О нас',
  },
  {
    badge: 'Страница',
    description: 'Каталог направлений, типов услуг и карточек обслуживания.',
    id: 'catalog-services',
    keywords: 'услуги каталог сервис диагностика ремонт детейлинг шиномонтаж',
    route: { path: '/services' },
    title: 'Каталог услуг',
  },
  {
    badge: 'Раздел',
    description: 'Отзывы клиентов о работе сервиса и качестве обслуживания.',
    id: 'home-reviews',
    keywords: 'главная отзывы мнение клиенты',
    route: { path: '/', hash: '#reviews' },
    title: 'Отзывы клиентов',
  },
  {
    badge: 'Раздел',
    description: 'Контакты сервиса, адрес, телефон и каналы связи.',
    id: 'home-contacts',
    keywords: 'главная контакты адрес телефон почта',
    route: { path: '/', hash: '#contacts' },
    title: 'Контакты',
  },
  {
    badge: 'Страница',
    description: 'Текущий состав заказа из услуг и деталей.',
    id: 'cart',
    keywords: 'корзина заказ товары детали услуги',
    route: { path: '/cart' },
    title: 'Корзина',
  },
  {
    badge: 'Страница',
    description: 'Оформление заказа, данные клиента, получение и оплата.',
    id: 'checkout',
    keywords: 'оформление заказа checkout доставка получение оплата',
    route: { path: '/checkout' },
    title: 'Оформление заказа',
  },
  {
    badge: 'Страница',
    description: 'История оформленных заказов, состав позиций и итоговые суммы.',
    id: 'orders',
    keywords: 'мои заказы история заказов покупки оформление',
    route: { path: '/orders' },
    title: 'Мои заказы',
  },
  {
    badge: 'Страница',
    description: 'Вход в личный кабинет клиента.',
    id: 'login',
    keywords: 'вход авторизация аккаунт',
    route: { path: '/login' },
    title: 'Вход',
  },
  {
    badge: 'Страница',
    description: 'Регистрация нового пользователя в сервисе.',
    id: 'register',
    keywords: 'регистрация новый аккаунт профиль',
    route: { path: '/register' },
    title: 'Регистрация',
  },
];

function normalize(text) {
  return String(text || '').toLowerCase().trim();
}

function scoreEntry(entry, tokens) {
  const title = normalize(entry.title);
  const description = normalize(entry.description);
  const keywords = normalize(entry.keywords);

  return tokens.reduce((score, token) => {
    let nextScore = score;

    if (title.startsWith(token)) nextScore += 8;
    if (title.includes(token)) nextScore += 5;
    if (keywords.includes(token)) nextScore += 3;
    if (description.includes(token)) nextScore += 2;

    return nextScore;
  }, 0);
}

export function buildSiteSearchEntries(services = []) {
  const serviceEntries = services.map((item) => ({
    badge: item.typeTitle || 'Услуга',
    description: item.summary,
    id: `service-${item.id}`,
    keywords: [item.categoryTitle, item.typeTitle, item.title, item.summary].filter(Boolean).join(' '),
    route: { name: 'service-detail', params: { slug: item.slug } },
    title: item.title,
  }));

  return [...staticEntries, ...serviceEntries];
}

export function searchSiteEntries(entries, query, limit = 8) {
  const normalizedQuery = normalize(query);

  if (!normalizedQuery) {
    return [];
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

  return entries
    .map((entry) => ({
      ...entry,
      score: scoreEntry(entry, tokens),
    }))
    .filter((entry) => {
      const haystack = normalize(`${entry.title} ${entry.description} ${entry.keywords}`);
      return tokens.every((token) => haystack.includes(token));
    })
    .sort((left, right) => right.score - left.score || left.title.localeCompare(right.title, 'ru'))
    .slice(0, limit);
}
