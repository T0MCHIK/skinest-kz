// Skinest Rail Kazakhstan — service tabs, catalogue interactions and motion
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const serviceContent = {
  sales: {
    number: '01 / 06',
    title: 'Продажа и аренда грузового и тягового железнодорожного подвижного состава',
    image: 'https://www.skinest.kz/uploads/images/titulinis/2_ru.jpg',
    alt: 'Грузовые железнодорожные вагоны',
    lead: 'Одно из приоритетных направлений деятельности ТОО «Скинест Рейл Казахстан» — продажа и сдача в аренду вагонов.',
    paragraphs: [
      'Многолетний опыт работы, партнёрство с вагоностроительными заводами и производителями вагонов позволяют предложить вагоны любого типа на привлекательных и доступных условиях. В основу нашей работы входит индивидуальный подход к каждому клиенту, что позволяет подобрать оптимальное решение и гарантировать качество и надёжность услуг.',
      'Аренда вагонов — экономически выгодная и развитая услуга. Наши специалисты внимательно следят за техническим состоянием вагонов, проводят регулярное обслуживание и ремонт. Вагоны могут направляться в страны СНГ, Ближнего и Дальнего зарубежья.'
    ],
    listTitle: 'Типы предлагаемых вагонов',
    items: ['Нефтебензиновые и газовые железнодорожные цистерны', 'Крытые вагоны', 'Полувагоны', 'Платформы', 'Вагоны-хопперы']
  },
  spares: {
    number: '02 / 06',
    title: 'Запчасти для грузового и тягового железнодорожного подвижного состава',
    image: 'https://www.skinest.kz/uploads/images/titulinis/5_ru.jpg',
    alt: 'Железнодорожный подвижной состав и комплектующие',
    lead: 'ТОО «Скинест Рейл Казахстан» предоставляет комплексные услуги по обслуживанию грузового и тягового железнодорожного подвижного состава.',
    paragraphs: [
      'Одна из основных сфер нашей деятельности — поставка запчастей для железнодорожного транспорта. Мы можем поставить более 7 500 наименований запасных частей, необходимых для ремонта железнодорожного подвижного состава.',
      'Наши долговременные связи с надёжными поставщиками и постоянные запасы на складе помогают своевременно исполнять обязательства и поставлять необходимые комплектующие по конкурентным ценам.'
    ],
    groups: [
      {title: 'Запчасти для локомотивов', items: ['Магистральные тепловозы: 2ТЭ10, М62, ТЭП70, 2ТЭ116, БР232, 2М62 и другие', 'Маневровые тепловозы: ТЭМ, ЧМЭ, ТГМ и другие', 'Электропоезда: ЭР-2, ЭР-9 и другие']},
      {title: 'Запчасти для вагонов', items: ['Товарные вагоны: крытые вагоны, полувагоны, цистерны, зерновозы, цементовозы, минераловозы', 'Пассажирские вагоны: вагоны-рестораны, купейные, двухъярусные, почтовые и багажные вагоны']}
    ]
  },
  repair: {
    number: '03 / 06',
    title: 'Ремонт грузового и тягового железнодорожного подвижного состава',
    image: 'https://www.skinest.kz/uploads/images/titulinis/3_ru.jpg',
    alt: 'Ремонт железнодорожного локомотива',
    lead: 'Предлагаем решения для ремонта и модернизации любого железнодорожного подвижного состава — от консультаций и осмотра до капитального ремонта.',
    paragraphs: [
      'Поможем отремонтировать вагоны, тепловозы, электропоезда, дизель-поезда, тяговые двигатели, главные генераторы, колёсные пары, а также прочие узлы и агрегаты.',
      'При необходимости предложим модернизацию тягового подвижного состава с применением современных технологических решений. Каждому клиенту — индивидуальное предложение и особое внимание.'
    ]
  },
  infrastructure: {
    number: '04 / 06',
    title: 'Материалы для железнодорожной инфраструктуры',
    image: 'https://www.skinest.kz/uploads/images/titulinis/4_ru.jpg',
    alt: 'Материалы железнодорожного пути',
    lead: 'Поставка различных материалов для верхнего строения железнодорожного пути.',
    paragraphs: [
      'Предлагаем магистральные и трамвайные рельсы, рельсы подкрановых путей, стрелки и запчасти к ним, железобетонные, деревянные и стальные шпалы, крепления различных видов, изоляцию и множество других деталей.',
      'Работаем с частными и государственными, малыми и крупными предприятиями, участвуем в общественных закупках, посещаем выставки, изучаем железнодорожный рынок и следим за появлением новых технологий.',
      'Каждому клиенту предлагается индивидуальное и профессиональное решение. Надёжность, стабильность и поиск новых партнёров обеспечивают подходящие решения для бизнеса в кратчайшие сроки.'
    ]
  },
  track: {
    number: '05 / 06',
    title: 'Укладка и ремонт железнодорожных путей',
    image: 'https://www.skinest.kz/uploads/images/titulinis/6_ru.jpg',
    alt: 'Строительство и ремонт железнодорожного пути',
    lead: 'ТОО «Скинест Рейл Казахстан», в составе концерна AS Skinest Rail, предлагает услуги по укладке и ремонту железнодорожных путей.',
    paragraphs: [
      'В концерне внедрена система менеджмента качества, сертифицированная по требованиям LST EN 9001:2001 для оптовой торговли железнодорожным транспортом и запчастями, материалами верхнего строения пути, укладки, ремонта и обслуживания путей, а также проектирования железных дорог.',
      'Предприятия AS Skinest Rail предоставляют услуги управляющим общественной железнодорожной инфраструктурой и частным предприятиям в странах СНГ и Европы.',
      'Опыт работы, технические и финансовые возможности, а также применение передовых технологий позволяют выполнять и управлять проектами по строительству, ремонту и обслуживанию железных дорог.'
    ]
  },
  other: {
    number: '06 / 06',
    title: 'Прочие услуги',
    image: 'https://www.skinest.kz/uploads/images/titulinis/1_ru.jpg',
    alt: 'Железнодорожная инфраструктура',
    lead: 'Дополнительные услуги для предприятий железнодорожной отрасли.',
    paragraphs: ['Выберите нужное направление, чтобы посмотреть подробное описание работ и услуг.'],
    subservices: [
      ['registration', 'Регистрация подвижного состава'],
      ['track-reconstruction', 'Укладка, реконструкция, ремонт и демонтаж путей и сооружений'],
      ['track-maintenance', 'Техническое обслуживание путей и сооружений, консультирование'],
      ['track-design', 'Проектирование железнодорожных путей и сооружений'],
      ['other-work', 'Другие работы']
    ]
  },
  registration: {
    number: 'ДОПОЛНИТЕЛЬНАЯ УСЛУГА',
    title: 'Регистрация подвижного состава',
    image: 'https://www.skinest.kz/uploads/images/titulinis/2_ru.jpg',
    alt: 'Железнодорожный подвижной состав',
    lead: 'Услуга по регистрации железнодорожного подвижного состава для предприятий, приобретающих данный вид транспорта.',
    paragraphs: ['Регистрация проводится в соответствии с правилами и положениями регистрации железнодорожного подвижного состава Республики Казахстан.'],
    listTitle: 'Регистрируем следующие виды подвижного состава',
    items: ['Вагоны различных видов', 'Локомотивы', 'Вагоны-тягачи']
  },
  'track-reconstruction': {
    number: 'ДОПОЛНИТЕЛЬНАЯ УСЛУГА',
    title: 'Укладка, реконструкция, ремонт и демонтаж железнодорожных путей и сооружений',
    image: 'https://www.skinest.kz/uploads/images/titulinis/6_ru.jpg',
    alt: 'Работы на железнодорожном пути',
    lead: 'Комплекс работ по строительству, переустройству и восстановлению железнодорожных путей и сооружений.',
    listTitle: 'Виды работ',
    items: ['Укладка железнодорожных путей на промежуточных и станционных путях', 'Укладка стрелочных переводов', 'Укладка и замена рельсов', 'Ремонт железнодорожных путей', 'Замена шпал и стрелочных брусьев', 'Замена отдельных деталей верхнего строения пути', 'Оборудование переездов резиновыми композитными плитами', 'Оборудование пешеходных переходов', 'Установка вагонных железнодорожных весов', 'Установка лебёдок для маневрирования вагонов', 'Оборудование перронов, путепроводов и водоотводов', 'Демонтаж железнодорожных путей и сооружений']
  },
  'track-maintenance': {
    number: 'ДОПОЛНИТЕЛЬНАЯ УСЛУГА',
    title: 'Техническое обслуживание железнодорожных путей и сооружений, консультирование',
    image: 'https://www.skinest.kz/uploads/images/titulinis/3_ru.jpg',
    alt: 'Техническое обслуживание железнодорожной инфраструктуры',
    lead: 'Техническое сопровождение железнодорожных путей и сооружений, а также профессиональное консультирование.',
    listTitle: 'Виды работ',
    items: ['Техническое обслуживание подъездных железнодорожных путей и сооружений', 'Осмотр железнодорожных путей и подготовка отчётов', 'Подготовка и заполнение журналов и паспортов технического осмотра сооружений', 'Организация и управление строительными и ремонтными работами', 'Всестороннее техническое консультирование']
  },
  'track-design': {
    number: 'ДОПОЛНИТЕЛЬНАЯ УСЛУГА',
    title: 'Проектирование железнодорожных путей и сооружений',
    image: 'https://www.skinest.kz/uploads/images/titulinis/4_ru.jpg',
    alt: 'Железнодорожная инфраструктура',
    lead: 'Подготовка проектной документации и технических решений для железнодорожной инфраструктуры.',
    listTitle: 'Виды работ',
    items: ['Подготовка и согласование технических и рабочих проектов', 'Геодезические измерения', 'Подготовка исполнительной документации', 'Разработка технологий']
  },
  'other-work': {
    number: 'ДОПОЛНИТЕЛЬНАЯ УСЛУГА',
    title: 'Другие работы',
    image: 'https://www.skinest.kz/uploads/images/titulinis/1_ru.jpg',
    alt: 'Железнодорожные работы',
    lead: 'Дополнительные работы для железнодорожных предприятий.',
    listTitle: 'Виды работ',
    items: ['Монтаж, ремонт и обслуживание подкрановых путей', 'Загрузка рельсов в железнодорожные вагоны и их крепление', 'Резка рельсов и сверление отверстий', 'Аренда экскаваторов с железнодорожной ходовой частью', 'Аренда средств малой механизации на железной дороге']
  }
};

const servicePanel = document.getElementById('service-details');
const serviceCards = [...document.querySelectorAll('[data-service-tab]')];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

function renderService(serviceId) {
  const item = serviceContent[serviceId];
  if (!item || !servicePanel) return;

  const paragraphs = (item.paragraphs || []).map(text => `<p>${escapeHtml(text)}</p>`).join('');
  const list = item.items?.length
    ? `<h4>${escapeHtml(item.listTitle || 'Основные направления')}</h4><ul>${item.items.map(value => `<li>${escapeHtml(value)}</li>`).join('')}</ul>`
    : '';
  const groups = item.groups?.length
    ? item.groups.map(group => `<h4>${escapeHtml(group.title)}</h4><ul>${group.items.map(value => `<li>${escapeHtml(value)}</li>`).join('')}</ul>`).join('')
    : '';
  const subservices = item.subservices?.length
    ? `<div class="service-subservices">${item.subservices.map(([id, label], index) => `<button type="button" data-open-service="${id}"><span>0${index + 1}</span>${escapeHtml(label)} <b>↗</b></button>`).join('')}</div>`
    : '';
  const backButton = ['registration', 'track-reconstruction', 'track-maintenance', 'track-design', 'other-work'].includes(serviceId)
    ? '<button class="service-back" type="button" data-open-service="other">← Назад к прочим услугам</button>'
    : '';

  serviceCards.forEach(card => {
    const active = card.dataset.serviceTab === serviceId;
    card.classList.toggle('is-active', active);
    card.setAttribute('aria-expanded', String(active));
  });

  servicePanel.innerHTML = `
    <div class="service-details-media"><img src="${item.image}" alt="${escapeHtml(item.alt)}" loading="eager"></div>
    <div class="service-details-copy">
      <button class="service-close" type="button" aria-label="Закрыть раздел">×</button>
      ${backButton}
      <div class="eyebrow">${escapeHtml(item.number)}</div>
      <h3>${escapeHtml(item.title)}</h3>
      <p class="lead">${escapeHtml(item.lead)}</p>
      ${paragraphs}${groups}${list}${subservices}
    </div>`;

  servicePanel.hidden = false;
  servicePanel.classList.remove('is-visible');
  void servicePanel.offsetWidth;
  servicePanel.classList.add('is-visible');
  servicePanel.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'nearest'
  });
}

function closeService() {
  if (!servicePanel || servicePanel.hidden) return;
  servicePanel.classList.remove('is-visible');
  servicePanel.hidden = true;
  serviceCards.forEach(card => {
    card.classList.remove('is-active');
    card.setAttribute('aria-expanded', 'false');
  });
}

document.addEventListener('click', event => {
  if (event.target.closest('.service-close')) {
    closeService();
    return;
  }

  const serviceLink = event.target.closest('[data-open-service]');
  if (serviceLink) {
    event.preventDefault();
    renderService(serviceLink.dataset.openService);
    document.querySelector('.nav-dropdown')?.removeAttribute('open');
    nav?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    return;
  }

  const card = event.target.closest('[data-service-tab]');
  if (card && !event.target.closest('a, button')) renderService(card.dataset.serviceTab);
});

serviceCards.forEach(card => {
  card.addEventListener('keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target === card) {
      event.preventDefault();
      renderService(card.dataset.serviceTab);
    }
  });
});

// Product category tabs.
const productContent = {
  locomotive: {
    label: 'КАТЕГОРИЯ 01', title: 'Запчасти для локомотивов',
    text: 'Запасные части для магистральных тепловозов 2ТЭ10, М62, ТЭП70, 2ТЭ116, БР232, 2М62, а также маневровых тепловозов серий ТЭМ, ЧМЭ, ТГМ и других.',
    image: 'https://www.skinest.kz/uploads/images/titulinis/5_ru.jpg'
  },
  electric: {
    label: 'КАТЕГОРИЯ 02', title: 'Запчасти для электропоездов',
    text: 'Комплектующие для электропоездов серий ЭР-2, ЭР-9 и других. Состав необходимых деталей можно уточнить по запросу.',
    image: 'https://www.skinest.kz/uploads/images/titulinis/3_ru.jpg'
  },
  freight: {
    label: 'КАТЕГОРИЯ 03', title: 'Запчасти для грузовых вагонов',
    text: 'Запасные части для крытых вагонов, полувагонов, вагонов-цистерн, зерновозов, цементовозов, минераловозов и других типов грузовых вагонов.',
    image: 'https://www.skinest.kz/uploads/images/titulinis/2_ru.jpg'
  },
  passenger: {
    label: 'КАТЕГОРИЯ 04', title: 'Запчасти для пассажирских вагонов',
    text: 'Комплектующие для вагонов открытого типа, вагонов-ресторанов, купейных и двухъярусных вагонов, почтовых и багажных вагонов.',
    image: 'https://www.skinest.kz/uploads/images/titulinis/4_ru.jpg'
  }
};

const productDetail = document.querySelector('.product-detail');
document.querySelectorAll('.product-row').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.product-row').forEach(row => row.classList.remove('active'));
    button.classList.add('active');
    const item = productContent[button.dataset.product];
    if (!item || !productDetail) return;
    productDetail.querySelector('.detail-label').textContent = item.label;
    productDetail.querySelector('h3').textContent = item.title;
    productDetail.querySelector('p').textContent = item.text;
    const image = productDetail.querySelector('.product-detail-image');
    if (image) {
      image.src = item.image;
      image.alt = item.title;
    }
  });
});

// Contact form opens a prepared email. Actual delivery requires a server-side mail service.
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const data = new FormData(contactForm);
  const subject = encodeURIComponent('Запрос с сайта Skinest Rail Kazakhstan');
  const body = encodeURIComponent(
    `Имя: ${data.get('name')}\nEmail: ${data.get('email')}\nТелефон: ${data.get('phone') || 'не указан'}\n\nСообщение:\n${data.get('message') || 'не указано'}`
  );
  document.querySelector('.form-status').textContent = 'Открываем почтовую программу для отправки письма…';
  window.location.href = `mailto:denis.yefimov@skinest.kz?subject=${subject}&body=${body}`;
});

// Scroll reveal animation for sections and cards.
document.documentElement.classList.add('js-motion');
const revealSelectors = [
  '.intro-grid', '.stat', '.section-head', '.solution-card', '.products-intro',
  '.product-row', '.fleet-content', '.partners-inner', '.contact-left', '.person-card', '.contact-form'
];
const revealTargets = revealSelectors.flatMap(selector => [...document.querySelectorAll(selector)]);
revealTargets.forEach(element => element.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add('is-in'));
}
