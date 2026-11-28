// regions.js — one job: the regions section.
// The ten largest provinces, the development extremes, and the national
// frame (38 provinces, 514 districts/cities) — every figure sourced.

import { PROVINCES, PROVINCE_SOURCE, HDI, INFLATION_EXTREMES } from './data.js';
import { hbars } from './charts.js';

export function renderRegions(el) {
  const totalTop10 = PROVINCES.reduce((s, p) => s + p.pop, 0);
  el.innerHTML = `
  <div class="page-head">
    <div class="kicker">Regions · BPS</div>
    <h1>38 provinces, one very uneven map</h1>
    <p>The ten largest provinces hold ${totalTop10.toFixed(1)} million people —
    ${(totalTop10 / 284.67 * 100).toFixed(1)}% of Indonesia. Development runs from
    an HDI of ${HDI.highest} to ${HDI.lowest}, and inflation from 4.97% to 0.53%
    in the same month.</p>
  </div>

  <div class="grid cols-3">
    <div class="card stat"><div class="label">Provinces</div>
      <div class="value navy">38</div>
      <div class="note">514 regencies &amp; cities (416 + 98)</div>
      <div class="src">Source: <b>BPS, administrative data</b> · 2025</div></div>
    <div class="card stat"><div class="label">Highest HDI</div>
      <div class="value green">${HDI.highest}</div>
      <div class="note">2025 · “very high” category</div>
      <div class="src">Source: <b>${HDI.source}</b> · 2025</div></div>
    <div class="card stat"><div class="label">Lowest HDI</div>
      <div class="value red">${HDI.lowest}</div>
      <div class="note">2025 · “low” category · a 30-point gap</div>
      <div class="src">Source: <b>${HDI.source}</b> · 2025</div></div>
  </div>

  <div class="grid main" style="margin-top:16px">
    <div>
      <div class="card">
        <div class="card-head"><h2>The ten largest provinces</h2>
          <span class="pill navy">By population</span></div>
        <p class="sub">Millions of people, mid-2025 projections, with share of the
          national total. The top three — all on Java — are 45.8% of Indonesia.</p>
        ${hbars(PROVINCES.map((p) => ({
          label: p.name, value: p.pop, display: p.pop.toFixed(1) + 'm',
          sub: p.share.toFixed(1) + '% of Indonesia', note: p.note || undefined,
        })))}
        <div class="src">Source: <b>${PROVINCE_SOURCE}</b> · mid-2025 projections</div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="card-head"><h2>Same country, different prices</h2>
          <a href="#/prices">Prices →</a></div>
        <p class="sub">Inflation is not national — it is provincial. October 2025,
          year-on-year, highest and lowest:</p>
        <table><thead><tr><th>Place</th><th class="num">Inflation yoy</th></tr></thead>
        <tbody>
          ${INFLATION_EXTREMES.map((x) => `<tr><td>${x.place}<br><span style="color:var(--ink-soft);font-size:12.5px">${x.kind}</span></td>
            <td class="num"><b>${x.value}</b></td></tr>`).join('')}
        </tbody></table>
        <div class="src">Source: <b>BPS, BRS 93/11/2025</b> · Oct 2025</div>
      </div>
    </div>
    <div>
      <div class="card">
        <div class="card-head"><h2>Development gap</h2></div>
        <p class="sub">Human Development Index 2025, national 75.90 (“high”).
          The spread between the top and bottom province is wider than the
          gap between Indonesia and the “very high” threshold.</p>
        <table><thead><tr><th>Province</th><th class="num">IPM 2025</th></tr></thead>
        <tbody>
          <tr><td>DKI Jakarta — highest</td><td class="num"><b>85.05</b></td></tr>
          <tr><td>Indonesia — national</td><td class="num"><b>75.90</b></td></tr>
          <tr><td>West Java</td><td class="num"><b>75.90</b></td></tr>
          <tr><td>Papua Pegunungan — lowest</td><td class="num"><b>54.91</b></td></tr>
        </tbody></table>
        <div class="src">Source: <b>${HDI.source}</b> · 2025</div>
        <div class="callout red"><b>A 30.14-point gap</b> separates the most
          and least developed provinces — the single widest inequality on
          this site, wider than the urban–rural poverty gap (6.73% vs 11.03%).</div>
      </div>
      <div class="card" style="margin-top:16px">
        <h2>Why regions matter</h2>
        <p class="sub">A national average is a weighted average of 38 very
          different places. Any figure on this site that matters for policy —
          poverty, prices, jobs — should be read with its regional breakdown,
          which is why every section links here.</p>
        <div class="btnrow">
          <a class="btn" href="#/explorer">Explore the data →</a>
          <a class="btn secondary" href="#/population">Population</a>
        </div>
      </div>
    </div>
  </div>`;
}
