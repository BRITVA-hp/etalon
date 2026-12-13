function easeInOut(t) {
  return t < 0.5
    ? 2 * t * t
    : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function useAnimateBlink({ element, duration = 500, onComplete }) {
  const startTime = performance.now();
  const startOpacity = parseFloat(element.style.opacity) || 0;
  let animationId = null;
  let isCancelled = false;

  function step(timestamp) {
    if (isCancelled) {
      return;
    }

    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);

    if (progress >= 1) {
      element.style.opacity = '';

      if (onComplete) {
        onComplete();
      }

      return;
    }

    const easedProgress = easeInOut(progress);
    const opacity = startOpacity + (1 - startOpacity) * easedProgress;

    element.style.opacity = opacity.toString();
    animationId = requestAnimationFrame(step);
  }

  animationId = requestAnimationFrame(step);

  return () => {
    isCancelled = true;

    if (animationId !== null) {
      cancelAnimationFrame(animationId);
    }

    element.style.opacity = '';
  };
}

function useAnimateHeight(element, startHeight, endHeight, duration, callback) {
  const startTime = performance.now();

  function step(timestamp) {
    const progress = (timestamp - startTime) / duration;
    const currentHeight =
      startHeight + (endHeight - startHeight) * Math.min(progress, 1);

    element.style.height = `${currentHeight}px`;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      element.style.height = endHeight ? 'auto' : '0px';

      if (callback) {
        callback();
      }
    }
  }

  requestAnimationFrame(step);
}

function calcScroll() {
  const div = document.createElement('div');

  div.style.width = '50px';
  div.style.height = '50px';
  div.style.overflowY = 'scroll';
  div.style.visibility = 'hidden';

  document.body.appendChild(div);
  const scrollWidth = div.offsetWidth - div.clientWidth;
  div.remove();

  return scrollWidth;
}
