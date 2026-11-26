// Router and state for Japan in Numbers. Hash routes: #/ (overview),
// #/population, #/economy, #/labour, #/prices, #/regions. State is kept
// here and passed to the views; re-rendering keeps the search box focused
// while the user types.
import { VIEWS, mount } from './views.js';

const state = {
  year: 2024,
  region: 'All',
  search: '',
  sort: { key: 'pop', dir: -1 },
  showCore: true,
  gdpMode: 'nominal',
};

const NAV = [
  ['#/', 'Overview'],
  ['#/population', 'Population'],
  ['#/economy', 'Economy'],
  ['#/labour', 'Labour'],
  ['#/prices', 'Prices'],
  ['#/regions', 'Regions'],
];

function route() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return VIEWS[hash] ? hash : '/';
}

function render() {
  const r = route();
  const view = VIEWS[r];
  const searchWasFocused = document.activeElement && document.activeElement.id === 'pref-search';
  const app = document.getElementById('view');
  app.innerHTML = `<h1>${view.title}</h1>` + view.render(state);
  document.querySelectorAll('#main-nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${r}`);
    if (a.getAttribute('href') === `#${r}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = `${view.title} — Japan in Numbers`;
  mount(r, state, render);
  if (searchWasFocused) {
    const box = document.getElementById('pref-search');
    if (box) {
      box.focus();
      box.setSelectionRange(box.value.length, box.value.length);
    }
  }
}

document.getElementById('main-nav').innerHTML = NAV.map(([href, label]) => `<a href="${href}">${label}</a>`).join('');
window.addEventListener('hashchange', render);
render();
