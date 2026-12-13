const ioState = new WeakMap();

function getIoState(root) {
  if (!ioState.has(root)) {
    ioState.set(root, { inView: false, resumeActiveOnEnter: false });
  }
  return ioState.get(root);
}

function formatElapsedTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function ensureVideoSrc(video) {
  const url = video.dataset?.src;
  if (!url || video.getAttribute('src')) return;
  video.src = url;
}

function playVideo(video) {
  ensureVideoSrc(video);
  return video.play();
}

function deactivateVideoRoot(root, { resetTime = true } = {}) {
  const video = root.querySelector('.video__media');
  const timeEl = root.querySelector('.video__time');
  if (!video) return;
  const st = getIoState(root);
  root.classList.remove('video--active');
  video.muted = true;
  video.loop = true;
  if (resetTime) video.currentTime = 0;
  if (timeEl) timeEl.textContent = '';
  if (st.inView) {
    playVideo(video).catch(() => {});
  } else {
    video.pause();
  }
}

function deactivateOtherVideos(currentRoot) {
  document.querySelectorAll('.video').forEach((root) => {
    if (root !== currentRoot) deactivateVideoRoot(root, { resetTime: false });
  });
}

function handleIntersectionEntry(entry) {
  const root = entry.target;
  const video = root.querySelector('.video__media');
  if (!video) return;

  const st = getIoState(root);
  st.inView = entry.isIntersecting;

  if (!entry.isIntersecting) {
    st.resumeActiveOnEnter =
      root.classList.contains('video--active') && !video.paused;
    video.pause();
    return;
  }

  if (!root.classList.contains('video--active')) {
    playVideo(video).catch(() => {});
    return;
  }

  if (st.resumeActiveOnEnter) {
    playVideo(video).catch(() => {});
    st.resumeActiveOnEnter = false;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(handleIntersectionEntry);
    },
    {
      root: null,
      threshold: 0,
      rootMargin: '0px',
    },
  );

  document.querySelectorAll('.video').forEach((root) => {
    const video = root.querySelector('.video__media');
    const closeBtn = root.querySelector('.video__close');
    const timeEl = root.querySelector('.video__time');

    if (!video || !closeBtn) return;

    video.pause();
    io.observe(root);

    if (timeEl) {
      const syncElapsed = () => {
        if (!root.classList.contains('video--active')) return;
        timeEl.textContent = formatElapsedTime(video.currentTime);
      };
      video.addEventListener('timeupdate', syncElapsed);
      video.addEventListener('seeking', syncElapsed);
      video.addEventListener('seeked', syncElapsed);
      video.addEventListener('pause', syncElapsed);
    }

    function activate() {
      deactivateOtherVideos(root);
      root.classList.add('video--active');
      video.muted = false;
      video.loop = false;
      video.currentTime = 0;
      if (timeEl) timeEl.textContent = '00:00';
      playVideo(video).catch(() => {});
    }

    function deactivate() {
      deactivateVideoRoot(root);
    }

    function togglePause() {
      if (video.paused) {
        playVideo(video).catch(() => {});
      } else {
        video.pause();
      }
    }

    root.addEventListener('click', (e) => {
      if (e.target.closest('.video__close')) return;

      if (!root.classList.contains('video--active')) {
        activate();
        return;
      }

      togglePause();
    });

    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      deactivate();
    });

    root.querySelectorAll('[data-video-pause]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        video.pause();
      });
    });
  });

  initServicesFeed();
});

function initServicesFeed() {
  const cards = [...document.querySelectorAll('.services__card')];
  const videos = cards
    .map((card) => card.querySelector('video'))
    .filter(Boolean);
  if (!videos.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktopMq = window.matchMedia('(min-width: 1440px)');
  const ratios = new Map();
  const playing = new Set();
  let mode = null;

  videos.forEach((video) => {
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'none';
    video.pause();
    ratios.set(video, 0);
  });

  function preloadAround(index) {
    [index - 1, index, index + 1].forEach((i) => {
      const video = videos[i];
      if (!video || video.preload === 'auto') return;
      video.preload = 'auto';
    });
  }

  function pauseAll() {
    videos.forEach((video) => {
      video.pause();
      playing.delete(video);
    });
  }

  function clearActive() {
    cards.forEach((card) => card.classList.remove('services__card--active'));
  }

  function syncAutoplay() {
    if (reduceMotion.matches) {
      pauseAll();
      return;
    }

    videos.forEach((video, index) => {
      const inZone = (ratios.get(video) || 0) >= 0.5;

      if (inZone) {
        preloadAround(index);
        if (playing.has(video)) return;
        playing.add(video);
        video.play().catch(() => {
          playing.delete(video);
        });
        return;
      }

      if (!playing.has(video)) return;
      video.pause();
      playing.delete(video);
    });
  }

  const playObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      ratios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
    });
    if (mode === 'autoplay') syncAutoplay();
  }, {
    threshold: [0, 0.25, 0.5, 0.75, 1],
  });

  const preloadObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      preloadAround(videos.indexOf(entry.target));
    });
  }, {
    rootMargin: '100% 0px',
    threshold: 0,
  });

  function startAutoplay() {
    videos.forEach((video) => {
      playObserver.observe(video);
      preloadObserver.observe(video);
    });
    syncAutoplay();
  }

  function stopAutoplay() {
    playObserver.disconnect();
    preloadObserver.disconnect();
    pauseAll();
  }

  function showFirstFrame(video) {
    const paint = () => {
      video.pause();
      if (video.currentTime < 0.05) {
        try {
          video.currentTime = 0.001;
        } catch (_) {}
      }
    };

    if (video.readyState >= 2) {
      paint();
      return;
    }

    video.addEventListener('loadeddata', paint, { once: true });
  }

  function prepareDesktopPreviews() {
    videos.forEach((video) => {
      video.preload = 'auto';
      showFirstFrame(video);
      if (video.readyState < 2) video.load();
    });
  }

  function activateCard(card) {
    const video = card.querySelector('video');
    if (!video) return;

    cards.forEach((item) => {
      if (item === card) return;
      item.classList.remove('services__card--active');
      const other = item.querySelector('video');
      if (other) other.pause();
    });

    card.classList.add('services__card--active');
    video.preload = 'auto';
    video.play().catch(() => {});
  }

  function onCardClick(event) {
    if (mode !== 'click') return;
    if (event.target.closest('.services__card-link')) return;

    const card = event.currentTarget;
    if (card.classList.contains('services__card--active')) return;
    activateCard(card);
  }

  function applyMode() {
    const next = desktopMq.matches ? 'click' : 'autoplay';
    if (next === mode) return;

    if (mode === 'autoplay') stopAutoplay();
    if (mode === 'click') {
      clearActive();
      pauseAll();
    }

    mode = next;

    if (mode === 'autoplay') {
      clearActive();
      videos.forEach((video) => {
        video.preload = 'none';
      });
      startAutoplay();
      return;
    }

    stopAutoplay();
    prepareDesktopPreviews();
  }

  cards.forEach((card) => {
    card.addEventListener('click', onCardClick);
  });

  applyMode();
  desktopMq.addEventListener('change', applyMode);
  reduceMotion.addEventListener('change', () => {
    if (mode === 'autoplay') syncAutoplay();
  });
}
