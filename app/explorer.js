// explorer.js — one job: the data explorer.
// Pick an indicator and the chart + table redraw from the same BPS series
// the sections use. The control genuinely works: changing the select
// re-renders chart, table and source line.

import { EXPLORER } from './data.js';
import { barChart } from './charts.js';
import { num } from './format.js';

// Short names for the quick-pick chips (the select keeps the full names).
const SHORT = {
  gdp: 'GDP growth', inflation: 'Inflation', poverty: 'Poverty',
  unemployment: 'Unemployment', hdi: 'HDI', population: 'Population',
  exports: 'Exports',
};

export function renderExplorer(el) {
  el.innerHTML = `
  <div class="page-head">
    <div class="kicker">Data explorer · BPS series</div>
    <h1>Pick an indicator, see the series</h1>
    <p>Seven headline series, each with its source. Change the indicator and
    the chart and table update — the numbers are the same ones the sections
    quote, so the explorer and the rest of the site can never disagree.</p>
  </div>

  <div class="card">
    <div class="toolbar">
      <div class="field">
        <label for="ex-indicator">Indicator</label>
        <select id="ex-indicator">
          ${EXPLORER.map((x, i) => `<option value="${x.id}"${i === 2 ? ' selected' : ''}>${x.name}</option>`).join('')}
        </select>
        <div class="hint">Defaults to the poverty rate — the series with the most points.</div>
      </div>
    </div>
    <div class="chips" id="ex-chips" role="group" aria-label="Indicators">
      ${EXPLORER.map((x) => `<button type="button" class="chip" data-id="${x.id}">${SHORT[x.id]}</button>`).join('')}
    </div>
    <div id="ex-output"></div>
  </div>

  <div class="card" style="margin-top:16px">
    <h2>How to use this</h2>
    <p class="sub">Every series shows the value, the year (or survey month), and
      the release it comes from. “Aug 2025” and “Mar 2025” are survey months,
      not calendar years — the table says which. For the release behind any
      single number, see <a href="#/sources">Sources &amp; methods</a>.</p>
    <div class="btnrow">
      <a class="btn secondary" href="#/sources">Sources &amp; methods →</a>
    </div>
  </div>`;

  const select = el.querySelector('#ex-indicator');
  const output = el.querySelector('#ex-output');
  const chips = el.querySelectorAll('#ex-chips .chip');

  function fmt(v, unit) {
    return num(v, 2) + (unit === '%' ? '%' : ' ' + unit);
  }

  function draw() {
    const ind = EXPLORER.find((x) => x.id === select.value) || EXPLORER[0];
    const points = ind.series.map((p) => ({
      label: p.year, value: p.value, display: num(p.value, 2) + (ind.unit === '%' ? '%' : ''),
    }));
    const first = ind.series[0];
    const last = ind.series[ind.series.length - 1];
    const change = last.value - first.value;
    chips.forEach((c) => c.classList.toggle('active', c.dataset.id === ind.id));
    output.innerHTML = `
      <div class="card-head"><h2>${ind.name}</h2>
        <span class="pill ${change <= 0 && ind.id !== 'gdp' ? 'green' : 'navy'}">${first.year} ${num(first.value, 2)} → ${last.year} ${num(last.value, 2)}</span></div>
      <p class="sub">Change over the series: <b>${change > 0 ? '+' : ''}${num(change, 2)} ${ind.unit}</b>.
        Latest value: <b>${num(last.value, 2)}${ind.unit === '%' ? '%' : ' ' + ind.unit}</b> (${last.year}).</p>
      <div class="mini-grid exstats">
        <div class="mini"><div class="m-name">Latest</div>
          <div class="m-value">${fmt(last.value, ind.unit)}</div>
          <div class="m-note">${last.year}</div></div>
        <div class="mini"><div class="m-name">First in series</div>
          <div class="m-value">${fmt(first.value, ind.unit)}</div>
          <div class="m-note">${first.year}</div></div>
        <div class="mini"><div class="m-name">Change</div>
          <div class="m-value">${change > 0 ? '+' : ''}${num(change, 2)}${ind.unit === '%' ? '%' : ''}</div>
          <div class="m-note">since ${first.year}</div></div>
        <div class="mini"><div class="m-name">Series</div>
          <div class="m-value">${ind.series.length} points</div>
          <div class="m-note">${first.year} – ${last.year}</div></div>
      </div>
      ${barChart(points)}
      <table style="margin-top:8px"><thead><tr><th>Period</th><th class="num">Value</th></tr></thead>
      <tbody>
        ${ind.series.map((p) => `<tr${p === last ? ' class="hot"' : ''}><td>${p.year}</td>
          <td class="num"><b>${num(p.value, 2)}${ind.unit === '%' ? '%' : ''}</b></td></tr>`).join('')}
      </tbody></table>
      <div class="src">Source: <b>${ind.source}</b></div>`;
  }

  select.addEventListener('change', draw);
  chips.forEach((c) => c.addEventListener('click', () => {
    select.value = c.dataset.id;
    draw();
  }));
  draw();
}
