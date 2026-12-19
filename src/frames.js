
const VIDEO_COUNT = 8;
const FRAMES_PER_VIDEO = 48;
const CONCURRENCY = 6;

const framePath = (v, f) =>
  `/frames/v${v}_${String(f + 1).padStart(3, "0")}.webp`;

export function createPlayer(canvas) {
  const ctx = canvas.getContext("2d", { alpha: false });
  ctx.imageSmoothingQuality = "high";

  const images = Array.from({ length: VIDEO_COUNT }, () =>
    new Array(FRAMES_PER_VIDEO).fill(null)
  );

  let destroyed = false;
  let current = { v: 0, f: 0 };
  let lastDrawn = null;
  let resizeObserver;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      lastDrawn = null;
      render();
    }
  }

  function paint(img) {
    if (!img || img === lastDrawn) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;

    ctx.fillStyle = "#071b2f";
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    lastDrawn = img;
  }

  function findFrame(v, f) {
    const list = images[v];
    if (list[f]) return list[f];

    for (let d = 1; d < FRAMES_PER_VIDEO; d++) {
      if (f - d >= 0 && list[f - d]) return list[f - d];
      if (f + d < FRAMES_PER_VIDEO && list[f + d]) return list[f + d];
    }
    return null;
  }

  function render() {
    paint(findFrame(current.v, current.f));
  }

  function draw(time) {
    if (destroyed) return;

    const t = Math.max(0, Math.min(VIDEO_COUNT - 0.0001, time));
    const v = Math.min(VIDEO_COUNT - 1, Math.floor(t));
    const f = Math.min(
      FRAMES_PER_VIDEO - 1,
      Math.round((t - v) * (FRAMES_PER_VIDEO - 1))
    );

    current = { v, f };
    render();
  }

  const queue = [];
  for (let v = 0; v < VIDEO_COUNT; v++) {
    for (let f = 0; f < FRAMES_PER_VIDEO; f++) queue.push([v, f]);
  }

  function loadNext() {
    if (destroyed || !queue.length) return;

    const [v, f] = queue.shift();
    const img = new Image();
    img.decoding = "async";

    img.onload = () => {
      if (destroyed) return;
      images[v][f] = img;
      if (v === current.v) render();
      loadNext();
    };

    img.onerror = () => {
      console.warn("Frame load failed:", framePath(v, f));
      loadNext();
    };

    img.src = framePath(v, f);
  }

  for (let i = 0; i < CONCURRENCY; i++) loadNext();

  if (typeof ResizeObserver !== "undefined") {
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
  } else {
    window.addEventListener("resize", resize);
  }

  resize();

  return {
    draw,
    destroy() {
      destroyed = true;
      queue.length = 0;
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
    }
  };
}