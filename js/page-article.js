document.addEventListener('DOMContentLoaded', () => {
  const roots = document.querySelectorAll('.page-article__video');
  if (!roots.length) return;

  function loadVideo(video) {
    const url = video.dataset.src;
    if (!url || video.getAttribute('src')) return;

    video.src = url;
    video.load();
  }

  function showFirstFrame(video) {
    const paint = () => {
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

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const video = entry.target.querySelector('video');
      if (!video) return;

      loadVideo(video);
      showFirstFrame(video);
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.1,
  });

  roots.forEach((root) => {
    const video = root.querySelector('video');
    const playBtn = root.querySelector('.page-article__video-play');
    const toggleBtn = root.querySelector('.page-article__video-toggle');
    const progress = root.querySelector('.page-article__video-progress');
    const timeEl = root.querySelector('.page-article__video-time');
    const muteBtn = root.querySelector('.page-article__video-mute');
    const volume = root.querySelector('.page-article__video-volume');
    const fullscreenBtn = root.querySelector('.page-article__video-fullscreen');
    if (!video || !playBtn || !toggleBtn || !progress || !timeEl || !muteBtn || !volume || !fullscreenBtn) return;

    observer.observe(root);

    function syncControls() {
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      const current = Number.isFinite(video.currentTime) ? video.currentTime : 0;

      progress.value = duration ? String((current / duration) * 100) : '0';
      timeEl.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
      toggleBtn.setAttribute('aria-label', video.paused ? 'Смотреть' : 'Пауза');

      const muted = video.muted || video.volume === 0;
      root.classList.toggle('page-article__video--muted', muted);
      volume.value = String(video.muted ? 0 : video.volume);
      muteBtn.setAttribute('aria-label', muted ? 'Включить звук' : 'Выключить звук');
    }

    function isFullscreen() {
      return document.fullscreenElement === root || document.webkitFullscreenElement === root;
    }

    function syncFullscreen() {
      const active = isFullscreen();
      root.classList.toggle('page-article__video--fullscreen', active);
      fullscreenBtn.setAttribute('aria-label', active ? 'Свернуть' : 'На весь экран');
    }

    function playVideo() {
      loadVideo(video);
      video.play().catch(() => {});
    }

    playBtn.addEventListener('click', playVideo);

    video.addEventListener('click', () => {
      if (video.paused) return;
      video.pause();
    });

    toggleBtn.addEventListener('click', () => {
      if (video.paused) {
        playVideo();
        return;
      }

      video.pause();
    });

    progress.addEventListener('input', () => {
      loadVideo(video);
      if (!Number.isFinite(video.duration) || !video.duration) return;
      video.currentTime = (Number(progress.value) / 100) * video.duration;
      syncControls();
    });

    muteBtn.addEventListener('click', () => {
      if (video.muted || video.volume === 0) {
        video.muted = false;
        if (video.volume === 0) video.volume = 1;
      } else {
        video.muted = true;
      }
      syncControls();
    });

    volume.addEventListener('input', () => {
      const next = Number(volume.value);
      video.volume = next;
      video.muted = next === 0;
      syncControls();
    });

    fullscreenBtn.addEventListener('click', () => {
      if (isFullscreen()) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) Promise.resolve(exit.call(document)).catch(() => {});
        return;
      }

      const request = root.requestFullscreen || root.webkitRequestFullscreen;
      if (request) {
        Promise.resolve(request.call(root)).catch(() => {});
        return;
      }

      if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    });

    video.addEventListener('play', () => {
      root.classList.add('page-article__video--playing');
      syncControls();
    });

    video.addEventListener('pause', () => {
      root.classList.remove('page-article__video--playing');
      syncControls();
    });

    video.addEventListener('ended', () => {
      root.classList.remove('page-article__video--playing');
      syncControls();
    });

    video.addEventListener('timeupdate', syncControls);
    video.addEventListener('loadedmetadata', syncControls);
    video.addEventListener('durationchange', syncControls);
    video.addEventListener('volumechange', syncControls);

    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    syncControls();
  });
});
