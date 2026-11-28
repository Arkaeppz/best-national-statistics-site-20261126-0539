// labour.js — one job: the labour section.
// Unemployment (TPT) series, the August 2025 labour picture, and the
// November 2025 quarterly release — every figure sourced to BPS Sakernas.

import { TPT_SERIES, LABOUR_AUG_2025, LABOUR_NOV_2025, POVERTY_MAR_2025, HDI } from './data.js';
import { lineChart } from './charts.js';

export function renderLabour(el) {
  el.innerHTML = `
  <div class="page-head">
    <div class="kicker">Labour · BPS</div>
    <h1>Unemployment 4.85% — the lowest in years</h1>
    <p>The open unemployment rate (TPT) fell every year from 7.07% in August
    2020 to 4.85% in August 2025. But most jobs are still informal — 57.80%
    of workers — and the average employee earns Rp3.33 million a month.</p>
  </div>

  <div class="grid cols-3">
    <div class="card stat"><div class="label">Unemployment (TPT)</div>
      <div class="value green">${LABOUR_AUG_2025.tpt}</div>
      <div class="note">August 2025 · ${LABOUR_AUG_2025.unemployed} people · Feb 2025 was ${LABOUR_AUG_2025.tptFeb2025}</div>
      <div class="src">Source: <b>${LABOUR_AUG_2025.source}</b> · Aug 2025</div></div>
    <div class="card stat"><div class="label">Labour-force participation</div>
      <div class="value navy">${LABOUR_AUG_2025.tpak}</div>
      <div class="note">TPAK, August 2025 · November 2025: ${LABOUR_NOV_2025.tpak}</div>
      <div class="src">Source: <b>${LABOUR_AUG_2025.source}</b> · Aug 2025</div></div>
    <div class="card stat"><div class="label">Average wage</div>
      <div class="value navy">${LABOUR_AUG_2025.avgWage}</div>
      <div class="note">Average monthly wage of employees, August 2025</div>
      <div class="src">Source: <b>${LABOUR_AUG_2025.source}</b> · Aug 2025</div></div>
  </div>

  <div class="grid main" style="margin-top:16px">
    <div>
      <div class="card">
        <div class="card-head"><h2>Unemployment, 2020–2025</h2>
          <span class="pill green">Falling every year</span></div>
        <p class="sub">Open unemployment rate (TPT), %, August each year. The 2020
          spike (7.07%) is the pandemic; the fall since is steady, not a blip.</p>
        ${lineChart(TPT_SERIES)}
        <div class="src">Source: <b>BPS, Sakernas (August each year)</b> · 2020–2025</div>
        <div class="callout green"><b>Latest reading:</b> the first quarterly
          release put November 2025 TPT at <b>${LABOUR_NOV_2025.tpt}</b> —
          ${LABOUR_NOV_2025.employed} people working out of a ${LABOUR_NOV_2025.labourForce}
          labour force, ${LABOUR_NOV_2025.unemployed} unemployed.</div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="card-head"><h2>What kind of work is it?</h2>
          <a href="#/economy">Economy →</a></div>
        <p class="sub">The headline rate hides the quality of jobs. August 2025,
          share of the employed:</p>
        <table><thead><tr><th>Measure</th><th class="num">Share</th></tr></thead>
        <tbody>
          <tr><td>Full-time workers</td><td class="num"><b>${LABOUR_AUG_2025.fullTime}</b></td></tr>
          <tr><td>Part-time workers</td><td class="num"><b>${LABOUR_AUG_2025.partTime}</b></td></tr>
          <tr><td>Underemployed (&lt;35 hrs/wk, wanting more)</td><td class="num"><b>${LABOUR_AUG_2025.underemployed}</b></td></tr>
          <tr><td>Informal workers</td><td class="num"><b>${LABOUR_AUG_2025.informal}</b></td></tr>
        </tbody></table>
        <div class="src">Source: <b>${LABOUR_AUG_2025.source}</b> · Aug 2025</div>
        <div class="callout"><b>${LABOUR_NOV_2025.topSectors}.</b>
          Agriculture, trade and manufacturing together are where most
          Indonesians actually work.</div>
      </div>
    </div>
    <div>
      <div class="card">
        <div class="card-head"><h2>Poverty &amp; welfare</h2></div>
        <p class="sub">The same households, the other side of the coin: poverty
          (March 2025) and human development (2025).</p>
        <table><thead><tr><th>Indicator</th><th class="num">Value</th></tr></thead>
        <tbody>
          <tr><td>Poverty rate</td><td class="num"><b>${POVERTY_MAR_2025.rate}</b></td></tr>
          <tr><td>People in poverty</td><td class="num"><b>${POVERTY_MAR_2025.people}</b></td></tr>
          <tr><td>Poverty line</td><td class="num"><b>${POVERTY_MAR_2025.line}</b></td></tr>
          <tr><td>Urban poverty</td><td class="num"><b>${POVERTY_MAR_2025.urban}</b></td></tr>
          <tr><td>Rural poverty</td><td class="num"><b>${POVERTY_MAR_2025.rural}</b></td></tr>
          <tr><td>Gini ratio</td><td class="num"><b>${POVERTY_MAR_2025.gini}</b></td></tr>
          <tr><td>Human Development Index</td><td class="num"><b>${HDI.value2025}</b></td></tr>
        </tbody></table>
        <div class="src">Poverty: <b>${POVERTY_MAR_2025.source}</b> · Mar 2025.
          HDI: <b>${HDI.source}</b> · 2025.</div>
        <div class="callout navy"><b>The poverty line is ${POVERTY_MAR_2025.linePerDay}.</b>
          That is the line for food, transport, rent and everything else —
          the context behind the 8.47%.</div>
      </div>
      <div class="card" style="margin-top:16px">
        <h2>How to read TPT</h2>
        <p class="sub">TPT counts people without work who are looking for it, as a
          share of the labour force. It does not count the underemployed or
          informal workers — which is why this page shows both the rate and
          the quality of work behind it.</p>
        <div class="btnrow">
          <a class="btn" href="#/regions">Regions next →</a>
          <a class="btn secondary" href="#/explorer">Explore the series</a>
        </div>
      </div>
    </div>
  </div>`;
}
