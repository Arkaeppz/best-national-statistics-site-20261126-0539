// population.js — one job: the population section.
// Census / inter-censal survey series, the Java share, and the ten largest
// provinces — every figure with its BPS source and year.

import { POPULATION_SERIES, POPULATION, PROVINCES, PROVINCE_SOURCE } from './data.js';
import { barChart, splitDonut, hbars } from './charts.js';

export function renderPopulation(el) {
  el.innerHTML = `
  <div class="page-head">
    <div class="kicker">Population · BPS</div>
    <h1>284.67 million people</h1>
    <p>Indonesia is the world's fourth-most-populous country. Growth is
    slowing — 1.08% a year in 2020–2025 against 1.43% in 2010–2015 — and
    more than half the country still lives on one island, Java.</p>
  </div>

  <div class="grid cols-3">
    <div class="card stat"><div class="label">Population</div>
      <div class="value navy">${POPULATION.totalDisplay}</div>
      <div class="note">Up from 270.20m at the 2020 census</div>
      <div class="src">Source: <b>BPS, SUPAS 2025</b> · 2025</div></div>
    <div class="card stat"><div class="label">Growth rate</div>
      <div class="value navy">1.08%</div>
      <div class="note">Per year, 2020–2025 · was 1.43% in 2010–2015</div>
      <div class="src">Source: <b>BPS, SUPAS 2025</b> · 2025</div></div>
    <div class="card stat"><div class="label">Density</div>
      <div class="value navy">${POPULATION.density}</div>
      <div class="note">Land area ${POPULATION.landArea}</div>
      <div class="src">Source: <b>BPS, SUPAS 2025</b> · 2025</div></div>
  </div>

  <div class="grid main" style="margin-top:16px">
    <div>
      <div class="card">
        <div class="card-head"><h2>Four counts, fifteen years</h2>
          <span class="pill navy">Census series</span></div>
        <p class="sub">Population at each census and inter-censal survey, millions.
          The 2025 count is the SUPAS (inter-censal survey), not a census.</p>
        ${barChart(POPULATION_SERIES)}
        <div class="src">Source: <b>BPS — SP2010, SUPAS 2015, SP2020, SUPAS 2025 (BRS 51/05/2026)</b> · 2010–2025</div>
        <div class="callout"><b>Growth is slowing.</b> 237.64m → 284.67m in fifteen
          years is +47.03m people, but the annual rate fell from 1.43% to 1.08%
          — the demographic transition is well under way.</div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="card-head"><h2>Where they live</h2>
          <span class="pill navy">38 provinces</span></div>
        <p class="sub">The ten largest provinces by population, millions, with their
          share of the national total. West Java alone holds nearly 1 in 5 Indonesians.</p>
        ${hbars(PROVINCES.map((p) => ({
          label: p.name, value: p.pop, display: p.pop.toFixed(1) + 'm',
          sub: p.share.toFixed(1) + '% of Indonesia', note: p.note || undefined,
        })))}
        <div class="src">Source: <b>${PROVINCE_SOURCE}</b> · mid-2025 projections</div>
      </div>
    </div>
    <div>
      <div class="card">
        <div class="card-head"><h2>Java holds the majority</h2></div>
        <p class="sub">Share of the population by island group. Java's 55.65% is
          158.4 million people on one island — the planning fact behind
          everything from infrastructure to elections.</p>
        ${splitDonut([
          { label: 'Java', value: 55.65, color: '#c8102e', display: '158.4m' },
          { label: 'Rest of Indonesia', value: 44.35, color: '#16324f', display: '126.3m' },
        ], '55.65%', 'live on Java')}
        <div class="src">Source: <b>BPS, SUPAS 2025</b> · 2025</div>
        <div class="callout navy"><b>Why it matters:</b> a statistic for
          “Indonesia” is mostly a statistic for Java unless it is broken down
          by region — see <a href="#/regions">Regions</a>.</div>
      </div>
      <div class="card" style="margin-top:16px">
        <h2>Reading the count</h2>
        <p class="sub">Censuses (SP) count everyone; inter-censal surveys (SUPAS)
          estimate from a sample. The 2025 SUPAS figure, 284.67m, is the latest
          official count and the base for the mid-year projections used
          elsewhere on this site.</p>
        <div class="btnrow">
          <a class="btn" href="#/regions">See the provinces →</a>
          <a class="btn secondary" href="#/explorer">Explore the series</a>
        </div>
      </div>
    </div>
  </div>`;
}
