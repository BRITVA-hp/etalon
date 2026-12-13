const calendarSeasons = {
  spring: {
    cards: [
      {
        title: 'март',
        image: 'img/calendar/img1.webp',
        items: [
          'Обрезка растений;',
          'Снятие укрытий с плохо зимующих растений;',
        ],
      },
      {
        title: 'Апрель',
        image: 'img/calendar/img2.webp',
        items: [
          'Обрезка растений, снятие укрытия с растений не зимующих, в нашей зоне без укрытия;',
          'Обработка лиственных по "спящим почкам" 3-х% раствором бордоской жидкости;',
          'Полив хвойных;',
          'Внесение минеральных удобрений на газон;',
          'Вычесывание газона;',
          'Профилактические мероприятия по защите растений от вредителей и болезней;',
          'Посадка новых растений',
        ],
      },
      {
        title: 'май',
        image: 'img/calendar/img3.webp',
        items: [
          'Обрезать кустарники, которые отцвели.',
          'Вычесать все сухие растительные остатки на газоне.',
          'Сделать аэрацию газона, лучше садовыми вилами на глубину 10–15 см.',
          'Удобрить газон азотными удобрениями.',
          'Внести азотные удобрения в почву в приствольные круги декоративных и плодовых культур. Правильно это делать на основании результатов анализа почвы.',
          'Тем, кто не успел приобрести и посадить недостающие на участке растения в апреле, май подходит для ...',
        ],
      },
    ],
  },
  summer: {
    cards: [
      {
        title: 'июнь',
        image: 'img/calendar/img1.webp',
        items: [
          'Обрезать кустарники, которые отцвели, например сирень;',
          'Провести нормировку молодых побегов у малины, оставив 8–10 самых лучших побегов на один погонный метр ряда;',
          'Регулярно следить за влажностью почвы, не допуская её иссушения в корнеобитаемом слое;',
          'Регулярно, после каждого полива, рыхлить или мульчировать почву;',
          'Проводить корневые подкормки цветущих растений и растений, нагруженных урожаем;',
        ],
      },
      {
        title: 'июль',
        image: 'img/calendar/img2.webp',
        items: [
          'В июле продолжаются работы по поддержанию оптимальной влажности почвы — поливы;',
          'Обязательно проводится рыхление;',
          'Борьба с сорными растениями, болезнями и вредителями;',
          'Сбор и переработка урожая;',
          'Удаление усов на грядках садовой земляники и закладка новых плантаций;',
          'Санитарная и декоративная обрезка кустарников',
          'Удаление отцветших и засохших цветков и ...',
        ],
      },
      {
        title: 'август',
        image: 'img/calendar/img3.webp',
        items: [
          'Рыхление;.',
          'Борьба с сорными растениями, болезнями и вредителями;',
          'Сбор и переработка урожая;',
          'Удаление усов на грядках садовой земляники и закладка новых плантаций;',
          'Санитарная и декоративная обрезка кустарников;',
          'Удаление отцветших и засохших цветков и соцветий с цветущих растений;',
          'Деление и пересадка многолетних растений;',
        ],
      },
    ],
  },
  autumn: {
    cards: [
      {
        title: 'сентябрь',
        image: 'img/calendar/img1.webp',
        items: [
          'Ограничить полив деревьев и кустарников, особенно активно растущих, кроме растений, высаженных в текущем вегетационном периоде;',
          'Сбор урожая;',
          'Черенкование смородины;',
          'Деление и пересадка травянистых многолетников;',
          'Выкопка гладиолусов в конце месяца;',
          'Снятие и уничтожение ловчих поясов;',
          'Аэрация, то есть прокалывание газона;',
        ],
      },
      {
        title: 'октябрь',
        image: 'img/calendar/img2.webp',
        items: [
          'Уборка растительных остатков: опавших листьев, неснятых и опавших плодов;',
          'Удаление сорных растений;',
          'Внесение органических удобрений в приствольные круги деревьев и кустарников, на площади будущего огорода или газона и в другие зоны;',
          'Влагозарядковый полив. Необходимо, чтобы почва напиталась влагой на глубину 1,5–1,7 м;',
          'Мульчирование приствольных кругов всех растений;',
          'Подготовка роз и других укрывных растений к зиме;',
          'Аэрация, то есть прокалывание газона;',
        ],
      },
      {
        title: 'ноябрь',
        image: 'img/calendar/img3.webp',
        items: [
          'Обработка хвойных растений антииспарителем;',
          'Укрытие растений, не зимующих в нашей зоне без дополнительной защиты;',
          'Мероприятия по защите растений от мышевидных грызунов;',
          'Обматывание и связывание крон шпагатом или верёвкой у лиственных кустарников, скальных можжевельников и всех видов туй',
        ],
      },
    ],
  },
};

function createCalendarCard(card, index) {
  const slide = document.createElement('div');
  slide.className = 'calendar__card swiper-slide';
  slide.dataset.cardIndex = index;

  const title = document.createElement('div');
  title.className = 'calendar__card-title';
  title.textContent = card.title;

  const list = document.createElement('ul');
  list.className = 'calendar__card-list';

  card.items.forEach((text) => {
    const item = document.createElement('li');
    item.className = 'calendar__card-item';
    item.textContent = text;
    list.append(item);
  });

  const link = document.createElement('a');
  link.href = '#';
  link.className = 'calendar__card-link';

  const linkText = document.createElement('span');
  linkText.textContent = 'Подробнее';

  const arrow = document.createElement('img');
  arrow.src = 'img/calendar/arrow.svg';
  arrow.alt = 'arrow';

  link.append(linkText, arrow);

  const imageWrap = document.createElement('div');
  imageWrap.className = 'calendar__card-img';

  const image = document.createElement('img');
  image.src = card.image;
  image.alt = 'img';
  imageWrap.append(image);

  slide.append(title, list, link, imageWrap);

  return slide;
}

document.addEventListener('DOMContentLoaded', () => {
  const cardsRoot = document.querySelector('[data-calendar-cards]');
  const tabs = document.querySelectorAll('[data-calendar-tab]');

  if (!cardsRoot || !tabs.length || typeof Swiper === 'undefined') {
    return;
  }

  const field = cardsRoot.querySelector('.calendar__cards-field');
  const windowEl = cardsRoot.querySelector('.calendar__cards-window');
  let calendarSwiper = null;
  let cancelBlink = null;
  let currentSeason = '';
  let activeCardIndex = 0;

  const calendarSliderMedia = window.matchMedia('(min-width: 1200px)');

  function setActiveMonth(season, index) {
    document.querySelectorAll('.calendar__button-month--active').forEach((month) => {
      month.classList.remove('calendar__button-month--active');
    });

    if (index < 0) {
      return;
    }

    const months = document
      .querySelector(`[data-calendar-tab="${season}"]`)
      ?.querySelectorAll('.calendar__button-month');

    months?.[index]?.classList.add('calendar__button-month--active');
  }

  function destroySlider() {
    if (!calendarSwiper) {
      return;
    }

    calendarSwiper.destroy(true, true);
    calendarSwiper = null;
  }

  function cardIndex(card) {
    return Number(card.dataset.cardIndex);
  }

  function orderCards(activeIndex) {
    const cards = [...field.children];
    const count = cards.length;

    cards.sort((a, b) => {
      const aOffset = (cardIndex(a) - activeIndex + count) % count;
      const bOffset = (cardIndex(b) - activeIndex + count) % count;

      return aOffset - bOffset;
    });

    field.replaceChildren(...cards);
  }

  function restoreCardOrder() {
    const cards = [...field.children].sort((a, b) => cardIndex(a) - cardIndex(b));
    field.replaceChildren(...cards);
  }

  function syncInactiveCardHeight() {
    if (!calendarSliderMedia.matches) {
      field.style.height = '';
      return;
    }

    const activeCard = field.querySelector('.calendar__card--active');

    if (!activeCard) {
      field.style.height = '';
      return;
    }

    field.style.height = 'auto';
    field.style.height = `${activeCard.offsetHeight}px`;
  }

  function markActiveCard(index) {
    [...field.children].forEach((card) => {
      card.classList.toggle('calendar__card--active', cardIndex(card) === index);
    });

    activeCardIndex = index;
    syncInactiveCardHeight();
  }

  function createSlider(season) {
    calendarSwiper = new Swiper(windowEl, {
      initialSlide: activeCardIndex,
      slidesPerView: 1,
      spaceBetween: 20,
      autoHeight: true,
      on: {
        slideChange(swiper) {
          activeCardIndex = swiper.activeIndex;
          setActiveMonth(season, swiper.activeIndex);
        },
      },
    });

    activeCardIndex = calendarSwiper.activeIndex;
    setActiveMonth(season, activeCardIndex);
  }

  function syncSlider(season) {
    if (calendarSliderMedia.matches) {
      const index = calendarSwiper ? calendarSwiper.activeIndex : activeCardIndex;
      destroySlider();
      orderCards(index);
      markActiveCard(index);
      setActiveMonth(season, index);
      return;
    }

    field.style.height = '';

    field.querySelectorAll('.calendar__card--active').forEach((card) => {
      card.classList.remove('calendar__card--active');
    });

    restoreCardOrder();

    if (!calendarSwiper) {
      createSlider(season);
    }
  }

  function activateCard(index) {
    if (!calendarSliderMedia.matches || index === activeCardIndex) {
      return;
    }

    if (cancelBlink) {
      cancelBlink();
      cancelBlink = null;
    }

    cardsRoot.style.opacity = '0';
    orderCards(index);
    markActiveCard(index);
    setActiveMonth(currentSeason, index);
    cancelBlink = useAnimateBlink({ element: cardsRoot });
  }

  function renderSeason(season, animate) {
    const seasonData = calendarSeasons[season];

    if (!seasonData || season === currentSeason) {
      return;
    }

    if (cancelBlink) {
      cancelBlink();
      cancelBlink = null;
    }

    tabs.forEach((tab) => {
      tab.classList.toggle('calendar__button--active', tab.dataset.calendarTab === season);
    });

    cardsRoot.classList.remove('calendar__cards--spring', 'calendar__cards--summer', 'calendar__cards--autumn');
    cardsRoot.classList.add(`calendar__cards--${season}`);

    if (animate) {
      cardsRoot.style.opacity = '0';
    }

    if (calendarSwiper) {
      calendarSwiper.destroy(true, true);
      calendarSwiper = null;
    }

    activeCardIndex = 0;
    field.replaceChildren(...seasonData.cards.map(createCalendarCard));
    syncSlider(season);

    if (animate) {
      cancelBlink = useAnimateBlink({ element: cardsRoot });
    }

    currentSeason = season;
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      renderSeason(tab.dataset.calendarTab, true);
    });
  });

  field.addEventListener('click', (event) => {
    if (event.target.closest('.calendar__card-link')) {
      return;
    }

    const card = event.target.closest('.calendar__card');

    if (!card || !field.contains(card)) {
      return;
    }

    activateCard(cardIndex(card));
  });

  calendarSliderMedia.addEventListener('change', () => {
    if (currentSeason) {
      syncSlider(currentSeason);
    }
  });

  window.addEventListener('resize', () => {
    if (calendarSliderMedia.matches) {
      syncInactiveCardHeight();
    }
  });

  renderSeason('spring', false);
});
