(function () {
  const TOTAL_FRAMES = 109;
  const img = document.getElementById('frame-img');
  const progressBar = document.getElementById('progress-bar');

  // ---------- Frame path helper ----------
  function frameSrc(index) {
    // Zero-padded to 4 digits: frame_0001.png … frame_0109.png
    const n = String(index + 1).padStart(4, '0');
    return `frames/frame_${n}.png`;
  }

  // ---------- Preload all frames ----------
  const cache = new Array(TOTAL_FRAMES);

  function preload() {
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const image = new Image();
      image.src = frameSrc(i);
      cache[i] = image;
    }
  }

  // ---------- Scroll handler ----------
  let lastFrame = -1;

  function onScroll() {
    const scrollTop  = window.scrollY;
    const maxScroll  = document.body.scrollHeight - window.innerHeight;
    const progress   = Math.min(scrollTop / maxScroll, 1);
    const frameIndex = Math.min(
      Math.floor(progress * (TOTAL_FRAMES - 1)),
      TOTAL_FRAMES - 1
    );

    if (frameIndex !== lastFrame) {
      img.src = frameSrc(frameIndex);
      lastFrame = frameIndex;
    }

    progressBar.style.width = (progress * 100) + '%';
  }

  // ---------- Init ----------
  preload();
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // set initial frame
})();
