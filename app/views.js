// Page renderers for Japan in Numbers. Each view returns HTML for the
// route; mount() wires the controls after the HTML is in the page.
// State lives in main.js and is passed in; controls update it and ask
// main.js to re-render, so every control visibly changes the page.
import {
  YEARS, POPULATION, BIRTHS, DEATHS, AGE_2024, GDP_NOMINAL, GDP_REAL_GROWTH,
  EXPORTS, IMPORTS, GOV_DEBT, UNEMPLOYMENT, EMPLOYED, JOB_RATIO,
  CPI_ALL, CPI_CORE, EXPORT_DESTINATIONS, PREFECTURES, REGIONS,
  KEY_FIGURES_2024, valueAt, changeSince,
} from './data.js';
import { lineChart, barChart } from './charts.js';

const fmt = (n, d = 2) => Number(n).toFixed(d);
const fmtInt = (n) => n.toLocaleString('en-US');

function yearSelect(year) {
  const opts = YEARS.map((y) => `<option value="${y}"${y === year ? ' selected' : ''}>${y}</option>`).join('');
  return `<label class="year-pick">Year in focus <select id="year-select" aria-label="Year in focus">${opts}</select></label>`;
}

function kpi(label, value, note) {
  return `<div class="kpi"><div class="kpi-value">${value}</div><div class="kpi-label">${label}</div><div class="kpi-note">${note}</div></div>`;
}

function section(title, body, note = '') {
  return `<section class="card"><h2>${title}</h2>${body}${note ? `<p class="source">${note}</p>` : ''}</section>`;
}

function yearPanel(year, rows) {
  const items = rows.map(([l, v]) => `<tr><th scope="row">${l}</th><td>${v}</td></tr>`).join('');
  return `<table class="facts"><caption>Figures for ${year}</caption>${items}</table>`;
}

function renderOverview(state) {
  const y = state.year;
  const pop = valueAt(POPULATION, y);
  const gdp = valueAt(GDP_NOMINAL, y);
  const un = valueAt(UNEMPLOYMENT, y);
  const cpi = valueAt(CPI_ALL, y);
  const cards = KEY_FIGURES_2024.map((f) => kpi(f.label, f.value, f.note)).join('');
  return `
  <p class="lede">Japan's official statistics in one place: population, the economy, jobs, prices and all 47 prefectures, drawn from the Statistics Bureau, the Cabinet Office and other publishing agencies. Pick a year to see that year's figures everywhere.</p>
  <div class="controls">${yearSelect(y)}</div>
  <div class="kpi-grid">${cards}</div>
  ${section('Population is shrinking every year',
    lineChart({ years: YEARS, series: [{ label: 'Population', values: POPULATION, color: '#1d4ed8' }], unit: 'm', highlightYear: y }),
    `Population, 1 October estimates, millions. In ${y} it was ${fmt(pop)} million, ${changeSince(POPULATION, y, 1) !== null ? (changeSince(POPULATION, y, 1) < 0 ? '' : '+') + changeSince(POPULATION, y, 1).toFixed(2) + '% on the year before' : 'the latest published figure'}. Source: Statistics Bureau of Japan.`)}
  ${section('The economy at a glance',
    lineChart({ years: YEARS, series: [{ label: 'Nominal GDP', values: GDP_NOMINAL, color: '#b91c1c' }], unit: ' ¥tr', highlightYear: y }),
    `Nominal GDP in ${y} was ¥${fmt(gdp, 1)} trillion. Unemployment ${fmt(un, 1)}%, consumer prices ${cpi >= 0 ? '+' : ''}${fmt(cpi, 1)}% year on year. Sources: Cabinet Office; Statistics Bureau.`)}
  <div class="link-grid">
    <a class="link-card" href="#/population"><strong>Population</strong><span>Births, deaths and the age pyramid</span></a>
    <a class="link-card" href="#/economy"><strong>Economy</strong><span>GDP, trade and government debt</span></a>
    <a class="link-card" href="#/labour"><strong>Labour</strong><span>Jobs, unemployment and vacancies</span></a>
    <a class="link-card" href="#/prices"><strong>Prices</strong><span>Inflation, headline and core</span></a>
    <a class="link-card" href="#/regions"><strong>Regions</strong><span>All 47 prefectures compared</span></a>
  </div>`;
}

function renderPopulation(state) {
  const y = state.year;
  const pop = valueAt(POPULATION, y);
  const b = valueAt(BIRTHS, y);
  const d = valueAt(DEATHS, y);
  const nat = b - d;
  const ageRows = AGE_2024.map((a) => `${a.group}: ${a.value}m (${a.share}%)`).join(' · ');
  return `
  <p class="lede">Japan's population has fallen every year since 2011. Fewer babies are born than people die, and almost three in ten residents are 65 or older.</p>
  <div class="controls">${yearSelect(y)}</div>
  <div class="two-col">
    <div>${section('Population, 2015–2024',
      lineChart({ years: YEARS, series: [{ label: 'Population', values: POPULATION, color: '#1d4ed8' }], unit: 'm', highlightYear: y }),
      '1 October estimates, millions. Source: Statistics Bureau of Japan.')}</div>
    <div>${section(`Year in focus: ${y}`,
      yearPanel(y, [
        ['Population', `${fmt(pop)} million`],
        ['Change on 2015', `${(pop - POPULATION[0]).toFixed(2)} million (${(((pop - POPULATION[0]) / POPULATION[0]) * 100).toFixed(1)}%)`],
        ['Births', `${fmtInt(b * 1000)}`],
        ['Deaths', `${fmtInt(d * 1000)}`],
        ['Natural change', `${nat >= 0 ? '+' : ''}${fmtInt(nat * 1000)}`],
      ]),
      'Sources: Statistics Bureau; MHLW vital statistics.')}</div>
  </div>
  ${section('Births vs deaths — the gap keeps widening',
    lineChart({ years: YEARS, series: [
      { label: 'Births', values: BIRTHS, color: '#1d4ed8' },
      { label: 'Deaths', values: DEATHS, color: '#b91c1c' },
    ], unit: 'k', highlightYear: y }),
    'Thousands per year. In 2024 there were 721,000 births and 1,619,000 deaths — a natural decrease of about 898,000, the largest on record. Source: MHLW.')}
  ${section('Age structure, 2024',
    barChart({ items: AGE_2024.map((a) => ({ label: a.group, value: a.value })), unit: 'm', barColor: '#1d4ed8' }),
    `Millions of people. ${ageRows}. Median age is about 49 — among the highest in the world. Source: Statistics Bureau.`)}`;
}

function renderEconomy(state) {
  const y = state.year;
  const gdp = valueAt(GDP_NOMINAL, y);
  const growth = valueAt(GDP_REAL_GROWTH, y);
  const debt = valueAt(GOV_DEBT, y);
  const bal = valueAt(EXPORTS, y) - valueAt(IMPORTS, y);
  const mode = state.gdpMode;
  const mainChart = mode === 'nominal'
    ? lineChart({ years: YEARS, series: [{ label: 'Nominal GDP', values: GDP_NOMINAL, color: '#b91c1c' }], unit: ' ¥tr', highlightYear: y })
    : lineChart({ years: YEARS, series: [{ label: 'Real growth', values: GDP_REAL_GROWTH, color: '#047857' }], unit: '%', highlightYear: y });
  return `
  <p class="lede">Japan is the world's fourth-largest economy. Nominal GDP passed ¥600 trillion in 2024, but real growth was flat and the government owes more than twice annual GDP.</p>
  <div class="controls">${yearSelect(y)}
    <span class="seg" role="group" aria-label="GDP chart">
      <button type="button" data-gdp="nominal" class="${mode === 'nominal' ? 'on' : ''}">Nominal GDP (¥tr)</button>
      <button type="button" data-gdp="real" class="${mode === 'real' ? 'on' : ''}">Real growth (%)</button>
    </span>
  </div>
  <div class="two-col">
    <div>${section(mode === 'nominal' ? 'Nominal GDP, 2015–2024' : 'Real GDP growth, 2015–2024',
      mainChart,
      mode === 'nominal'
        ? 'Trillion yen, calendar year. The 2020 dip is the COVID shock; the 2023–24 rise is mostly price effects. Source: Cabinet Office.'
        : 'Percent year on year. Real GDP shrank 4.2% in 2020 and 0.1% in 2024. Source: Cabinet Office.')}</div>
    <div>${section(`Year in focus: ${y}`,
      yearPanel(y, [
        ['Nominal GDP', `¥${fmt(gdp, 1)} trillion`],
        ['Real GDP growth', `${growth >= 0 ? '+' : ''}${fmt(growth, 1)}%`],
        ['Exports', `¥${fmt(valueAt(EXPORTS, y), 1)} trillion`],
        ['Imports', `¥${fmt(valueAt(IMPORTS, y), 1)} trillion`],
        ['Trade balance', `${bal >= 0 ? '+' : '−'}¥${fmt(Math.abs(bal), 1)} trillion`],
        ['Govt debt', `${debt}% of GDP`],
      ]),
      'Sources: Cabinet Office; Ministry of Finance; IMF.')}</div>
  </div>
  ${section('Exports vs imports',
    lineChart({ years: YEARS, series: [
      { label: 'Exports', values: EXPORTS, color: '#1d4ed8' },
      { label: 'Imports', values: IMPORTS, color: '#b91c1c' },
    ], unit: ' ¥tr', highlightYear: y }),
    'Trillion yen, customs basis. Japan has run a trade deficit every year since 2021, driven by energy import costs. Source: Ministry of Finance.')}
  ${section('Where exports go, 2024',
    barChart({ items: EXPORT_DESTINATIONS.map((d) => ({ label: d.name, value: d.share })), unit: '%', barColor: '#1d4ed8' }),
    'Share of total exports. The United States (20.0%) and China (17.6%) take nearly two fifths of Japan’s exports. Source: Ministry of Finance.')}
  ${section('Government debt',
    lineChart({ years: YEARS, series: [{ label: 'Gross debt', values: GOV_DEBT, color: '#6d28d9' }], unit: '% GDP', highlightYear: y }),
    'General government gross debt, percent of GDP — the highest ratio of any advanced economy. Source: IMF.')}`;
}

function renderLabour(state) {
  const y = state.year;
  return `
  <p class="lede">Japan's job market is tight: unemployment has stayed below 3% since 2017, employers report more openings than applicants, and 67.9 million people were in work in 2024.</p>
  <div class="controls">${yearSelect(y)}</div>
  <div class="two-col">
    <div>${section('Unemployment, 2015–2024',
      lineChart({ years: YEARS, series: [{ label: 'Unemployment', values: UNEMPLOYMENT, color: '#1d4ed8' }], unit: '%', highlightYear: y }),
      'Percent, annual average. The rate rose in 2020 with COVID and has been 2.5–2.6% since 2022. Source: Statistics Bureau.')}</div>
    <div>${section(`Year in focus: ${y}`,
      yearPanel(y, [
        ['Unemployment rate', `${fmt(valueAt(UNEMPLOYMENT, y), 1)}%`],
        ['Employed persons', `${fmt(valueAt(EMPLOYED, y), 2)} million`],
        ['Job openings ratio', `${fmt(valueAt(JOB_RATIO, y), 2)} openings per applicant`],
      ]),
      'Sources: Statistics Bureau; MHLW.')}</div>
  </div>
  ${section('People in work',
    lineChart({ years: YEARS, series: [{ label: 'Employed', values: EMPLOYED, color: '#047857' }], unit: 'm', highlightYear: y }),
    'Millions, annual average. Employment kept rising even as the population shrank, as more women and older people joined the workforce. Source: Statistics Bureau.')}
  ${section('Job openings per applicant',
    lineChart({ years: YEARS, series: [{ label: 'Openings ratio', values: JOB_RATIO, color: '#b45309' }], unit: '', highlightYear: y }),
    'Effective job openings-to-applicants ratio. Above 1.0 means more openings than job seekers — true in every year shown. Source: MHLW.')}`;
}

function renderPrices(state) {
  const y = state.year;
  const showCore = state.showCore;
  const series = [{ label: 'All items', values: CPI_ALL, color: '#1d4ed8' }];
  if (showCore) series.push({ label: 'Core (excl. fresh food)', values: CPI_CORE, color: '#b91c1c' });
  return `
  <p class="lede">After two decades of near-zero inflation, prices rose sharply from 2022: 3.3% in 2023 and 2.7% in 2024. Food and energy drove the rise; the Bank of Japan ended negative rates in March 2024.</p>
  <div class="controls">${yearSelect(y)}
    <label class="check"><input type="checkbox" id="core-toggle"${showCore ? ' checked' : ''}> Show core CPI (excl. fresh food)</label>
  </div>
  <div class="two-col">
    <div>${section('Consumer price inflation, 2015–2024',
      lineChart({ years: YEARS, series, unit: '%', highlightYear: y }),
      'Percent year on year. 2023’s 3.3% was the fastest since 1982. Source: Statistics Bureau.')}</div>
    <div>${section(`Year in focus: ${y}`,
      yearPanel(y, [
        ['CPI, all items', `${valueAt(CPI_ALL, y) >= 0 ? '+' : ''}${fmt(valueAt(CPI_ALL, y), 1)}%`],
        ['CPI, core (excl. fresh food)', `${valueAt(CPI_CORE, y) >= 0 ? '+' : ''}${fmt(valueAt(CPI_CORE, y), 1)}%`],
        ['Cumulative price rise since 2015', `+${((CPI_ALL.slice(0, YEARS.indexOf(y) + 1).reduce((a, v) => a * (1 + v / 100), 1) - 1) * 100).toFixed(1)}%`],
      ]),
      'Cumulative rise is computed from the annual rates shown. Source: Statistics Bureau.')}</div>
  </div>
  ${section('What the numbers mean',
    `<p>Japan spent most of the 2010s fighting <em>deflation</em> — prices flat or falling. The 2022–24 surge came from a weak yen pushing up import costs and from food prices, including a sharp rise in rice prices in 2024. Core inflation (excluding volatile fresh food) tracked headline closely in 2023–24, which is why the Bank of Japan judged the rise to be broad-based rather than a one-off.</p>`,
    'Sources: Statistics Bureau; Bank of Japan.')}`;
}

function density(p) {
  return Math.round((p.pop * 1e6) / p.area);
}

function renderRegions(state) {
  const region = state.region;
  const q = state.search.trim().toLowerCase();
  let rows = PREFECTURES.filter((p) => (region === 'All' || p.region === region) && (q === '' || p.name.toLowerCase().includes(q)));
  const total = PREFECTURES.reduce((a, p) => a + p.pop, 0);
  const key = state.sort.key;
  const dir = state.sort.dir;
  rows = [...rows].sort((a, b) => {
    let va; let vb;
    if (key === 'name') { va = a.name; vb = b.name; }
    else if (key === 'density') { va = density(a); vb = density(b); }
    else if (key === 'area') { va = a.area; vb = b.area; }
    else { va = a.pop; vb = b.pop; }
    return (va < vb ? -1 : va > vb ? 1 : 0) * dir;
  });
  const top10 = [...PREFECTURES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const opt = REGIONS.map((r) => `<option value="${r}"${r === region ? ' selected' : ''}>${r}</option>`).join('');
  const arrow = (k) => (state.sort.key === k ? (dir === -1 ? ' ▼' : ' ▲') : '');
  const body = rows.map((p) => `<tr><td>${p.name}</td><td>${p.region}</td><td class="num">${p.pop.toFixed(2)}</td><td class="num">${fmtInt(p.area)}</td><td class="num">${fmtInt(density(p))}</td><td class="num">${((p.pop / total) * 100).toFixed(1)}%</td></tr>`).join('')
    || `<tr><td colspan="6">No prefectures match that filter.</td></tr>`;
  return `
  <p class="lede">Japan has 47 prefectures. Tokyo alone holds 14.2 million people — more than one in nine residents — while Hokkaido, the largest by area, has about 61 people per square kilometre.</p>
  <div class="controls">
    <label class="year-pick">Region <select id="region-select" aria-label="Region filter">${opt}</select></label>
    <label class="year-pick">Search <input id="pref-search" type="search" placeholder="e.g. Kyoto" value="${state.search.replace(/"/g, '&quot;')}" aria-label="Search prefectures"></label>
    <span class="count">${rows.length} of 47 prefectures</span>
  </div>
  ${section('Largest prefectures by population',
    barChart({ items: top10.map((p) => ({ label: p.name, value: p.pop })), unit: 'm', barColor: '#1d4ed8' }),
    'Population, millions, 2024 estimates. Source: Statistics Bureau.')}
  ${section('All prefectures, 2024',
    `<table class="pref-table">
      <thead><tr>
        <th><button type="button" data-sort="name">Prefecture${arrow('name')}</button></th>
        <th><button type="button" data-sort="region">Region</button></th>
        <th><button type="button" data-sort="pop">Population (m)${arrow('pop')}</button></th>
        <th><button type="button" data-sort="area">Area (km²)${arrow('area')}</button></th>
        <th><button type="button" data-sort="density">Density (/km²)${arrow('density')}</button></th>
        <th>Share</th>
      </tr></thead>
      <tbody>${body}</tbody>
    </table>`,
    'Population: 2024 estimates, millions. Density is computed from population and area. Prefecture figures are rounded estimates; they sum to about 124.5 million against the national estimate of 124.0 million. Sources: Statistics Bureau.')}`;
}

export const VIEWS = {
  '/': { title: 'Japan at a glance', render: renderOverview },
  '/population': { title: 'Population', render: renderPopulation },
  '/economy': { title: 'Economy', render: renderEconomy },
  '/labour': { title: 'Labour', render: renderLabour },
  '/prices': { title: 'Prices', render: renderPrices },
  '/regions': { title: 'Regions', render: renderRegions },
};

export function mount(route, state, rerender) {
  const yearSel = document.getElementById('year-select');
  if (yearSel) yearSel.addEventListener('change', () => { state.year = Number(yearSel.value); rerender(); });
  document.querySelectorAll('[data-gdp]').forEach((b) => b.addEventListener('click', () => {
    state.gdpMode = b.getAttribute('data-gdp');
    rerender();
  }));
  const core = document.getElementById('core-toggle');
  if (core) core.addEventListener('change', () => { state.showCore = core.checked; rerender(); });
  const regionSel = document.getElementById('region-select');
  if (regionSel) regionSel.addEventListener('change', () => { state.region = regionSel.value; rerender(); });
  const search = document.getElementById('pref-search');
  if (search) search.addEventListener('input', () => { state.search = search.value; rerender(); });
  document.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
    const k = b.getAttribute('data-sort');
    if (k === 'region') return;
    if (state.sort.key === k) state.sort.dir *= -1;
    else { state.sort = { key: k, dir: k === 'name' ? 1 : -1 }; }
    rerender();
  }));
}
