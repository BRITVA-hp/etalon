document.addEventListener('DOMContentLoaded', () => {
  if (typeof Swiper === 'undefined') {
    return;
  }

  const monthsEl = document.querySelector('.calendar__months');
  const monthsWindowEl = monthsEl && monthsEl.querySelector('.calendar__months-window');
  const monthsDesktopMq = window.matchMedia('(min-width: 1440px)');
  let monthsSwiper = null;

  function destroyMonthsSwiper() {
    if (!monthsSwiper) {
      return;
    }

    monthsSwiper.destroy(true, true);
    monthsSwiper = null;
  }

  function initMonthsSwiper() {
    if (!monthsWindowEl || monthsSwiper || monthsDesktopMq.matches) {
      return;
    }

    const activeIndex = [...monthsWindowEl.querySelectorAll('.calendar__months-item')]
      .findIndex((item) => item.classList.contains('calendar__months-item--active'));

    monthsSwiper = new Swiper(monthsWindowEl, {
      slidesPerView: 'auto',
      spaceBetween: 10,
      freeMode: true,
      grabCursor: true,
      watchOverflow: true,
      mousewheel: {
        forceToAxis: true,
        releaseOnEdges: true,
      },
      navigation: {
        prevEl: monthsEl.querySelector('.calendar__months-arrow--prev'),
        nextEl: monthsEl.querySelector('.calendar__months-arrow--next'),
        disabledClass: 'calendar__months-arrow--disabled',
      },
    });

    if (activeIndex > 0) {
      monthsSwiper.slideTo(activeIndex, 0);
    }
  }

  function syncMonthsSwiper() {
    if (monthsDesktopMq.matches) {
      destroyMonthsSwiper();
      return;
    }

    initMonthsSwiper();
  }

  if (monthsWindowEl) {
    syncMonthsSwiper();
    monthsDesktopMq.addEventListener('change', syncMonthsSwiper);
  }

  const cardsEl = document.querySelector('.calendar__cards');
  const windowEl = cardsEl && cardsEl.querySelector('.calendar__cards-window');

  if (!windowEl) {
    return;
  }

  new Swiper(windowEl, {
    slidesPerView: 'auto',
    spaceBetween: 20,
    loop: true,
    freeMode: true,
    grabCursor: true,
    mousewheel: {
      forceToAxis: true,
    },
    navigation: {
      prevEl: cardsEl.querySelector('.calendar__cards-arrow--left'),
      nextEl: cardsEl.querySelector('.calendar__cards-arrow--right'),
      disabledClass: 'calendar__cards-arrow--disabled',
    },
    pagination: {
      el: cardsEl.querySelector('.calendar__cards-pagination'),
      clickable: true,
      bulletClass: 'calendar__cards-pagination-button',
      bulletActiveClass: 'calendar__cards-pagination-button--active',
      renderBullet(index, className) {
        return `<button type="button" class="${className}"></button>`;
      },
    },
    breakpoints: {
      1200: {
        slidesPerView: 3,
        spaceBetween: 20,
      }
    },
  });
});
