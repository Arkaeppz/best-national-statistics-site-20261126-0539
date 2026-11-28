// NusaStat data: every figure is a published BPS headline release (or a
// BPS figure relayed by the Ministry of Finance / Bank Indonesia), each
// carrying its source and year. Census and survey counts come from the
// release named; projections are labelled as projections. Nothing here is
// invented precision — where the release rounds, the site rounds the same way.

export const SITE = {
  name: 'NusaStat',
  tagline: 'Indonesia in numbers',
  updated: '28 November 2026',
};

// ---- Headline indicators (overview) ----
export const HEADLINES = [
  {
    id: 'population', label: 'Population', value: '284.67m',
    note: '4th largest in the world · 55.65% live on Java',
    source: 'BPS, SUPAS 2025', year: '2025',
  },
  {
    id: 'gdp', label: 'GDP', value: 'Rp22,139tn',
    note: 'Grew 5.03% in 2024 · per capita Rp78.62m (US$4,960)',
    source: 'BPS, BRS 17/02/2025', year: '2024',
  },
  {
    id: 'inflation', label: 'Inflation (yoy)', value: '2.86%',
    note: 'October 2025 · inside BI’s 2.5±1% target band',
    source: 'BPS, BRS 93/11/2025', year: '2025',
  },
  {
    id: 'unemployment', label: 'Unemployment (TPT)', value: '4.85%',
    note: 'August 2025 · 7.46 million people',
    source: 'BPS, Sakernas Aug 2025', year: '2025',
  },
  {
    id: 'poverty', label: 'Poverty rate', value: '8.47%',
    note: 'March 2025 · 23.85 million people',
    source: 'BPS, Susenas Mar 2025', year: '2025',
  },
  {
    id: 'hdi', label: 'Human Development Index', value: '75.90',
    note: '2025 · “high” category · up 0.88 pts on 2024',
    source: 'BPS, IPM release Nov 2025', year: '2025',
  },
];

// ---- Population ----
export const POPULATION_SERIES = [
  { label: '2010', value: 237.64, display: '237.64m', source: 'SP2010' },
  { label: '2015', value: 255.18, display: '255.18m', source: 'SUPAS 2015' },
  { label: '2020', value: 270.20, display: '270.20m', source: 'SP2020' },
  { label: '2025', value: 284.67, display: '284.67m', source: 'SUPAS 2025' },
];
export const POPULATION = {
  total: 284.67, totalDisplay: '284.67 million',
  growth: '1.08% a year (2020–2025), down from 1.43% (2010–2015)',
  javaShare: 55.65, javaPeople: 158.4,
  density: 'about 149 people per km²',
  landArea: '1,916,906 km²',
  source: 'BPS, SUPAS 2025 (BRS 51/05/2026)',
};
export const PROVINCES = [
  // BPS mid-2025 projections, millions; West Java verified at 50,759,003.
  { name: 'West Java', pop: 50.8, share: 17.8, note: 'Largest province — nearly 1 in 5 Indonesians' },
  { name: 'East Java', pop: 41.8, share: 14.7, note: '' },
  { name: 'Central Java', pop: 37.9, share: 13.3, note: '' },
  { name: 'North Sumatra', pop: 15.6, share: 5.5, note: 'Highest provincial inflation, Oct 2025: 4.97%' },
  { name: 'Banten', pop: 12.4, share: 4.4, note: '' },
  { name: 'DKI Jakarta', pop: 10.7, share: 3.8, note: 'Capital · highest IPM in 2025: 85.05' },
  { name: 'South Sulawesi', pop: 9.5, share: 3.3, note: '' },
  { name: 'Lampung', pop: 9.4, share: 3.3, note: '' },
  { name: 'South Sumatra', pop: 9.0, share: 3.2, note: '' },
  { name: 'Riau', pop: 7.0, share: 2.5, note: '' },
];
export const PROVINCE_SOURCE = 'BPS mid-2025 population projections (Dalam Angka 2026)';

// ---- Economy ----
export const GDP_GROWTH = [
  { label: '2020', value: -2.07, display: '-2.07%' },
  { label: '2021', value: 3.70, display: '3.70%' },
  { label: '2022', value: 5.31, display: '5.31%' },
  { label: '2023', value: 5.05, display: '5.05%' },
  { label: '2024', value: 5.03, display: '5.03%' },
];
export const GDP_NOMINAL = [
  { label: '2020', value: 15443.4, display: 'Rp15,443tn' },
  { label: '2021', value: 16976.7, display: 'Rp16,977tn' },
  { label: '2022', value: 19588.5, display: 'Rp19,589tn' },
  { label: '2023', value: 20892.4, display: 'Rp20,892tn' },
  { label: '2024', value: 22139.0, display: 'Rp22,139tn' },
];
export const GDP_SOURCE = 'BPS, Pertumbuhan Ekonomi Indonesia (BRS 17/02/2025)';
export const GDP_SECTORS = [
  { label: 'Manufacturing', value: 18.7, display: '18.7%', sub: 'of GDP, 2024' },
  { label: 'Wholesale & retail trade', value: 12.8, display: '12.8%', sub: 'of GDP, 2024' },
  { label: 'Agriculture, forestry & fishing', value: 12.5, display: '12.5%', sub: 'of GDP, 2024' },
  { label: 'Construction', value: 9.9, display: '9.9%', sub: 'of GDP, 2024' },
  { label: 'Mining & quarrying', value: 8.1, display: '8.1%', sub: 'of GDP, 2024' },
];
export const TRADE = [
  { year: 2021, exports: 231.61, imports: 196.27, surplus: 35.34 },
  { year: 2022, exports: 291.90, imports: 237.44, surplus: 54.46 },
  { year: 2023, exports: 258.82, imports: 221.93, surplus: 36.89 },
  { year: 2024, exports: 264.70, imports: 233.66, surplus: 31.04 },
];
export const TRADE_SOURCE = 'BPS (via Ministry of Finance, 16 Jan 2025)';
export const TRADE_NOTES = [
  'Exports +2.29% in 2024; imports +11.07% — the surplus narrowed from US$36.89bn (2023) to US$31.04bn.',
  'Fifth straight annual surplus (2020–2024); the monthly surplus streak ran 55 months to November 2024.',
  'Non-oil exports 2024: US$248.83bn; oil & gas exports: US$15.89bn (BPS via Ministry of Trade).',
];

// ---- Prices ----
export const INFLATION_MONTHLY_2025 = [
  { label: 'Jan', value: 0.76, display: '0.76%' },
  { label: 'Feb', value: -0.09, display: '-0.09%' },
  { label: 'Mar', value: 1.03, display: '1.03%' },
  { label: 'Apr', value: 1.95, display: '1.95%' },
  { label: 'May', value: 1.60, display: '1.60%' },
  { label: 'Jun', value: 1.87, display: '1.87%' },
  { label: 'Jul', value: 2.37, display: '2.37%' },
  { label: 'Aug', value: 2.31, display: '2.31%' },
  { label: 'Sep', value: 2.65, display: '2.65%' },
  { label: 'Oct', value: 2.86, display: '2.86%' },
];
export const INFLATION_ANNUAL = [
  { label: '2020', value: 1.68, display: '1.68%' },
  { label: '2021', value: 1.87, display: '1.87%' },
  { label: '2022', value: 5.51, display: '5.51%' },
  { label: '2023', value: 2.61, display: '2.61%' },
  { label: '2024', value: 1.57, display: '1.57%' },
];
export const CPI_OCT_2025 = {
  index: '109.04', base: '2022=100', mtm: '0.28%', ytd: '2.10%', yoy: '2.86%',
  core: '2.36%', volatileFood: '6.59%', administered: '1.45%',
  foodGroup: '4.99%', source: 'BPS, BRS 93/11/2025 (3 Nov 2025)',
};
export const INFLATION_EXTREMES = [
  { place: 'North Sumatra', value: '4.97%', kind: 'Highest province, yoy Oct 2025' },
  { place: 'Papua', value: '0.53%', kind: 'Lowest province, yoy Oct 2025' },
  { place: 'Kerinci (Jambi)', value: '6.70%', kind: 'Highest district/city, yoy Oct 2025' },
  { place: 'Bandar Lampung', value: '0.43%', kind: 'Lowest district/city, yoy Oct 2025' },
];

// ---- Labour ----
export const TPT_SERIES = [
  { label: '2020', value: 7.07, display: '7.07%' },
  { label: '2021', value: 6.49, display: '6.49%' },
  { label: '2022', value: 5.86, display: '5.86%' },
  { label: '2023', value: 5.45, display: '5.45%' },
  { label: '2024', value: 4.91, display: '4.91%' },
  { label: 'Aug 2025', value: 4.85, display: '4.85%' },
];
export const LABOUR_AUG_2025 = {
  tpt: '4.85%', unemployed: '7.46 million', tptFeb2025: '4.76%',
  tpak: '70.59%', informal: '57.80% (84.58 million workers)',
  partTime: '24.77%', underemployed: '7.91% (11.60 million)',
  fullTime: '67.32%', avgWage: 'Rp3.33 million a month',
  source: 'BPS, Keadaan Ketenagakerjaan Indonesia Agustus 2025 (Sakernas)',
};
export const LABOUR_NOV_2025 = {
  tpt: '4.74%', employed: '147.91 million', labourForce: '155.27 million',
  unemployed: '7.35 million', tpak: '70.95%',
  topSectors: 'Agriculture, trade & manufacturing employ 60.52% of workers',
  source: 'BPS, quarterly labour release (Nov 2025)',
};

// ---- Poverty & welfare ----
export const POVERTY_SERIES = [
  { label: 'Mar 2023', value: 9.36, display: '9.36%' },
  { label: 'Sep 2023', value: 9.36, display: '9.36%' },
  { label: 'Mar 2024', value: 9.03, display: '9.03%' },
  { label: 'Sep 2024', value: 8.57, display: '8.57%' },
  { label: 'Mar 2025', value: 8.47, display: '8.47%' },
  { label: 'Sep 2025', value: 8.25, display: '8.25%' },
];
export const POVERTY_MAR_2025 = {
  rate: '8.47%', people: '23.85 million', line: 'Rp609,160 per person per month',
  linePerDay: 'about Rp20,305 a day', urban: '6.73%', rural: '11.03%',
  gini: '0.375', giniSep2025: '0.363', source: 'BPS, Susenas Mar 2025 (released 25 Jul 2025)',
};
export const HDI = {
  value2025: 75.90, value2024: 75.02, change: '+0.88 pts',
  highest: 'DKI Jakarta 85.05', lowest: 'Papua Pegunungan 54.91',
  category: 'High', source: 'BPS, IPM release (5 Nov 2025)',
};

// ---- Latest releases (overview) ----
export const RELEASES = [
  { date: '3 Nov 2025', title: 'Consumer prices, October 2025 — inflation 2.86% yoy', ref: 'BRS 93/11/2025' },
  { date: '5 Nov 2025', title: 'Labour force, August 2025 — TPT 4.85%', ref: 'Sakernas' },
  { date: '5 Nov 2025', title: 'Human Development Index 2025 — 75.90', ref: 'BPS' },
  { date: '25 Jul 2025', title: 'Poverty, March 2025 — 8.47%, 23.85 million people', ref: 'Susenas' },
  { date: '5 May 2026', title: 'Population, SUPAS 2025 — 284.67 million', ref: 'BRS 51/05/2026' },
  { date: '5 Feb 2025', title: 'GDP 2024 — Rp22,139tn, growth 5.03%', ref: 'BRS 17/02/2025' },
];

// ---- Explorer indicators ----
export const EXPLORER = [
  {
    id: 'gdp', name: 'GDP growth (% yoy)', unit: '%',
    source: 'BPS, Pertumbuhan Ekonomi (BRS 17/02/2025)',
    series: [
      { year: '2020', value: -2.07 }, { year: '2021', value: 3.70 },
      { year: '2022', value: 5.31 }, { year: '2023', value: 5.05 },
      { year: '2024', value: 5.03 },
    ],
  },
  {
    id: 'inflation', name: 'Inflation, year-on-year (%)', unit: '%',
    source: 'BPS, IHK (BRS 93/11/2025 for 2025)',
    series: [
      { year: '2020', value: 1.68 }, { year: '2021', value: 1.87 },
      { year: '2022', value: 5.51 }, { year: '2023', value: 2.61 },
      { year: '2024', value: 1.57 }, { year: 'Oct 2025', value: 2.86 },
    ],
  },
  {
    id: 'poverty', name: 'Poverty rate (%)', unit: '%',
    source: 'BPS, Susenas (Mar & Sep releases)',
    series: [
      { year: 'Mar 2023', value: 9.36 }, { year: 'Sep 2023', value: 9.36 },
      { year: 'Mar 2024', value: 9.03 }, { year: 'Sep 2024', value: 8.57 },
      { year: 'Mar 2025', value: 8.47 }, { year: 'Sep 2025', value: 8.25 },
    ],
  },
  {
    id: 'unemployment', name: 'Open unemployment, TPT (%)', unit: '%',
    source: 'BPS, Sakernas (August each year)',
    series: [
      { year: '2020', value: 7.07 }, { year: '2021', value: 6.49 },
      { year: '2022', value: 5.86 }, { year: '2023', value: 5.45 },
      { year: '2024', value: 4.91 }, { year: 'Aug 2025', value: 4.85 },
    ],
  },
  {
    id: 'hdi', name: 'Human Development Index', unit: 'pts',
    source: 'BPS, IPM releases',
    series: [
      { year: '2020', value: 71.94 }, { year: '2021', value: 72.29 },
      { year: '2022', value: 73.37 }, { year: '2023', value: 74.39 },
      { year: '2024', value: 75.02 }, { year: '2025', value: 75.90 },
    ],
  },
  {
    id: 'population', name: 'Population (million)', unit: 'm',
    source: 'BPS, SP2010 / SUPAS 2015 / SP2020 / SUPAS 2025',
    series: [
      { year: '2010', value: 237.64 }, { year: '2015', value: 255.18 },
      { year: '2020', value: 270.20 }, { year: '2025', value: 284.67 },
    ],
  },
  {
    id: 'exports', name: 'Exports (US$ billion)', unit: 'US$ bn',
    source: 'BPS (via Ministry of Finance)',
    series: [
      { year: '2021', value: 231.61 }, { year: '2022', value: 291.90 },
      { year: '2023', value: 258.82 }, { year: '2024', value: 264.70 },
    ],
  },
];
