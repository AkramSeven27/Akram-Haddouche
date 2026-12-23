// Motifs animés en lignes fines, affichés tant qu'il n'y a pas de photo.
const lent = matchMedia("(prefers-reduced-motion: reduce)").matches;
const dessins = {
  reseau(x, L, H, t) {
    const S = Math.min(L, H), cx = L * 0.6, cy = H * 0.46, n = 34;
    for (let i = 0; i < n; i++) {
      const a = i * 2.399, r = S * (0.2 + 0.055 * Math.sqrt(i) * 1.9), px = cx + Math.cos(a) * r * 1.35, py = cy + Math.sin(a) * r;
      const mx = (px + cx) / 2 + Math.sin(a) * r * 0.28, my = (py + cy) / 2 - Math.cos(a) * r * 0.28;
      x.strokeStyle = "rgba(191,233,255,.2)"; x.lineWidth = 1; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(mx, my, cx, cy); x.stroke();
      const u = (t * 0.00016 + i * 0.137) % 1, k = 1 - u;
      x.fillStyle = i % 5 ? "#bfe9ff" : "#ff6a2b"; x.globalAlpha = Math.sin(u * Math.PI);
      x.beginPath(); x.arc(k * k * px + 2 * k * u * mx + u * u * cx, k * k * py + 2 * k * u * my + u * u * cy, i % 5 ? 1.8 : 3, 0, 7); x.fill(); x.globalAlpha = 1;
      x.beginPath(); x.arc(px, py, 3.5 + (i % 3), 0, 7); x.stroke(); x.fillStyle = "rgba(234,246,252,.85)"; x.beginPath(); x.arc(px, py, 1.6, 0, 7); x.fill();
    }
    for (let j = 1; j < 4; j++) { x.strokeStyle = `rgba(191,233,255,${0.5 / j})`; x.beginPath(); x.arc(cx, cy, S * 0.045 * j, t * 0.0003 * j, t * 0.0003 * j + 4.6); x.stroke(); }
  },
  ondes(x, L, H, t) {
    const n = 54, s = t * 0.00022;
    for (let i = 0; i < n; i++) {
      const p = i / n, y0 = H * (0.16 + p * p * 0.95), am = H * (0.02 + p * 0.085);
      x.strokeStyle = i % 13 === 6 ? "rgba(255,106,43,.75)" : `rgba(168,226,232,${0.1 + p * 0.42})`; x.lineWidth = 0.7 + p * 0.9; x.beginPath();
      for (let a = -10; a <= L + 10; a += 9) {
        const u = (a / L - 0.5) / (0.45 + p), v = Math.sin(u * 5 + s * 3 + p * 5) * 0.6 + Math.sin(u * 9.5 - s * 4 + p * 11) * 0.28 + Math.sin(u * 2.1 + s * 1.7 - p * 8) * 0.5;
        x.lineTo(a, y0 - v * am);
      }
      x.stroke();
    }
  },
  vol(x, L, H, t) {
    const S = Math.min(L * 0.62, H) * 0.95, cx = L * 0.58, cy = H * 0.56, r = t * 0.00009, c = Math.cos(r), s = Math.sin(r);
    const P = (a, b, h) => { const X = a * c - b * s, Z = a * s + b * c, k = 1 / (2.6 + Z); return [cx + X * k * S * 1.5, cy + (0.5 - h) * k * S * 1.5 + Z * k * S * 0.35]; };
    x.lineWidth = 1; x.strokeStyle = "rgba(191,233,255,.13)";
    for (let i = -6; i <= 6; i++) for (const d of [0, 1]) { x.beginPath(); for (let j = -6; j <= 6; j++) x.lineTo(...(d ? P(i / 6, j / 6, 0) : P(j / 6, i / 6, 0))); x.stroke(); }
    const T = (u) => [Math.sin(u) * 0.85, Math.sin(u * 2) * 0.62, 0.62 + 0.3 * Math.sin(u * 3 + 1)], N = 260, u0 = t * 0.0005;
    for (let i = 0; i < N; i++) { const a = u0 - (i / N) * 6.2; x.strokeStyle = `rgba(255,106,43,${Math.pow(1 - i / N, 1.4)})`; x.lineWidth = 2.6 * (1 - i / N) + 0.4; x.beginPath(); x.moveTo(...P(...T(a))); x.lineTo(...P(...T(a - 0.026))); x.stroke(); if (i % 20 === 0) { const [q, w, h] = T(a); x.strokeStyle = "rgba(191,233,255,.2)"; x.lineWidth = 1; x.beginPath(); x.moveTo(...P(q, w, 0)); x.lineTo(...P(q, w, h)); x.stroke(); } }
    const [a, b, h] = T(u0), [px, py] = P(a, b, h); x.strokeStyle = "#eaf6fc"; x.lineWidth = 1.6;
    for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const [ex, ey] = P(a + i * 0.1, b + j * 0.1, h); x.beginPath(); x.moveTo(px, py); x.lineTo(ex, ey); x.stroke(); x.beginPath(); x.ellipse(ex, ey, S * 0.034, S * 0.012, 0, 0, 7); x.stroke(); }
  },
};
document.querySelectorAll("canvas[data-motif]").forEach((c) => {
  const x = c.getContext("2d"), f = dessins[c.dataset.motif]; let vu = false;
  const image = (t) => {
    const d = Math.min(devicePixelRatio, 2), L = c.clientWidth, H = c.clientHeight; if (!L) return;
    if (c.width !== Math.round(L * d) || c.height !== Math.round(H * d)) { c.width = Math.round(L * d); c.height = Math.round(H * d); }
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, L, H); f(x, L, H, t + 9000);
    if (vu && !lent) requestAnimationFrame(image);
  };
  new IntersectionObserver(([e]) => { const a = vu; vu = e.isIntersecting; if (vu && !a) requestAnimationFrame(image); }).observe(c);
  new ResizeObserver(() => lent && image(0)).observe(c);
});
