// main.js — one job: the shell router and the overview page.
// Hash routes: #/ overview, #/population, #/economy, #/prices, #/labour,
// #/regions, #/explorer, #/sources. Section pages load on demand with
// dynamic import(), so the first load stays small; the overview renders
// from data.js directly.

import {
  HEADLINES, GDP_GROWTH, GDP_NOMINAL, POPULATION_SERIES, RELEASES,
  POVERTY_SERIES, TPT_SERIES, PROVINCES, PROVINCE_SOURCE,
} from './data.js';
import { lineChart, barChart } from './charts.js';

const view = document.getElementById('view');

const ROUTES = {
  '': { title: 'Overview', load: renderOverview },
  population: { title: 'Population', load: async (el) => (await import('./population.js')).renderPopulation(el) },
  economy: { title: 'Economy', load: async (el) => (await import('./economy.js')).renderEconomy(el) },
  prices: { title: 'Prices', load: async (el) => (await import('./prices.js')).renderPrices(el) },
  labour: { title: 'Labour', load: async (el) => (await import('./labour.js')).renderLabour(el) },
  regions: { title: 'Regions', load: async (el) => (await import('./regions.js')).renderRegions(el) },
  explorer: { title: 'Data explorer', load: async (el) => (await import('./explorer.js')).renderExplorer(el) },
  sources: { title: 'Sources & methods', load: async (el) => (await import('./sources.js')).renderSources(el) },
};

function route() {
  const hash = (location.hash || '#/').replace(/^#\/?/, '');
  const key = Object.hasOwn(ROUTES, hash) ? hash : '';
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === key);
  });
  document.title = ROUTES[key].title + ' · NusaStat — Indonesia in numbers';
  view.innerHTML = '';
  ROUTES[key].load(view);
}

window.addEventListener('hashchange', route);

function statCard(h) {
  return `<div class="card stat"><div class="label">${h.label}</div>
    <div class="value navy">${h.value}</div>
    <div class="note">${h.note}</div>
    <div class="src">Source: <b>${h.source}</b> · ${h.year}</div></div>`;
}

function renderOverview(el) {
  const provTotal = PROVINCES.reduce((s, p) => s + p.pop, 0);
  const provShare = (provTotal / 284.67 * 100).toFixed(1);
  el.innerHTML = `
  <div class="page-head">
    <div class="kicker">Indonesia · Updated 28 November 2026</div>
    <h1>Indonesia in numbers</h1>
    <p>284.67 million people, the world's fourth-largest country by population,
    an economy of Rp22,139 trillion growing at 5.03% — every figure below is a
    published BPS release, with its source and year attached. Pick a section
    above, or start with the headlines.</p>
  </div>

  <div class="grid cols-3">
    ${HEADLINES.map(statCard).join('')}
  </div>

  <div class="card" style="margin-top:16px">
    <div class="card-head"><h2>The provinces at a glance</h2>
      <a href="#/regions">Regions →</a></div>
    <p class="sub">The ten largest provinces hold ${provTotal.toFixed(1)} million people —
      ${provShare}% of Indonesia. Population in millions, with each province's
      share of the national total.</p>
    <div class="mini-grid prov">
      ${PROVINCES.map((p, i) => `<div class="mini"><div class="m-name">${i + 1} · ${p.name}</div>
        <div class="m-value">${p.pop.toFixed(1)}m</div>
        <div class="m-note">${p.share.toFixed(1)}% of Indonesia</div></div>`).join('')}
    </div>
    <div class="src">Source: <b>${PROVINCE_SOURCE}</b> · mid-2025</div>
  </div>

  <div class="grid main" style="margin-top:16px">
    <div>
      <div class="card">
        <div class="card-head"><h2>Growth held above 5%</h2>
          <span class="pill green">2022–2024</span></div>
        <p class="sub">Real GDP growth, % year-on-year. The 2020 pandemic contraction
          (-2.07%) is the only negative year in the series.</p>
        ${lineChart(GDP_GROWTH)}
        <div class="src">Source: <b>BPS, Pertumbuhan Ekonomi Indonesia (BRS 17/02/2025)</b> · 2020–2024</div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="card-head"><h2>Population keeps growing — more slowly</h2>
          <a href="#/population">Population →</a></div>
        <p class="sub">Total population at each census / inter-censal survey, millions.
          Growth slowed from 1.43% a year (2010–2015) to 1.08% (2020–2025).</p>
        ${barChart(POPULATION_SERIES)}
        <div class="src">Source: <b>BPS, SP2010 / SUPAS 2015 / SP2020 / SUPAS 2025</b> · 2010–2025</div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="card-head"><h2>Poverty fell below 8.5% — unemployment too</h2>
          <a href="#/labour">Labour →</a></div>
        <p class="sub">Two series moving the same way: poverty (left axis, %) and open
          unemployment (right, %) both at their lowest in two decades.</p>
        ${lineChart(POVERTY_SERIES)}
        <div class="src">Poverty: <b>BPS, Susenas Mar &amp; Sep releases</b> · 2023–2025. Unemployment:
          <b>BPS, Sakernas</b> · Aug 2020–Aug 2025, ${TPT_SERIES[TPT_SERIES.length - 1].display}.</div>
      </div>
    </div>
    <div>
      <div class="card">
        <div class="card-head"><h2>Latest releases</h2><a href="#/sources">All sources →</a></div>
        <p class="sub">The newest BPS numbers behind this site, newest first.</p>
        <ul class="rel-list">
          ${RELEASES.map((r) => `<li><span><span class="when">${r.date}</span> · ${r.title}</span><b>${r.ref}</b></li>`).join('')}
        </ul>
      </div>
      <div class="card" style="margin-top:16px">
        <h2>Where to look</h2>
        <p class="sub">Six sections, one per question people actually ask.</p>
        <div class="btnrow">
          <a class="btn" href="#/explorer">Explore the data</a>
          <a class="btn secondary" href="#/economy">Economy</a>
        </div>
        <ul class="tips-list" style="margin-top:12px">
          <li><b>Population</b> — how many, where they live, how fast it grows.</li>
          <li><b>Economy</b> — GDP, sectors, and the trade surplus.</li>
          <li><b>Prices</b> — inflation month by month, and what drives it.</li>
          <li><b>Labour</b> — jobs, wages, informal work.</li>
          <li><b>Regions</b> — the 10 largest provinces side by side.</li>
        </ul>
      </div>
      <div class="card" style="margin-top:16px">
        <h2>About the numbers</h2>
        <p class="sub">Nominal GDP is at current prices (ADHB). Growth is real
          (constant 2010 prices). Inflation is the CPI, base year 2022=100.
          TPT is the open unemployment rate from Sakernas.</p>
        <div class="callout navy"><b>Every figure carries its source.</b>
          If a number on this site has no source line under it, treat it as
          a mistake — <a href="#/sources">the sources page</a> lists them all.</div>
      </div>
    </div>
  </div>`;
}

route();
