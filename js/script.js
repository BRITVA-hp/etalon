document.addEventListener('DOMContentLoaded', () => {

  const burgerButton = document.querySelector('.header__burger');
  const menu = document.querySelector('.menu');
  const menuClose = document.querySelector('.menu__close');

  if (burgerButton && menu && menuClose) {
    burgerButton.addEventListener('click', () => {
      menu.classList.add('menu--active');
    });

    menuClose.addEventListener('click', () => {
      menu.classList.remove('menu--active');
    });

    document.querySelectorAll('.menu__nav-link').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('menu--active');
      });
    });
  }

  const scrollWidth = calcScroll();

  function modal(modal, modalActiveClass, triggers, modalClose) {
    const triggers_ = document.querySelectorAll(triggers);

    if (triggers_.length > 0) {
      const modal_ = document.querySelector(modal);
      const modalClose_ = document.querySelector(modalClose);

      triggers_.forEach(item => {
        item.addEventListener('click', e => {
          e.preventDefault()
          e.stopPropagation()
          modal_.classList.add(modalActiveClass);
          document.body.style.overflow = 'hidden';
          document.body.style.marginRight = `${scrollWidth}px`;
        });
      });

      modalClose_.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation()
        modal_.classList.remove(modalActiveClass);
        document.body.style.overflow = '';
        document.body.style.marginRight = '0px';
      });

      modal_.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal__container')) {
          modal_.classList.remove(modalActiveClass);
          document.body.style.overflow = '';
          document.body.style.marginRight = '0px';
        }
      });
    }
  }

  modal('.modal', 'modal--active', '[data-modal]', '.modal__close');

  const mainSlider = document.querySelector('.main__slider');

  if (mainSlider) {
    new Swiper(mainSlider.querySelector('.main__slider-window'), {
      slidesPerView: 1,
      spaceBetween: 0,
      pagination: {
        el: mainSlider.querySelector('.main__slider-pagination'),
        clickable: true,
        bulletClass: 'main__slider-pagination-button',
        bulletActiveClass: 'main__slider-pagination-button--active',
        renderBullet(index, className) {
          return `<button type="button" class="${className}"></button>`;
        },
      },
    });
  }

  const catalogButtons = document.querySelector('.catalog__buttons-window');

  if (catalogButtons) {
    new Swiper(catalogButtons, {
      slidesPerView: 'auto',
      spaceBetween: 10,
      freeMode: true,
      centerInsufficientSlides: true,
      mousewheel: {
        forceToAxis: true,
        releaseOnEdges: true,
      },
      breakpoints: {
        1440: {
          spaceBetween: 20,
        },
      },
    });
  }

  const catalogSlider = document.querySelector('.catalog__slider:not(.page-product__related-slider) .catalog__slider-window');

  if (catalogSlider) {
    new Swiper(catalogSlider, {
      slidesPerView: 'auto',
      spaceBetween: 20,
      freeMode: true,
      centerInsufficientSlides: true,
      mousewheel: {
        forceToAxis: true,
        releaseOnEdges: true,
      },
    });
  }

  const casesSlider = document.querySelector('.cases__slider');

  if (casesSlider) {
    new Swiper(casesSlider.querySelector('.cases__slider-window'), {
      slidesPerView: 1,
      spaceBetween: 20,
      navigation: {
        prevEl: document.querySelector('.cases__arrow--prev'),
        nextEl: document.querySelector('.cases__arrow--next'),
        disabledClass: 'cases__arrow--disabled',
      },
      breakpoints: {
        1024: {
          slidesPerView: 2,
        },
        1440: {
          slidesPerView: 3,
        },
      },
    });
  }

  const reviewsSlider = document.querySelector('.reviews__slider');

  if (reviewsSlider) {
    new Swiper(reviewsSlider.querySelector('.reviews__slider-window'), {
      slidesPerView: 1,
      spaceBetween: 20,
      autoHeight: true,
      navigation: {
        prevEl: reviewsSlider.querySelector('.reviews__slider-arrow--prev'),
        nextEl: reviewsSlider.querySelector('.reviews__slider-arrow--next'),
        disabledClass: 'reviews__slider-arrow--disabled',
      },
      pagination: {
        el: reviewsSlider.querySelector('.reviews__slider-pagination'),
        clickable: true,
        bulletClass: 'reviews__slider-pagination-button',
        bulletActiveClass: 'reviews__slider-pagination-button--active',
        renderBullet(index, className) {
          return `<button type="button" class="${className}"></button>`;
        },
      },
    });
  }

  const helpSlider = document.querySelector('.help__slider');

  if (helpSlider) {
    new Swiper(helpSlider.querySelector('.help__slider-window'), {
      slidesPerView: 1,
      spaceBetween: 20,
      watchOverflow: true,
      breakpoints: {
        1024: {
          slidesPerView: 2,
        },
        1440: {
          slidesPerView: 3,
        },
      },
      pagination: {
        el: helpSlider.querySelector('.help__slider-pagination'),
        clickable: true,
        bulletClass: 'help__slider-pagination-button',
        bulletActiveClass: 'help__slider-pagination-button--active',
        renderBullet(index, className) {
          return `<button type="button" class="${className}"></button>`;
        },
      },
    });
  }

  const aboutImgs = document.querySelector('.about__imgs');

  if (aboutImgs) {
    const aboutMainImg = aboutImgs.querySelector('.about__imgs-main img');
    const aboutButtons = [...aboutImgs.querySelectorAll('.about__imgs-slider-button')];
    let cancelAboutBlink = null;

    new Swiper(aboutImgs.querySelector('.about__imgs-slider-window'), {
      slidesPerView: 3,
      spaceBetween: 8,
      breakpoints: {
        1440: {
          spaceBetween: 20,
        },
      },
    });

    aboutButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const thumb = button.querySelector('img');
        if (!aboutMainImg || !thumb) return;

        const nextSrc = thumb.getAttribute('src');
        if (!nextSrc || aboutMainImg.getAttribute('src') === nextSrc) return;

        aboutButtons.forEach((item) => {
          item.classList.remove('about__imgs-slider-button--active');
        });
        button.classList.add('about__imgs-slider-button--active');

        if (cancelAboutBlink) {
          cancelAboutBlink();
          cancelAboutBlink = null;
        }

        aboutMainImg.style.opacity = '0';
        aboutMainImg.src = nextSrc;
        aboutMainImg.alt = thumb.getAttribute('alt') || 'img';

        const reveal = () => {
          cancelAboutBlink = useAnimateBlink({ element: aboutMainImg });
        };

        if (aboutMainImg.complete) {
          reveal();
        } else {
          aboutMainImg.addEventListener('load', reveal, { once: true });
        }
      });
    });
  }

  const faqItems = [...document.querySelectorAll('.faq__item')];

  if (faqItems.length) {
    const faqDuration = 300;

    function closeFaqItem(item) {
      const content = item.querySelector('.faq__item-content');
      if (!content || !item.classList.contains('faq__item--active')) return;

      const startHeight = content.offsetHeight || content.scrollHeight;
      item.classList.remove('faq__item--active');
      content.style.height = `${startHeight}px`;
      useAnimateHeight(content, startHeight, 0, faqDuration);
    }

    function openFaqItem(item) {
      const content = item.querySelector('.faq__item-content');
      if (!content) return;

      faqItems.forEach((other) => {
        if (other !== item) closeFaqItem(other);
      });

      item.classList.add('faq__item--active');
      const endHeight = content.scrollHeight;
      content.style.height = '0px';
      useAnimateHeight(content, 0, endHeight, faqDuration);
    }

    faqItems.forEach((item) => {
      const button = item.querySelector('.faq__item-button');
      if (!button) return;

      button.addEventListener('click', () => {
        if (item.classList.contains('faq__item--active')) {
          closeFaqItem(item);
          return;
        }

        openFaqItem(item);
      });
    });
  }

})