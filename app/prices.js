// prices.js — one job: the prices section.
// Monthly inflation through October 2025, the annual series, the CPI
// components, and the provincial extremes — every figure sourced to BPS.

import { INFLATION_MONTHLY_2025, INFLATION_ANNUAL, CPI_OCT_2025, INFLATION_EXTREMES } from './data.js';
import { barChart, lineChart } from './charts.js';

export function renderPrices(el) {
  el.innerHTML = `
  <div class="page-head">
    <div class="kicker">Prices · BPS</div>
    <h1>Inflation 2.86% in October 2025</h1>
    <p>Year-on-year inflation rose through 2025 — from 0.76% in January to
    2.86% in October — but stayed inside Bank Indonesia's 2.5±1% target
    band. The CPI stood at 109.04 (2022=100).</p>
  </div>

  <div class="grid cols-3">
    <div class="card stat"><div class="label">Inflation, yoy</div>
      <div class="value red">${CPI_OCT_2025.yoy}</div>
      <div class="note">October 2025 · September was 2.65%</div>
      <div class="src">Source: <b>${CPI_OCT_2025.source}</b> · Oct 2025</div></div>
    <div class="card stat"><div class="label">CPI index</div>
      <div class="value navy">${CPI_OCT_2025.index}</div>
      <div class="note">Base 2022=100 · was 106.01 in Oct 2024</div>
      <div class="src">Source: <b>${CPI_OCT_2025.source}</b> · Oct 2025</div></div>
    <div class="card stat"><div class="label">Month-on-month</div>
      <div class="value navy">${CPI_OCT_2025.mtm}</div>
      <div class="note">Year-to-date ${CPI_OCT_2025.ytd} · core ${CPI_OCT_2025.core}</div>
      <div class="src">Source: <b>${CPI_OCT_2025.source}</b> · Oct 2025</div></div>
  </div>

  <div class="grid main" style="margin-top:16px">
    <div>
      <div class="card">
        <div class="card-head"><h2>2025, month by month</h2>
          <span class="pill red">Rising through the year</span></div>
        <p class="sub">Year-on-year inflation, % — January to October 2025. February
          even printed -0.09% (deflation) before the climb resumed.</p>
        ${barChart(INFLATION_MONTHLY_2025)}
        <div class="src">Source: <b>BPS, Perkembangan IHK (BRS 93/11/2025)</b> · Jan–Oct 2025</div>
        <div class="callout red"><b>What pushed October up:</b> gold jewellery was
          the largest single contributor to inflation, and the food, beverage
          &amp; tobacco group rose 4.99% yoy — the fastest of the spending groups.</div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="card-head"><h2>The longer view</h2>
          <a href="#/explorer">Explore →</a></div>
        <p class="sub">Calendar-year inflation, %. The 2022 spike (5.51%) was the
          fuel-subsidy adjustment; 2024's 1.57% was the calmest year in the series.</p>
        ${lineChart(INFLATION_ANNUAL)}
        <div class="src">Source: <b>BPS, IHK calendar-year inflation</b> · 2020–2024</div>
      </div>
    </div>
    <div>
      <div class="card">
        <div class="card-head"><h2>Inside October's 2.86%</h2></div>
        <p class="sub">The three CPI components, year-on-year. Volatile food ran
          hottest at 6.59%; administered prices were coolest at 1.45%.</p>
        <table><thead><tr><th>Component</th><th class="num">Yoy</th></tr></thead>
        <tbody>
          <tr><td>Core inflation</td><td class="num"><b>${CPI_OCT_2025.core}</b></td></tr>
          <tr><td>Volatile food</td><td class="num"><b>${CPI_OCT_2025.volatileFood}</b></td></tr>
          <tr><td>Administered prices</td><td class="num"><b>${CPI_OCT_2025.administered}</b></td></tr>
          <tr class="total"><td>Headline (CPI)</td><td class="num">${CPI_OCT_2025.yoy}</td></tr>
        </tbody></table>
        <div class="src">Source: <b>${CPI_OCT_2025.source}</b> · Oct 2025</div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="card-head"><h2>Not the same everywhere</h2></div>
        <p class="sub">Year-on-year inflation by place, October 2025 — the national
          2.86% hides a 4.4-point spread between provinces.</p>
        <table><thead><tr><th>Place</th><th class="num">Yoy</th></tr></thead>
        <tbody>
          ${INFLATION_EXTREMES.map((x) => `<tr><td>${x.place}<br><span style="color:var(--ink-soft);font-size:12.5px">${x.kind}</span></td>
            <td class="num"><b>${x.value}</b></td></tr>`).join('')}
        </tbody></table>
        <div class="src">Source: <b>BPS, BRS 93/11/2025</b> · Oct 2025 (150 districts/cities surveyed)</div>
        <div class="callout navy"><b>The target:</b> Bank Indonesia aims for
          2.5% ± 1 point. At 2.86%, October 2025 sits inside the band — high
          side, but inside.</div>
      </div>
    </div>
  </div>`;
}
