// Géométrie du bras : épaule fixe, deux segments, pince toujours verticale.
export const bras = { x: 190, y: 430, a: 235, b: 215, pince: 78 };
export function pose(tx, ty) {
  const { x, y, a, b, pince } = bras;
  let dx = tx - x, dy = ty - pince - y;
  const d = Math.min(Math.max(Math.hypot(dx, dy), 90), a + b - 4), dir = Math.atan2(dy, dx);
  const k = Math.acos((a * a + d * d - b * b) / (2 * a * d));
  const t1 = dir - k;
  const cx = x + a * Math.cos(t1), cy = y + a * Math.sin(t1);
  const wx = x + d * Math.cos(dir), wy = y + d * Math.sin(dir);
  const deg = 180 / Math.PI;
  return { r1: t1 * deg, cx, cy, r2: Math.atan2(wy - cy, wx - cx) * deg, wx, wy };
}
