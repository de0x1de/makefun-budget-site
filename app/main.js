// Router and event wiring for HearthLedger. Hash routes keep every page
// reachable by a link with no server and no network request.

import { state, addTransaction, deleteTransaction, setBudgetLimit, addToGoal, toggleBillPaid } from './store.js';
import { dashboardView, ledgerView, budgetsView, goalsView, splitSummary } from './views.js';
import { totalIncome } from './store.js';

const app = document.getElementById('app');
const navLinks = document.querySelectorAll('nav a');

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return ['/', '/ledger', '/budgets', '/goals'].includes(hash) ? hash : '/';
}

function render() {
  const route = currentRoute();
  navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + route));
  if (route === '/ledger') app.innerHTML = ledgerView();
  else if (route === '/budgets') app.innerHTML = budgetsView();
  else if (route === '/goals') app.innerHTML = goalsView();
  else app.innerHTML = dashboardView();
  wireEvents(route);
  window.scrollTo(0, 0);
}

function wireEvents(route) {
  if (route === '/ledger') {
    const form = document.getElementById('add-form');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const ok = addTransaction({
        date: data.get('date'),
        text: String(data.get('text') || ''),
        category: String(data.get('category')),
        kind: String(data.get('kind')),
        amount: data.get('amount'),
      });
      if (ok) render();
    });
    const filter = document.getElementById('filter-cat');
    filter.value = state.filterCategory;
    filter.addEventListener('change', () => { state.filterCategory = filter.value; render(); });
    const search = document.getElementById('search-box');
    search.addEventListener('input', () => {
      state.search = search.value;
      const pos = search.selectionStart;
      render();
      const again = document.getElementById('search-box');
      again.focus();
      again.setSelectionRange(pos, pos);
    });
    app.querySelectorAll('[data-delete]').forEach((btn) =>
      btn.addEventListener('click', () => { deleteTransaction(Number(btn.dataset.delete)); render(); }));
  }
  if (route === '/budgets') {
    const out = document.getElementById('split-out');
    out.textContent = splitSummary(totalIncome());
    document.getElementById('split-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const income = Number(new FormData(event.target).get('income')) || 0;
      out.textContent = splitSummary(income);
    });
    app.querySelectorAll('[data-limit]').forEach((form) =>
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        setBudgetLimit(form.dataset.limit, new FormData(form).get('limit'));
        render();
      }));
  }
  if (route === '/goals') {
    app.querySelectorAll('[data-goal]').forEach((form) =>
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        addToGoal(form.dataset.goal, new FormData(form).get('amount'));
        render();
      }));
    app.querySelectorAll('[data-bill]').forEach((btn) =>
      btn.addEventListener('click', () => { toggleBillPaid(btn.dataset.bill); render(); }));
  }
}

window.addEventListener('hashchange', render);
render();
