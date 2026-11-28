// sources.js — one job: the sources & methods page.
// Every release behind every figure on the site, with its date, and the
// definitions that keep the numbers honest.

import { RELEASES } from './data.js';

export function renderSources(el) {
  el.innerHTML = `
  <div class="page-head">
    <div class="kicker">Sources &amp; methods</div>
    <h1>Where every number comes from</h1>
    <p>All figures on NusaStat are published releases of BPS — Statistics
    Indonesia — or BPS figures relayed by the Ministry of Finance and Bank
    Indonesia. Nothing is modelled, estimated or rounded by us beyond the
    release's own rounding. If a figure's source is a projection, the page
    that shows it says so.</p>
  </div>

  <div class="grid main">
    <div>
      <div class="card">
        <div class="card-head"><h2>Releases used</h2>
          <span class="pill navy">${RELEASES.length} releases</span></div>
        <p class="sub">Newest first. Each release is cited by its BRS number
          where BPS issued one.</p>
        <ul class="rel-list">
          ${RELEASES.map((r) => `<li><span><span class="when">${r.date}</span> · ${r.title}</span><b>${r.ref}</b></li>`).join('')}
        </ul>
        <div class="src">Publisher for all of the above: <b>BPS — Statistics Indonesia</b>
          (trade totals via the Ministry of Finance release of 16 Jan 2025, sourced to BPS).</div>
      </div>
      <div class="card" style="margin-top:16px">
        <div class="card-head"><h2>More sources behind the pages</h2></div>
        <p class="sub">Detail sources cited on individual pages:</p>
        <ul class="tips-list">
          <li><b>Population projections</b> — BPS, Dalam Angka 2026 (mid-2025 projections; West Java 50,759,003).</li>
          <li><b>GDP by sector</b> — BPS, PDB menurut lapangan usaha, 2024 shares.</li>
          <li><b>Trade detail</b> — BPS via Ministry of Trade PDSI (non-oil exports US$248.83bn, 2024).</li>
          <li><b>Labour quality</b> — BPS, Keadaan Ketenagakerjaan Indonesia Agustus 2025 (Sakernas).</li>
          <li><b>Poverty detail</b> — BPS, Penghitungan dan Analisis Kemiskinan Makro 2025 (Susenas Mar 2025).</li>
          <li><b>IPM by province</b> — BPS, IPM release 5 Nov 2025 (DKI Jakarta 85.05, Papua Pegunungan 54.91).</li>
        </ul>
      </div>
    </div>
    <div>
      <div class="card">
        <h2>Definitions</h2>
        <p class="sub">The five terms that decide what a number means.</p>
        <ol class="steps">
          <li><h3>GDP, nominal vs real</h3>
            <p>Nominal GDP is at current prices (ADHB). Real growth is at
            constant 2010 prices — the growth chart is real, the rupiah chart
            is nominal.</p></li>
          <li><h3>Inflation (yoy)</h3>
            <p>The change in the Consumer Price Index against the same month a
            year earlier. Base year 2022=100; October 2025 IHK 109.04.</p></li>
          <li><h3>TPT — open unemployment rate</h3>
            <p>People without work who are looking for it, as a share of the
            labour force (Sakernas). It excludes the underemployed.</p></li>
          <li><h3>Poverty line</h3>
            <p>The cost of a minimum food basket plus a minimum of everything
            else: Rp609,160 per person per month in March 2025.</p></li>
          <li><h3>IPM — Human Development Index</h3>
            <p>Combines life expectancy, schooling and adjusted real
            expenditure per capita. 75.90 in 2025 is “high”.</p></li>
        </ol>
      </div>
      <div class="card" style="margin-top:16px">
        <h2>Corrections</h2>
        <p class="sub">BPS occasionally revises a release. This site was built
          from the releases as published on the dates above; if BPS revises
          one, the figure here is the release figure, not the revision. The
          overview page carries the build date (28 November 2026).</p>
        <div class="btnrow">
          <a class="btn" href="#/">Back to overview →</a>
        </div>
      </div>
    </div>
  </div>`;
}
