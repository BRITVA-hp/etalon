document.addEventListener('DOMContentLoaded', () => {
  const desktopMq = window.matchMedia('(min-width: 1440px)');

  function isDesktop() {
    return desktopMq.matches;
  }

  function destroySwiper(swiper) {
    if (!swiper) return null;
    swiper.destroy(true, true);
    return null;
  }

  const bannersWindow = document.querySelector('.page-catalog__catalog-banners-window');
  let bannersSwiper = null;

  function initBannersSwiper() {
    if (!bannersWindow || bannersSwiper || isDesktop()) return;

    bannersSwiper = new Swiper(bannersWindow, {
      slidesPerView: 'auto',
      spaceBetween: 10,
      freeMode: true,
      centerInsufficientSlides: true,
      mousewheel: {
        forceToAxis: true,
        releaseOnEdges: true,
      },
    });
  }

  function syncBannersSwiper() {
    if (isDesktop()) {
      bannersSwiper = destroySwiper(bannersSwiper);
      return;
    }

    initBannersSwiper();
  }

  syncBannersSwiper();
  desktopMq.addEventListener('change', syncBannersSwiper);

  const sortRoot = document.querySelector('.page-catalog__sort');

  if (sortRoot) {
    const sortButton = sortRoot.querySelector('.page-catalog__sort-button');
    const sortButtonText = sortRoot.querySelector('.page-catalog__sort-button-text');
    const sortItems = [...sortRoot.querySelectorAll('.page-catalog__sort-item')];

    const closeSort = () => {
      sortRoot.classList.remove('page-catalog__sort--open');
      sortButton?.setAttribute('aria-expanded', 'false');
    };

    sortButton?.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = sortRoot.classList.toggle('page-catalog__sort--open');
      sortButton.setAttribute('aria-expanded', String(isOpen));
    });

    sortItems.forEach((item) => {
      item.addEventListener('click', () => {
        sortItems.forEach((other) => {
          other.classList.remove('page-catalog__sort-item--active');
          other.setAttribute('aria-selected', 'false');
        });

        item.classList.add('page-catalog__sort-item--active');
        item.setAttribute('aria-selected', 'true');

        if (sortButtonText) {
          sortButtonText.textContent = item.textContent.trim();
        }

        closeSort();
      });
    });

    document.addEventListener('click', (event) => {
      if (!sortRoot.contains(event.target)) {
        closeSort();
      }
    });
  }

  const categoriesRoot = document.querySelector('.page-catalog__categories');
  if (!categoriesRoot) return;

  const catalogCategories = [
    {
      id: 'conifers',
      title: 'Хвойные растения',
      image: 'img/pages/page-catalog/conifers.png',
      imageAlt: 'conifers',
      types: ['ель', 'лиственница', 'можжевельник', 'пихта', 'сосна', 'туя'],
    },
    {
      id: 'deciduous',
      title: 'Лиственные деревья',
      image: 'img/pages/page-catalog/deciduous.png',
      imageAlt: 'deciduous',
      types: ['берёза', 'клён', 'дуб', 'липа', 'рябина', 'каштан'],
    },
    {
      id: 'deciduous-shrubs',
      title: 'Лиственные кустарники',
      image: 'img/pages/page-catalog/deciduous-shrubs.png',
      imageAlt: 'deciduous shrubs',
      types: ['спирея', 'барбарис', 'дёрен', 'пузыреплодник', 'калина', 'сирень'],
    },
    {
      id: 'roses',
      title: 'Розы',
      image: 'img/pages/page-catalog/roses.png',
      imageAlt: 'roses',
      types: ['чайно-гибридные', 'флорибунда', 'плетистые', 'почвопокровные', 'парковые', 'спрей'],
    },
    {
      id: 'fruit-trees',
      title: 'Плодово-ягодные деревья',
      image: 'img/pages/page-catalog/fruits.png',
      imageAlt: 'fruits',
      types: ['яблоня', 'груша', 'слива', 'вишня', 'черешня', 'абрикос'],
    },
    {
      id: 'fruit-shrubs',
      title: 'Плодово-ягодные кустарники',
      image: 'img/pages/page-catalog/fruits.png',
      imageAlt: 'fruits',
      types: ['смородина', 'крыжовник', 'малина', 'ежевика', 'жимолость', 'голубика'],
    },
  ];

  const categoriesWindow = categoriesRoot.querySelector('.page-catalog__categories-window');
  const categoriesField = categoriesRoot.querySelector('.page-catalog__categories-field');
  const typesRoot = categoriesRoot.querySelector('.page-catalog__categories-types');
  const typesWindow = categoriesRoot.querySelector('.page-catalog__categories-types-window');
  const typesField = categoriesRoot.querySelector('.page-catalog__categories-types-field');
  const accordionDuration = 300;

  let categoriesSwiper = null;
  let typesSwiper = null;
  let activeCategoryId = catalogCategories[0]?.id || null;
  let activeTypeByCategory = Object.fromEntries(
    catalogCategories.map((category) => [category.id, category.types[0] || null])
  );

  function createTypesMarkup(category, asSlides) {
    const activeType = activeTypeByCategory[category.id];

    return category.types
      .map((type) => {
        const isActive = type === activeType;
        const slideClass = asSlides ? ' swiper-slide' : '';
        const activeClass = isActive ? ' page-catalog__categories-types-item--active' : '';

        return `
          <button
            type="button"
            class="page-catalog__categories-types-item${slideClass}${activeClass}"
            data-type="${type}"
          >${type}</button>
        `;
      })
      .join('');
  }

  function initCategoriesSwiper() {
    if (!categoriesWindow || categoriesSwiper || isDesktop()) return;

    categoriesSwiper = new Swiper(categoriesWindow, {
      slidesPerView: 'auto',
      spaceBetween: 10,
      freeMode: true,
      centerInsufficientSlides: true,
      mousewheel: {
        forceToAxis: true,
        releaseOnEdges: true,
      },
    });
  }

  function initTypesSwiper() {
    if (!typesWindow || typesSwiper || isDesktop()) return;

    typesSwiper = new Swiper(typesWindow, {
      slidesPerView: 'auto',
      spaceBetween: 10,
      freeMode: true,
      centerInsufficientSlides: true,
      mousewheel: {
        forceToAxis: true,
        releaseOnEdges: true,
      },
    });
  }

  function clearAllContents() {
    categoriesRoot.querySelectorAll('.page-catalog__categories-item-content').forEach((content) => {
      content.innerHTML = '';
      content.style.height = '';
    });

    if (typesField) {
      typesField.innerHTML = '';
    }
  }

  function closeAccordionItem(item) {
    const content = item.querySelector('.page-catalog__categories-item-content');
    if (!content || !item.classList.contains('page-catalog__categories-item--active')) return;

    const startHeight = content.offsetHeight || content.scrollHeight;
    item.classList.remove('page-catalog__categories-item--active');
    content.style.height = `${startHeight}px`;
    useAnimateHeight(content, startHeight, 0, accordionDuration, () => {
      if (!item.classList.contains('page-catalog__categories-item--active')) {
        content.innerHTML = '';
        content.style.height = '';
      }
    });
  }

  function openAccordionItem(item, category) {
    const content = item.querySelector('.page-catalog__categories-item-content');
    if (!content) return;

    categoriesRoot.querySelectorAll('.page-catalog__categories-item').forEach((other) => {
      if (other !== item) closeAccordionItem(other);
    });

    item.classList.add('page-catalog__categories-item--active');
    content.innerHTML = `
      <div class="page-catalog__categories-types-field">
        ${createTypesMarkup(category, false)}
      </div>
    `;
    content.style.height = '0px';
    const endHeight = content.scrollHeight;
    useAnimateHeight(content, 0, endHeight, accordionDuration, () => {
      if (item.classList.contains('page-catalog__categories-item--active')) {
        content.style.height = 'auto';
      }
    });
  }

  function renderTypesMobile(category) {
    if (!typesField || !category) return;

    typesSwiper = destroySwiper(typesSwiper);
    typesField.innerHTML = createTypesMarkup(category, true);
    initTypesSwiper();
  }

  function setActiveCategoryButtons(categoryId) {
    categoriesRoot.querySelectorAll('.page-catalog__categories-item').forEach((item) => {
      item.classList.toggle(
        'page-catalog__categories-item--active',
        item.dataset.categoryId === categoryId
      );
    });
  }

  function renderCategoryContent(categoryId, { toggleAccordion = false } = {}) {
    const category = catalogCategories.find((item) => item.id === categoryId);
    if (!category) return;

    if (isDesktop()) {
      typesSwiper = destroySwiper(typesSwiper);
      if (typesField) typesField.innerHTML = '';

      const item = categoriesRoot.querySelector(
        `.page-catalog__categories-item[data-category-id="${categoryId}"]`
      );
      if (!item) return;

      const isOpen = item.classList.contains('page-catalog__categories-item--active')
        && item.querySelector('.page-catalog__categories-item-content')?.innerHTML.trim();

      if (toggleAccordion && isOpen) {
        activeCategoryId = null;
        closeAccordionItem(item);
        return;
      }

      activeCategoryId = categoryId;
      openAccordionItem(item, category);
      return;
    }

    activeCategoryId = categoryId;
    clearAllContents();
    setActiveCategoryButtons(categoryId);
    renderTypesMobile(category);
  }

  function renderCategories() {
    if (!categoriesField) return;

    categoriesSwiper = destroySwiper(categoriesSwiper);
    typesSwiper = destroySwiper(typesSwiper);

    categoriesField.innerHTML = catalogCategories
      .map((category) => {
        const isActive = category.id === activeCategoryId;

        return `
          <div
            class="page-catalog__categories-item swiper-slide${isActive ? ' page-catalog__categories-item--active' : ''}"
            data-category-id="${category.id}"
          >
            <button type="button" class="page-catalog__categories-item-button">
              <span class="page-catalog__categories-item-button-box">
                <span class="page-catalog__categories-item-button-img">
                  <img src="${category.image}" alt="${category.imageAlt}">
                </span>
                <span class="page-catalog__categories-item-button-text">${category.title}</span>
              </span>
              <span class="page-catalog__categories-item-button-arrow">
                <img src="img/chevron-down.svg" alt="chevron">
              </span>
            </button>
            <div class="page-catalog__categories-item-content"></div>
          </div>
        `;
      })
      .join('');

    initCategoriesSwiper();

    if (activeCategoryId) {
      renderCategoryContent(activeCategoryId);
    }
  }

  categoriesField.addEventListener('click', (event) => {
    const button = event.target.closest('.page-catalog__categories-item-button');
    if (!button) return;

    const item = button.closest('.page-catalog__categories-item');
    const categoryId = item?.dataset.categoryId;
    if (!categoryId) return;

    renderCategoryContent(categoryId, { toggleAccordion: true });
  });

  categoriesRoot.addEventListener('click', (event) => {
    const typeButton = event.target.closest('.page-catalog__categories-types-item');
    if (!typeButton) return;

    const categoryItem = typeButton.closest('.page-catalog__categories-item');
    const categoryId = categoryItem?.dataset.categoryId || activeCategoryId;
    if (!categoryId) return;

    activeTypeByCategory[categoryId] = typeButton.dataset.type;

    const scope = categoryItem || typesRoot;
    scope.querySelectorAll('.page-catalog__categories-types-item').forEach((btn) => {
      btn.classList.toggle(
        'page-catalog__categories-types-item--active',
        btn.dataset.type === typeButton.dataset.type
      );
    });
  });

  function syncMode() {
    const previousActive = activeCategoryId || catalogCategories[0]?.id || null;
    activeCategoryId = previousActive;

    if (isDesktop()) {
      categoriesSwiper = destroySwiper(categoriesSwiper);
      typesSwiper = destroySwiper(typesSwiper);
      categoriesRoot.classList.add('page-catalog__categories--accordion');
    } else {
      categoriesRoot.classList.remove('page-catalog__categories--accordion');
    }

    renderCategories();
  }

  syncMode();
  desktopMq.addEventListener('change', syncMode);
});
