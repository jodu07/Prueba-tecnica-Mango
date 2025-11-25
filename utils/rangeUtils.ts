export function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n));
}

export function formatCurrencyEUR(n: number) {
  const i = Math.round(n);
  return `${i}€`;
}

export function formatCurrencyEURFixed(n: number) {
  return `${n.toFixed(2)}€`;
}

export function validateNonCrossing(minSel: number, maxSel: number) {
  return minSel <= maxSel;
}