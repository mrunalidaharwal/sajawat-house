/* The marigold toran: strands of flowers that hang under the header and
   sway when the cursor (or a finger) passes. Drawn on canvas, no libraries. */
(() => {
  const cv = document.getElementById("toran");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W, H, dpr, strands = [], swag = [], sprites = {}, raf = 0, visible = true, last = 0;
  const mouse = { x: -999, y: -999, vx: 0 };

  // Small seeded random so the garland looks the same on every load
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  function flower(size, tones) {
    const c = document.createElement("canvas"), s = Math.ceil(size * 2.5 * dpr);
    c.width = c.height = s;
    const g = c.getContext("2d");
    g.translate(s / 2, s / 2); g.scale(dpr, dpr);
    // Ruffled petals, laid ring by ring from the outside in
    for (let ring = 0; ring < 5; ring++) {
      const r = size * (1 - ring * 0.2), n = 15 - ring * 2;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283 + ring * 0.37 + rnd() * 0.16;
        g.save(); g.rotate(a); g.translate(r * 0.66, 0);
        g.fillStyle = tones[Math.min(tones.length - 1, ring)];
        g.beginPath(); g.ellipse(0, 0, r * 0.36, r * 0.27, 0, 0, 6.283); g.fill();
        g.strokeStyle = tones[0]; g.globalAlpha = 0.35; g.lineWidth = 0.6; g.stroke();
        g.restore();
      }
    }
    return c;
  }

  function leaf(len) {
    const c = document.createElement("canvas"), s = Math.ceil(len * 2.2 * dpr);
    c.width = c.height = s;
    const g = c.getContext("2d");
    g.translate(s / 2, 2 * dpr); g.scale(dpr, dpr);
    g.fillStyle = "#4e6b2c";
    g.beginPath(); g.moveTo(0, 0);
    g.bezierCurveTo(len * 0.3, len * 0.25, len * 0.22, len * 0.75, 0, len);
    g.bezierCurveTo(-len * 0.22, len * 0.75, -len * 0.3, len * 0.25, 0, 0); g.fill();
    g.strokeStyle = "#9aae5e"; g.lineWidth = 1;
    g.beginPath(); g.moveTo(0, 2); g.lineTo(0, len * 0.88); g.stroke();
    return c;
  }

  function build() {
    const box = cv.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = box.width; H = box.height;
    cv.width = W * dpr; cv.height = H * dpr;
    seed = 7;
    const small = W < 821, R = small ? 8.5 : 11;
    sprites = {
      orange: flower(R, ["#c25405", "#dd6a08", "#ee7f12", "#f6952a", "#fbab45"]),
      yellow: flower(R, ["#d58c04", "#eba50d", "#f7ba1d", "#fccb3e", "#ffdc6b"]),
      white: flower(R * 0.95, ["#d9cba9", "#efe5cd", "#fbf5e6", "#fffdf6", "#f3dc92"]),
      rose: flower(R * 0.95, ["#7d0c33", "#a01243", "#b91c52", "#cc3568", "#dd5a84"]),
      leaf: leaf(small ? 24 : 32), R,
    };
    strands = []; swag = [];
    const gap = small ? W / 9 : Math.max(76, W / 18), n = Math.round(W / gap), step = W / n;
    const seg = R * 1.5;
    for (let i = 0; i <= n; i++) {
      const x = i * step, t = x / W;
      // Short above the headline, long over the photograph and at the edges
      let len = small ? 44 + 40 * Math.pow(Math.abs(t - 0.5) * 2, 1.6)
                      : t < 0.47 ? 52 + 90 * Math.pow(1 - t / 0.47, 2.2) : 120 + 130 * Math.pow((t - 0.47) / 0.53, 1.3);
      if (i % 2) len *= 0.72;
      const count = Math.max(3, Math.round(len / seg)), pts = [];
      for (let k = 0; k <= count; k++) pts.push({ x, y: 6 + k * seg, px: x, py: 6 + k * seg });
      const kind = i % 2 ? ["yellow", "white"] : ["orange", "yellow"];
      strands.push({ pts, seg, kind, phase: rnd() * 6 });
      if (i < n) for (let k = 0; k <= 9; k++) {
        const u = k / 9;
        swag.push({ x: x + u * step, y: 5 + Math.sin(u * Math.PI) * (small ? 12 : 19), c: k % 3 === 1 ? "yellow" : k % 9 === 5 ? "rose" : "orange" });
      }
    }
  }

  function step(time) {
    for (const s of strands) {
      const breeze = Math.sin(time / 1500 + s.phase) * 0.012 + Math.sin(time / 640 + s.phase * 2) * 0.005;
      for (let k = 1; k < s.pts.length; k++) {
        const p = s.pts[k], vx = (p.x - p.px) * 0.975, vy = (p.y - p.py) * 0.975;
        p.px = p.x; p.py = p.y;
        p.x += vx + breeze; p.y += vy + 0.34;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 62) p.x += Math.max(-3.5, Math.min(3.5, mouse.vx * 0.09)) * (1 - d / 62);
      }
      for (let it = 0; it < 6; it++) for (let k = 1; k < s.pts.length; k++) {
        const a = s.pts[k - 1], b = s.pts[k];
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - s.seg) / d;
        if (k === 1) { b.x -= dx * f; b.y -= dy * f; }
        else { a.x += dx * f * 0.5; a.y += dy * f * 0.5; b.x -= dx * f * 0.5; b.y -= dy * f * 0.5; }
      }
    }
    mouse.vx *= 0.86;
  }

  function put(img, x, y, rot, top) {
    const w = img.width / dpr;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.drawImage(img, -w / 2, top ? -2 : -w / 2, w, w);
    ctx.restore();
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (const s of strands) {
      const n = s.pts.length - 1;
      const end = s.pts[n], prev = s.pts[n - 1], ang = Math.atan2(end.y - prev.y, end.x - prev.x) - Math.PI / 2;
      put(sprites.leaf, end.x, end.y, ang - 0.42, true);
      put(sprites.leaf, end.x, end.y, ang + 0.42, true);
      for (let k = 1; k <= n; k++) {
        const p = s.pts[k];
        put(k === n ? sprites.rose : sprites[s.kind[Math.floor(k / 3) % 2]], p.x, p.y, k * 1.3 + ang);
      }
    }
    for (const f of swag) put(sprites[f.c], f.x, f.y, f.x);
  }

  function loop(t) {
    raf = 0;
    if (!visible || document.hidden) return;
    // Fixed 60Hz steps so the sway is the same on fast screens
    if (t - last > 200) last = t - 17;
    while (t - last >= 16) { step(last); last += 16.67; }
    draw();
    raf = requestAnimationFrame(loop);
  }
  const start = () => { if (!calm && !raf) raf = requestAnimationFrame(loop); };

  build(); draw(); start();

  let wide = innerWidth, timer;
  addEventListener("resize", () => {
    if (innerWidth === wide) return; // ignore the mobile address bar
    wide = innerWidth; clearTimeout(timer);
    timer = setTimeout(() => { build(); draw(); }, 120);
  });
  addEventListener("pointermove", (e) => {
    if (!visible) return;
    const b = cv.getBoundingClientRect(), x = e.clientX - b.left;
    if (mouse.x > -900) mouse.vx = mouse.vx * 0.5 + (x - mouse.x) * 0.9;
    mouse.x = x; mouse.y = e.clientY - b.top;
  }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(cv);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) start(); });
})();
