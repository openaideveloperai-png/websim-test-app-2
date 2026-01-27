/*
  Small utility module.
*/

export function clamp(v, a, b) {
  const min = Math.min(a, b);
  const max = Math.max(a, b);
  if (v < min) return min;
  if (v > max) return max;
  return v;
}