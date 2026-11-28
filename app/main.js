// Hartono Home Budget — hash router. window.__shotReady flips true once a
// page is on screen, so a screenshot script knows when to capture.
import { dashboard, categoriesPage, transactionsPage, goalsPage, plannerPage, aboutPage, missing } from './views.js';

const app = document.getElementById('app');

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const path = hash.slice(1);
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const key = a.getAttribute('data-nav');
    a.classList.toggle('active', (key === '' && path === '/') || (key !== '' && path === '/' + key));
  });
  let html;
  let title = 'Hartono Home Budget';
  if (path === '/') { html = dashboard(); title = 'Hartono Home Budget — November 2026'; }
  else if (path === '/categories') { html = categoriesPage(); title = 'Categories | Hartono Home Budget'; }
  else if (path === '/transactions') { html = transactionsPage(); title = 'Transactions | Hartono Home Budget'; }
  else if (path === '/goals') { html = goalsPage(); title = 'Savings goals | Hartono Home Budget'; }
  else if (path === '/planner') { html = plannerPage(); title = '50/30/20 plan | Hartono Home Budget'; }
  else if (path === '/about') { html = aboutPage(); title = 'About | Hartono Home Budget'; }
  else { html = missing(); title = 'Not found | Hartono Home Budget'; }
  document.title = title;
  app.innerHTML = html;
  const sel = document.getElementById('tx-filter');
  if (sel) sel.addEventListener('change', () => { app.innerHTML = transactionsPage(sel.value); bindFilter(sel.value); });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function bindFilter(value) {
  const sel = document.getElementById('tx-filter');
  if (sel) sel.addEventListener('change', () => { app.innerHTML = transactionsPage(sel.value); bindFilter(sel.value); });
}

window.addEventListener('hashchange', render);
render();
