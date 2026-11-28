// format.js — one job: turn numbers into the strings the site shows.
// Indonesian conventions: Rp for rupiah, comma decimal separator in prose
// is kept to the data (values here use a dot), thousands grouped with dots
// for Rp and with commas for US$ / millions, so Rp22.139 trillion reads
// the way BPS writes it.

export function rp(n, digits = 0) {
  const v = Number(n);
  if (!Number.isFinite(v)) return '—';
  return 'Rp' + v.toLocaleString('id-ID', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function usd(n, digits = 2) {
  const v = Number(n);
  if (!Number.isFinite(v)) return '—';
  return 'US$' + v.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function num(n, digits = 2) {
  const v = Number(n);
  if (!Number.isFinite(v)) return '—';
  return v.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function int(n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return '—';
  return Math.round(v).toLocaleString('en-US');
}

export function pct(n, digits = 2) {
  const v = Number(n);
  if (!Number.isFinite(v)) return '—';
  return v.toFixed(digits) + '%';
}

export function signedPct(n, digits = 2) {
  const v = Number(n);
  if (!Number.isFinite(v)) return '—';
  return (v > 0 ? '+' : '') + v.toFixed(digits) + '%';
}

export function millions(n, digits = 2) {
  const v = Number(n);
  if (!Number.isFinite(v)) return '—';
  return v.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }) + 'm';
}
