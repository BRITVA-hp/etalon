document.addEventListener('DOMContentLoaded', () => {
  function destroySwiper(swiper) {
    if (!swiper) return null;
    swiper.destroy(true, true);
    return null;
  }

  const mainSlider = document.querySelector('.page-product__main-slider');
  const thumbsSlider = document.querySelector('.page-product__main-thumbs');

  // Позже этот массив придёт с бэка
  const productImages = [
    { src: 'img/pages/page-product/img1.webp', alt: 'product' },
    { src: 'img/pages/page-product/img2.webp', alt: 'product' },
    { src: 'img/pages/page-product/img3.webp', alt: 'product' },
    { src: 'img/pages/page-product/img4.webp', alt: 'product' },
    { src: 'img/pages/page-product/img5.webp', alt: 'product' },
  ];

  let mainSwiper = null;
  let thumbsSwiper = null;

  if (mainSlider) {
    const mainWindow = mainSlider.querySelector('.page-product__main-slider-window');
    const mainField = mainSlider.querySelector('.page-product__main-slider-field');
    const thumbsWindow = thumbsSlider?.querySelector('.page-product__main-thumbs-window');
    const thumbsField = thumbsSlider?.querySelector('.page-product__main-thumbs-field');
    const thumbsMq = window.matchMedia('(min-width: 768px)');

    function createSlidesMarkup(className) {
      return productImages
        .map(
          (image) => `
            <div class="${className} swiper-slide">
              <img src="${image.src}" alt="${image.alt}">
            </div>
          `
        )
        .join('');
    }

    function renderSlides() {
      if (mainField) {
        mainField.innerHTML = createSlidesMarkup('page-product__main-slider-card');
      }

      if (thumbsField) {
        thumbsField.innerHTML = createSlidesMarkup('page-product__main-thumbs-card');
      }
    }

    function createMainSwiper(thumbs) {
      const activeIndex = mainSwiper?.activeIndex || 0;
      mainSwiper = destroySwiper(mainSwiper);

      const config = {
        slidesPerView: 1,
        spaceBetween: 20,
        initialSlide: activeIndex,
        pagination: {
          el: mainSlider.querySelector('.page-product__main-slider-pagination'),
          clickable: true,
          bulletClass: 'page-product__main-slider-pagination-button',
          bulletActiveClass: 'page-product__main-slider-pagination-button--active',
          renderBullet(index, className) {
            return `<button type="button" class="${className}"></button>`;
          },
        },
      };

      if (thumbs) {
        config.thumbs = {
          swiper: thumbs,
          slideThumbActiveClass: 'page-product__main-thumbs-card--active',
        };
      }

      mainSwiper = new Swiper(mainWindow, config);
    }

    function syncThumbs() {
      if (!thumbsWindow) {
        createMainSwiper(null);
        return;
      }

      if (thumbsMq.matches) {
        thumbsSwiper = destroySwiper(thumbsSwiper);
        thumbsSwiper = new Swiper(thumbsWindow, {
          slidesPerView: 4,
          spaceBetween: 10,
          freeMode: true,
          watchSlidesProgress: true,
          mousewheel: {
            forceToAxis: true,
            releaseOnEdges: true,
          },
        });

        createMainSwiper(thumbsSwiper);
        return;
      }

      thumbsSwiper = destroySwiper(thumbsSwiper);
      createMainSwiper(null);
    }

    const main = document.querySelector('.page-product__main');
    const mainBox = document.querySelector('.page-product__main-box');
    const sliders = document.querySelector('.page-product__main-sliders');
    const title = document.querySelector('.page-product__title');
    const desktopLayoutMq = window.matchMedia('(min-width: 1200px)');

    function syncSlidersPlacement() {
      if (!main || !mainBox || !sliders || !title) return;

      if (desktopLayoutMq.matches) {
        mainBox.after(sliders);
      } else {
        title.after(sliders);
      }

      mainSwiper?.update();
      thumbsSwiper?.update();
    }

    renderSlides();
    syncThumbs();
    syncSlidersPlacement();
    thumbsMq.addEventListener('change', syncThumbs);
    desktopLayoutMq.addEventListener('change', syncSlidersPlacement);
  }

  const infoRoot = document.querySelector('.page-product__info');

  if (infoRoot) {
    // Позже этот массив придёт с бэка
    const productInfoTabs = [
      {
        id: 'description',
        title: 'Описание',
        content: `
          Это медленнорастущее дерево имеет неправильную форму. В возрасте 10 лет его высота составляет 2–2,5 метра, а ширина — около 1 метра. Крона дерева довольно густая и имеет неправильную форму, особенно в первые годы жизни, напоминая ширококонусовидную. Молодые побеги светло-коричневого цвета, голые и слегка блестящие. Почки дерева коричнево-жёлтые, конусовидные и довольно крупные. Хвоя дерева серебристо-голубого цвета, а ранней весной на молодых побегах она приобретает бледно-жёлтый оттенок. Это сочетание цветов сохраняется на протяжении двух недель, после чего цвет хвои становится более однородным.<br><br>
          Это дерево рекомендуется для одиночных посадок в рокариях, а также для создания композиций из хвойных и вересковых растений в сочетании с травянистыми культурами.<br><br>
          Особенно привлекательно это дерево выглядит весной, когда молодые побеги приобретают золотисто-жёлтый цвет, контрастируя с голубой прошлогодней хвоей.
        `,
      },
      {
        id: 'characteristics',
        title: 'Характеристики',
        content: `
          Высота взрослого растения: 8–12 м.<br><br>
          Ширина кроны: 3–4 м.<br><br>
          Форма кроны: неправильная, ширококонусовидная.<br><br>
          Цвет хвои: серебристо-голубой, весной с золотистым оттенком на молодых побегах.<br><br>
          Зимостойкость: высокая.<br><br>
          Темп роста: медленный.
        `,
      },
      {
        id: 'care',
        title: 'Советы по уходу',
        content: `
          Сажайте на солнечном или слегка притенённом месте с хорошо дренированной почвой.<br><br>
          В первые годы регулярно поливайте, не допуская застоя воды у корней.<br><br>
          Весной полезно подкармливать удобрениями для хвойных.<br><br>
          Формирующую обрезку проводите осторожно и только при необходимости.<br><br>
          На зиму молодые растения можно защищать от сильного ветра и солнечных ожогов.
        `,
      },
    ];

    const buttonsWindow = infoRoot.querySelector('.page-product__info-buttons-window');
    const buttonsField = infoRoot.querySelector('.page-product__info-buttons-field');
    const content = infoRoot.querySelector('.page-product__info-content');

    let infoButtonsSwiper = null;
    let activeTabId = productInfoTabs[0]?.id || null;
    let cancelInfoBlink = null;

    function renderInfoButtons() {
      if (!buttonsField) return;

      buttonsField.innerHTML = productInfoTabs
        .map((tab) => {
          const activeClass = tab.id === activeTabId
            ? ' page-product__info-buttons-item--active'
            : '';

          return `
            <button
              type="button"
              class="page-product__info-buttons-item swiper-slide${activeClass}"
              data-tab-id="${tab.id}"
            >${tab.title}</button>
          `;
        })
        .join('');
    }

    function setInfoContent(tabId, { animate = true } = {}) {
      const tab = productInfoTabs.find((item) => item.id === tabId);
      if (!tab || !content) return;

      activeTabId = tabId;

      buttonsField?.querySelectorAll('.page-product__info-buttons-item').forEach((button) => {
        button.classList.toggle(
          'page-product__info-buttons-item--active',
          button.dataset.tabId === tabId
        );
      });

      if (cancelInfoBlink) {
        cancelInfoBlink();
        cancelInfoBlink = null;
      }

      if (animate) {
        content.style.opacity = '0';
      }

      content.innerHTML = tab.content;

      if (animate) {
        cancelInfoBlink = useAnimateBlink({ element: content });
      }
    }

    function initInfoButtonsSwiper() {
      if (!buttonsWindow) return;

      infoButtonsSwiper = destroySwiper(infoButtonsSwiper);
      infoButtonsSwiper = new Swiper(buttonsWindow, {
        slidesPerView: 'auto',
        freeMode: true,
        mousewheel: {
          forceToAxis: true,
          releaseOnEdges: true,
        },
      });
    }

    renderInfoButtons();
    setInfoContent(activeTabId, { animate: false });
    initInfoButtonsSwiper();

    buttonsField?.addEventListener('click', (event) => {
      const button = event.target.closest('.page-product__info-buttons-item');
      if (!button) return;

      const tabId = button.dataset.tabId;
      if (!tabId || tabId === activeTabId) return;

      setInfoContent(tabId);
    });
  }

  const relatedSlider = document.querySelector('.page-product__related-slider');

  if (relatedSlider) {
    new Swiper(relatedSlider.querySelector('.catalog__slider-window'), {
      slidesPerView: 'auto',
      spaceBetween: 10,
      freeMode: true,
      centerInsufficientSlides: true,
      mousewheel: {
        forceToAxis: true,
        releaseOnEdges: true,
      },
      breakpoints: {
        1024: {
          spaceBetween: 20,
        },
      },
    });
  }
});
