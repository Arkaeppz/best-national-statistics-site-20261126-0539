// economy.js — one job: the economy section.
// GDP level and growth, the five biggest sectors, and the trade balance —
// every figure with its BPS source and year.

import { GDP_GROWTH, GDP_NOMINAL, GDP_SOURCE, GDP_SECTORS, TRADE, TRADE_SOURCE, TRADE_NOTES } from './data.js';
import { lineChart, barChart, hbars } from './charts.js';
import { usd } from './format.js';

export function renderEconomy(el) {
  el.innerHTML = `
  <div class="page-head">
    <div class="kicker">Economy · BPS</div>
    <h1>An economy of Rp22,139 trillion</h1>
    <p>Indonesia grew 5.03% in 2024 — the third straight year above 5% —
    and GDP per capita reached Rp78.62 million (US$4,960.33). Trade has run
    a surplus for five straight years.</p>
  </div>

  <div class="grid cols-3">
    <div class="card stat"><div class="label">GDP 2024</div>
      <div class="value navy">Rp22,139tn</div>
      <div class="note">At current prices · up from Rp20,892tn in 2023</div>
      <div class="src">Source: <b>BPS, BRS 17/02/2025</b> · 2024</div></div>
    <div class="card stat"><div class="label">Growth 2024</div>
      <div class="value green">+5.03%</div>
      <div class="note">Real (constant prices) · 2023 was 5.05%</div>
      <div class="src">Source: <b>BPS, BRS 17/02/2025</b> · 2024</div></div>
    <div class="card stat"><div class="label">GDP per capita 2024</div>
      <div class="value navy">US$4,960</div>
      <div class="note">Rp78.62 million · up from US$4,919.70 in 2023</div>
      <div class="src">Source: <b>BPS, BRS 17/02/2025</b> · 2024</div></div>
  </div>

  <div class="grid main" style="margin-top:16px">
    <div>
      <div class="card">
        <div class="card-head"><h2>Growth, 2020–2024</h2>
          <span class="pill green">Above 5% since 2022</span></div>
        <p class="sub">Real GDP growth, % year-on-year. The pandemic year is the
          only contraction; every year since has cleared 5% except 2021's rebound base.</p>
        ${lineChart(GDP_GROWTH)}
        <div class="src">Source: <b>${GDP_SOURCE}</b> · 2020–2024</div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="card-head"><h2>The economy in rupiah</h2>
          <a href="#/explorer">Explore →</a></div>
        <p class="sub">Nominal GDP at current prices, Rp trillion. Nominal GDP rose
          Rp1,246.6 trillion in 2024 alone.</p>
        ${barChart(GDP_NOMINAL)}
        <div class="src">Source: <b>${GDP_SOURCE}</b> · 2020–2024</div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="card-head"><h2>Trade: exports vs imports</h2>
          <span class="pill green">Surplus since 2020</span></div>
        <p class="sub">US$ billion. 2024: exports US$264.70bn (+2.29%), imports
          US$233.66bn (+11.07%), surplus US$31.04bn.</p>
        <table><thead><tr><th>Year</th><th class="num">Exports</th><th class="num">Imports</th><th class="num">Balance</th></tr></thead>
        <tbody>
          ${TRADE.map((t) => `<tr${t.year === 2024 ? ' class="hot"' : ''}><td>${t.year}</td>
            <td class="num">${usd(t.exports)}</td><td class="num">${usd(t.imports)}</td>
            <td class="num"><b>${t.surplus > 0 ? '+' : ''}${usd(t.surplus)}</b></td></tr>`).join('')}
        </tbody></table>
        <div class="src">Source: <b>${TRADE_SOURCE}</b> · 2021–2024</div>
        ${TRADE_NOTES.map((n) => `<div class="callout navy" style="margin-top:10px">${n}</div>`).join('')}
      </div>
    </div>
    <div>
      <div class="card">
        <div class="card-head"><h2>What the economy is made of</h2></div>
        <p class="sub">Five largest sectors by share of GDP, 2024. Manufacturing
          alone is nearly a fifth of the economy; the top five are 62.0% of it.</p>
        ${hbars(GDP_SECTORS.map((s) => ({
          label: s.label, value: s.value, display: s.display, sub: s.sub,
        })))}
        <div class="src">Source: <b>BPS, PDB menurut lapangan usaha</b> · 2024</div>
        <div class="callout"><b>Manufacturing leads.</b> At 18.7% of GDP it is
          bigger than trade (12.8%) and agriculture (12.5%) combined in
          share — the structural fact behind the export mix.</div>
      </div>
      <div class="card" style="margin-top:16px">
        <h2>How to read GDP</h2>
        <p class="sub">Two numbers, two jobs: nominal GDP (current prices) says how
          big the economy is in rupiah; real growth (constant 2010 prices)
          says how much more it produced. This page's growth chart is real;
          the rupiah chart is nominal — don't compare their slopes.</p>
        <div class="btnrow">
          <a class="btn" href="#/prices">Prices next →</a>
          <a class="btn secondary" href="#/sources">Sources</a>
        </div>
      </div>
    </div>
  </div>`;
}
