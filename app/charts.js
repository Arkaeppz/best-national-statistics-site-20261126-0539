// charts.js — one job: draw the site's SVG charts from plain numbers.
// No library, no canvas: small inline SVG the browser renders offline.
// Donut, vertical bars, line chart and horizontal bars share the same
// palette so every chart on the site agrees.

import { num } from './format.js';

// Donut: slices with a centre label.
export function splitDonut(parts, centreTop, centreBottom) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const r = 70, cx = 90, cy = 90, circ = 2 * Math.PI * r;
  let offset = 0;
  const slices = parts.map((p) => {
    const frac = p.value / total;
    const dash = (frac * circ).toFixed(1);
    const gap = (circ - frac * circ).toFixed(1);
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="26"
      stroke-dasharray="${dash} ${gap}" stroke-dashoffset="${(-offset * circ).toFixed(1)}"
      transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += frac;
    return el;
  }).join('');
  const legend = parts.map((p) =>
    `<li><span class="dot" style="background:${p.color}"></span>${p.label}
     <b>${p.display || num(p.value)}</b> <i>${Math.round((p.value / total) * 100)}%</i></li>`).join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 180 180" class="donut" role="img" aria-label="Share donut">${slices}
      <text x="90" y="84" class="donut-centre-top">${centreTop}</text>
      <text x="90" y="106" class="donut-centre-bottom">${centreBottom}</text>
    </svg>
    <ul class="donut-legend">${legend}</ul>
  </div>`;
}

// Vertical bars: points [{label, value, display?}], last bar highlighted.
export function barChart(points, fmt) {
  const show = fmt || ((v) => num(v, 1));
  const vals = points.map((p) => p.value);
  const max = Math.max(...vals, 0);
  const min = Math.min(...vals, 0);
  const span = (max - min) || 1;
  const w = 560, h = 200, pad = 8, base = h - 28, top = 26;
  const bw = (w - pad * 2) / points.length;
  const y = (v) => base - ((v - min) / span) * (base - top);
  const zeroY = y(0);
  const bars = points.map((p, i) => {
    const x = pad + i * bw + bw * 0.18;
    const isLast = i === points.length - 1;
    const vy = y(p.value);
    const bh = Math.abs(zeroY - vy);
    const topY = Math.min(vy, zeroY);
    return `<rect x="${x.toFixed(1)}" y="${topY.toFixed(1)}" width="${(bw * 0.64).toFixed(1)}"
      height="${Math.max(bh, 1.5).toFixed(1)}" rx="3"
      class="chart-bar${isLast ? ' current' : ''}${p.value < 0 ? ' neg' : ''}"/>
      <text x="${(x + bw * 0.32).toFixed(1)}" y="${(base + 16).toFixed(1)}" class="chart-label">${p.label}</text>
      <text x="${(x + bw * 0.32).toFixed(1)}" y="${(topY - 6).toFixed(1)}" class="chart-value">${p.display || show(p.value)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Bar chart">
    <line x1="${pad}" y1="${zeroY.toFixed(1)}" x2="${w - pad}" y2="${zeroY.toFixed(1)}" class="chart-zero"/>
    ${bars}
  </svg>`;
}

// Line chart: points [{label, value, display?}] joined by a line.
export function lineChart(points, fmt) {
  const show = fmt || ((v) => num(v, 1));
  const vals = points.map((p) => p.value);
  const max = Math.max(...vals);
  const min = Math.min(...vals);
  const span = (max - min) || 1;
  const w = 560, h = 200, pad = 10, base = h - 30, top = 28;
  const step = (w - pad * 2) / Math.max(points.length - 1, 1);
  const y = (v) => base - ((v - min) / span) * (base - top);
  const pts = points.map((p, i) => `${(pad + i * step).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const dots = points.map((p, i) => {
    const cx = pad + i * step;
    // Edge labels would clip past the viewBox if centred on the end dots,
    // so anchor the first label to the left edge and the last to the right.
    const anchor = i === 0 ? 'start' : (i === points.length - 1 ? 'end' : 'middle');
    const lx = i === 0 ? pad : (i === points.length - 1 ? w - pad : cx);
    return `<circle cx="${cx.toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4.5" class="chart-dot"/>
      <text x="${lx.toFixed(1)}" y="${(base + 16).toFixed(1)}" class="chart-label" text-anchor="${anchor}">${p.label}</text>
      <text x="${lx.toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" class="chart-value" text-anchor="${anchor}">${p.display || show(p.value)}</text>`;
  }).join('');
  const mid = y((max + min) / 2);
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Line chart">
    <line x1="${pad}" y1="${mid.toFixed(1)}" x2="${w - pad}" y2="${mid.toFixed(1)}" class="chart-grid"/>
    <polyline points="${pts}" class="chart-line"/>
    ${dots}
  </svg>`;
}

// Horizontal bars: rows [{label, value, display, color?}] scaled to max.
export function hbars(rows, maxValue) {
  const max = maxValue || Math.max(...rows.map((r) => r.value));
  return rows.map((r) => {
    const w = Math.max((r.value / max) * 100, 0.6);
    return `<div class="bar-row">
      <div class="bar-label"><span class="bar-name">${r.label}</span>
        <span class="bar-nums"><b>${r.display}</b>${r.sub ? ` <i>${r.sub}</i>` : ''}</span></div>
      <div class="bar-track"><div class="bar-fill${r.color ? ' ' + r.color : ''}" style="width:${w.toFixed(1)}%"></div></div>
      ${r.note ? `<div class="bar-diff">${r.note}</div>` : ''}
    </div>`;
  }).join('');
}
