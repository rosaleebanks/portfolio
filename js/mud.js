/* ==========================================================
   The "ceramics" button on the Home sticky note.
   On hover, wet mud wells up from the bottom and the word forms out of it.
   Each dot of mud gets a height, then light and shine, so it looks wet and real.
   ========================================================== */
(function () {
  const button = document.getElementById("ceramics-button");
  const canvas = button.querySelector(".mud");
  const ctx = canvas.getContext("2d");
  const CSS_W = 128, CSS_H = 50, TIME = 1500;   /* size in px, and how long the mud takes to rise, in ms */
  const S = 2, W = CSS_W * S, H = CSS_H * S, SIZE = W * H;
  canvas.width = W; canvas.height = H;
  const BASE = H * .76;                          /* the line the letters stand on */
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let word = null, grain, lumps, frame = 0;

  const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const ease = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };

  /* Smooth random bumps */
  function noise(cell, seed) {
    const cols = Math.ceil(W / cell) + 2, rows = Math.ceil(H / cell) + 2, dots = [], out = new Float32Array(SIZE);
    let r = seed;
    for (let i = 0; i < cols * rows; i++) { r = (r * 16807) % 2147483647; dots.push(r / 2147483647); }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const gx = x / cell, gy = y / cell, ix = gx | 0, iy = gy | 0, i = iy * cols + ix;
      const fx = ease(0, 1, gx - ix), fy = ease(0, 1, gy - iy);
      const top = dots[i] + (dots[i + 1] - dots[i]) * fx, low = dots[i + cols] + (dots[i + cols + 1] - dots[i + cols]) * fx;
      out[y * W + x] = top + (low - top) * fy;
    }
    return out;
  }
  function blur(src, r) {
    let a = src;
    for (let pass = 0; pass < 4; pass++) {
      const b = new Float32Array(SIZE), across = pass % 2 === 0;
      const lines = across ? H : W, len = across ? W : H, step = across ? 1 : W, jump = across ? W : 1;
      for (let l = 0; l < lines; l++) {
        let sum = 0; const o = l * jump;
        for (let k = 0; k <= r && k < len; k++) sum += a[o + k * step];
        for (let k = 0; k < len; k++) {
          b[o + k * step] = sum / (2 * r + 1);
          if (k + r + 1 < len) sum += a[o + (k + r + 1) * step];
          if (k - r >= 0) sum -= a[o + (k - r) * step];
        }
      }
      a = b;
    }
    return a;
  }

  function prepare() {
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const t = c.getContext("2d", { willReadFrequently: true });
    t.font = `700 ${19 * S * 2}px Caveat, cursive`;
    t.textAlign = "center"; t.lineJoin = t.lineCap = "round"; t.lineWidth = .9 * S;
    if ("letterSpacing" in t) t.letterSpacing = 1.6 * S + "px";
    const fit = Math.min(1, (W - 16 * S) / t.measureText("ceramics").width);
    t.translate(W / 2, BASE + 1 * S); t.scale(fit, 1);
    t.fillText("ceramics", 0, 0); t.strokeText("ceramics", 0, 0);
    const px = t.getImageData(0, 0, W, H).data, mask = new Float32Array(SIZE);
    for (let i = 0; i < SIZE; i++) mask[i] = px[i * 4 + 3] / 255;
    word = { sharp: blur(mask, 1), round: blur(mask, 2), lump: blur(mask, 5) };
    const fine = noise(3, 11), mid = noise(8, 23), big = noise(26, 5);
    grain = fine.map((v, i) => v * .4 + mid[i] * .6);
    lumps = big.map((v, i) => v * .85 + mid[i] * .15);
  }

  /* p goes from 0 (nothing) to 1 (finished word) */
  function draw(p) {
    const height = new Float32Array(SIZE), cover = new Float32Array(SIZE);
    const well = ease(0, .3, p), drain = ease(.45, 1, p), crisp = ease(.35, .95, p);
    for (let x = 0; x < W; x++) {
      const n = lumps[x], n2 = lumps[(H >> 1) * W + x];
      const side = clamp(1 - Math.pow(Math.abs(x / W - .5) * 2.06, 5));
      /* Every letter rises together, some spots a little ahead of others */
      const rise = ease(.1 + n2 * .14, .72 + n * .16, p);
      const sink = (1 - rise) * H * .62;
      const mound = side * well * S * (.2 + n * 2.6 + (1 - drain) * (5 + n2 * 8));
      const depth = side * well * S * (2.2 + n2 * 2.6);
      for (let y = 0; y < H; y++) {
        const i = y * W + x;
        let a = 0, dome = 0;
        const from = y - sink;
        if (from >= 0 && from < H - 1) {
          const j = (from | 0) * W + x, f = from - (from | 0);
          const at = m => m[j] + (m[j + W] - m[j]) * f;
          const lump = clamp(at(word.lump) * 1.55);
          a = lump + (at(word.sharp) - lump) * crisp;
          dome = lump + (at(word.round) - lump) * crisp;
          if (y > BASE + 3 * S) { a = 0; dome = 0; }
        }
        const up = (y - (BASE - mound)) / (3 * S) + .5, down = (BASE + depth - y) / (2.4 * S) + .5;
        const pool = clamp(Math.min(up, down)) * (well > 0 && side > .02 ? 1 : 0);
        const both = 1 - (1 - a) * (1 - pool);
        cover[i] = clamp((both + (grain[i] - .5) * (.16 - .08 * crisp) - .5) * 3.2 + .5);
        height[i] = (1 - (1 - dome) * (1 - pool * .5)) * 5.5 * S + (grain[i] - .5) * .7 + (lumps[i] - .5) * 3;
      }
    }
    const film = blur(height, 1), damp = blur(cover, 4);
    const img = ctx.createImageData(W, H), d = img.data;
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const i = y * W + x, c = cover[i], o = i * 4;
      /* Soft shadow on the paper */
      const sh = y > 4 && x > 2 ? cover[i - 3 * W - 2] * .3 : 0;
      /* Water soaking into the paper around the clay */
      const wet = ease(.03, .16, damp[i] + (lumps[i] - .5) * .06) * .09;
      if (c <= 0) { const a = Math.max(sh, wet); d[o] = 96; d[o + 1] = 62; d[o + 2] = 36; d[o + 3] = a * 255; continue; }
      const dx = (height[i + 1] - height[i - 1]) * .55, dy = (height[i + W] - height[i - W]) * .55;
      const len = Math.hypot(dx, dy, 1), nx = -dx / len, ny = -dy / len, nz = 1 / len;
      const lit = clamp(nx * -.45 + ny * -.62 + nz * .64);
      /* Wet clay: a smooth film of water gives sharp highlights and a pale sky reflection on top edges */
      const wx = (film[i + 1] - film[i - 1]) * .26, wy = (film[i + W] - film[i - W]) * .26, wl = Math.hypot(wx, wy, 1);
      const face = clamp((wx * .34 + wy * .56 + .755) / wl);
      const glint = ease(.955, .992, face) * .85 + Math.pow(face, 10) * .1;
      const sky = Math.pow(1 - 1 / wl, 2) * clamp(wy / wl + .15) * .8;
      const tone = .36 + lit * .74, s = (glint + sky) * 215;
      d[o] = 166 * tone + s; d[o + 1] = 104 * tone + s * .97; d[o + 2] = 76 * tone + s * .95;
      d[o + 3] = Math.max(c, sh) * 255;
    }
    ctx.putImageData(img, 0, 0);
  }

  function start() {
    if (canvas.dataset.on) return;
    canvas.dataset.on = "1";
    if (!word) prepare();
    if (still.matches) { draw(1); return; }
    const t0 = performance.now();
    (function step(now) {
      const p = clamp((now - t0) / TIME);
      draw(p);
      if (p < 1) frame = requestAnimationFrame(step);
    })(t0);
  }
  function stop() {
    if (button.matches(":hover, :focus-visible")) return;
    cancelAnimationFrame(frame);
    delete canvas.dataset.on;
    ctx.clearRect(0, 0, W, H);
  }
  button.addEventListener("pointerenter", start);
  button.addEventListener("focus", () => { if (button.matches(":focus-visible")) start(); });
  button.addEventListener("pointerleave", stop);
  button.addEventListener("blur", stop);
  button.mudFrame = p => { if (!word) prepare(); draw(p); };
})();
