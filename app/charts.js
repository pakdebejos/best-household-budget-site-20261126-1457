// Hand-written SVG charts — no libraries, no network.
import { money, pct } from './data.js';

const PALETTE = ['#1d5c3f', '#b9a86a', '#c25e1a', '#4a7a96', '#7a5a8c', '#8a9a4b', '#a34d12', '#5b7a6a', '#96705a', '#3f6b5c'];

export function donut(cats, total) {
  const r = 70, cx = 90, cy = 90, circ = 2 * Math.PI * r;
  let offset = 0;
  const segs = cats.map((c, i) => {
    const frac = c.actual / total;
    const len = frac * circ;
    const s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${PALETTE[i % PALETTE.length]}" stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += len;
    return s;
  }).join('');
  const legend = cats.map((c, i) => `<div><span style="display:inline-block;width:12px;height:12px;background:${PALETTE[i % PALETTE.length]};border-radius:3px;margin-right:6px"></span>${c.name} — ${money(c.actual)} (${pct(c.actual / total)})</div>`).join('');
  return `<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
    <svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="Donut chart of spending by category">${segs}
    <text x="90" y="86" text-anchor="middle" font-size="20" font-weight="700" fill="#22301f">${money(total)}</text>
    <text x="90" y="106" text-anchor="middle" font-size="12" fill="#6b7a68">spent in Nov</text></svg>
    <div style="font:14px system-ui,sans-serif;line-height:1.9">${legend}</div></div>`;
}

export function monthBars(months) {
  const W = 520, H = 190, pad = 34, max = 9000;
  const bw = (W - pad * 2) / months.length;
  const y = (v) => H - pad - (v / max) * (H - pad * 2);
  const bars = months.map((m, i) => {
    const x = pad + i * bw + 8;
    const w = (bw - 26) / 2;
    return `<rect x="${x.toFixed(0)}" y="${y(m.spending).toFixed(0)}" width="${w.toFixed(0)}" height="${(H - pad - y(m.spending)).toFixed(0)}" fill="#1d5c3f" rx="2"/>
    <rect x="${(x + w + 4).toFixed(0)}" y="${y(m.saved).toFixed(0)}" width="${w.toFixed(0)}" height="${(H - pad - y(m.saved)).toFixed(0)}" fill="#b9a86a" rx="2"/>
    <text x="${(x + w).toFixed(0)}" y="${H - 12}" text-anchor="middle" font-size="11" fill="#6b7a68">${m.month.slice(0, 3)}</text>
    <text x="${(x + w).toFixed(0)}" y="${(y(m.spending) - 5).toFixed(0)}" text-anchor="middle" font-size="11" fill="#22301f">${money(m.spending)}</text>`;
  }).join('');
  return `<svg width="100%" viewBox="0 0 ${W} ${H}" role="img" aria-label="Monthly spending and saving, June to November 2026">${bars}
  <line x1="${pad}" y1="${H - pad}" x2="${W - pad}" y2="${H - pad}" stroke="#e3dcc8"/></svg>
  <p class="legend">Green bars — money spent; gold bars — money saved. November is the calmest month since June: $5,387 spent, $1,200 saved.</p>`;
}

export function ring(frac, size = 84) {
  const r = (size / 2) - 7, circ = 2 * Math.PI * r, done = frac * circ;
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${pct(frac)} of goal saved">
  <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#efe9d8" stroke-width="10"/>
  <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#1d5c3f" stroke-width="10" stroke-linecap="round" stroke-dasharray="${done.toFixed(1)} ${(circ - done).toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
  <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-size="16" font-weight="700" fill="#22301f">${pct(frac)}</text></svg>`;
}
