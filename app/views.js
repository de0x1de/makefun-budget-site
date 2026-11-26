// The four views of HearthLedger. Each view is a function returning HTML
// built from the live store, so every number on screen is computed, never
// typed in twice.

import { CATEGORIES, HOUSEHOLD, MONTH_HISTORY, TIPS } from './data.js';
import { barChart, donutChart } from './charts.js';
import {
  balanceLeft, budgetRows, categoryById, formatMoney, savingsRate,
  spentByCategory, state, totalIncome, totalSaved, totalSpent, upcomingBillsTotal,
} from './store.js';

function progressBar(pct, color) {
  return '<div class="bar"><span style="width:' + Math.min(100, pct) + '%;background:' + color + '"></span></div>';
}

export function dashboardView() {
  const rows = budgetRows().slice(0, 5);
  const recent = state.transactions.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  return (
    '<section class="hero"><h1>' + HOUSEHOLD.monthLabel + ' at a glance</h1>' +
    '<p>' + HOUSEHOLD.name + ' — ' + HOUSEHOLD.members.join(' · ') + '. ' + HOUSEHOLD.paydayNote + '</p></section>' +
    '<section class="cards">' +
    '<article class="card"><h2>Income in</h2><p class="big">' + formatMoney(totalIncome()) + '</p><p>Salary $3,420 + freelance $1,420</p></article>' +
    '<article class="card"><h2>Spent so far</h2><p class="big">' + formatMoney(totalSpent()) + '</p><p>Across ' + state.transactions.filter((t) => t.amount < 0 && t.category !== 'savings').length + ' purchases and bills</p></article>' +
    '<article class="card"><h2>Saved</h2><p class="big">' + formatMoney(totalSaved()) + '</p><p>Savings rate ' + savingsRate() + '% of income</p></article>' +
    '<article class="card accent"><h2>Left to spend</h2><p class="big">' + formatMoney(balanceLeft()) + '</p><p>After ' + formatMoney(upcomingBillsTotal()) + ' of bills still due</p></article>' +
    '</section>' +
    '<section class="panel"><h2>Six months: income vs spending</h2>' + barChart(MONTH_HISTORY) +
    '<p class="note">November is still open: spending so far is ' + formatMoney(totalSpent()) + ' with five days left.</p></section>' +
    '<section class="grid2"><article class="panel"><h2>Where the money went</h2>' + donutChart(spentByCategory(), CATEGORIES) + '</article>' +
    '<article class="panel"><h2>Budget progress — top five</h2>' +
    rows.map((r) => {
      const cat = categoryById(r.category);
      return '<div class="brow"><div class="brow-head"><span>' + cat.label + '</span><span>' + formatMoney(r.used) + ' of ' + formatMoney(r.limit) + '</span></div>' + progressBar(r.pct, cat.color) + '</div>';
    }).join('') +
    '<p><a href="#/budgets">See all budgets and change a limit →</a></p></article></section>' +
    '<section class="panel"><h2>Latest activity</h2><ul class="txlist">' +
    recent.map((t) => '<li><span>' + t.date.slice(5) + ' · ' + t.text + '</span><strong class="' + (t.amount > 0 ? 'pos' : '') + '">' + formatMoney(t.amount) + '</strong></li>').join('') +
    '</ul><p><a href="#/ledger">Open the full ledger →</a></p></section>' +
    '<section class="panel tips"><h2>Three things worth knowing</h2><ul>' + TIPS.map((t) => '<li>' + t + '</li>').join('') + '</ul></section>'
  );
}

export function ledgerView() {
  const options = CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.label + '</option>').join('');
  const filterOptions = '<option value="all">All categories</option>' + options;
  const rows = state.transactions
    .filter((t) => state.filterCategory === 'all' || t.category === state.filterCategory)
    .filter((t) => t.text.toLowerCase().includes(state.search.toLowerCase()))
    .slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    '<section class="hero"><h1>Ledger — every dollar, dated</h1><p>Add an entry and the dashboard, budgets and charts update immediately. Entries are kept for this visit.</p></section>' +
    '<form id="add-form" class="panel formgrid">' +
    '<label>Date <input type="date" name="date" value="2026-11-25" required></label>' +
    '<label>Description <input type="text" name="text" placeholder="e.g. Green Basket Market" required></label>' +
    '<label>Category <select name="category">' + options + '</select></label>' +
    '<label>Type <select name="kind"><option value="out">Money out</option><option value="income">Money in</option></select></label>' +
    '<label>Amount $ <input type="number" name="amount" min="1" step="1" placeholder="48" required></label>' +
    '<button type="submit" class="btn">Add entry</button></form>' +
    '<section class="panel"><div class="tools"><label>Filter <select id="filter-cat">' + filterOptions + '</select></label>' +
    '<label>Search <input type="search" id="search-box" placeholder="market, rent, invoice…" value="' + state.search + '"></label>' +
    '<p class="note">' + rows.length + ' entries shown · in ' + formatMoney(rows.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0)) +
    ' · out ' + formatMoney(-rows.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0)) + '</p></div>' +
    '<table class="table"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>' +
    rows.map((t) => {
      const cat = categoryById(t.category);
      return '<tr><td>' + t.date + '</td><td>' + t.text + '</td><td><span class="dot" style="background:' + cat.color + '"></span>' + cat.label + '</td>' +
        '<td class="num ' + (t.amount > 0 ? 'pos' : '') + '">' + formatMoney(t.amount) + '</td>' +
        '<td><button class="mini" data-delete="' + t.id + '" type="button">Delete</button></td></tr>';
    }).join('') +
    '</tbody></table></section>'
  );
}

export function budgetsView() {
  const rows = budgetRows();
  const totalLimit = rows.reduce((s, r) => s + r.limit, 0);
  const totalUsed = rows.reduce((s, r) => s + r.used, 0);
  return (
    '<section class="hero"><h1>Monthly budgets</h1><p>' + formatMoney(totalUsed) + ' used of ' + formatMoney(totalLimit) + ' planned across ' + rows.length + ' categories. Change any limit and the bars, totals and warnings recalculate.</p></section>' +
    '<section class="panel">' +
    rows.map((r) => {
      const cat = categoryById(r.category);
      const warn = r.left < 0 ? ' — over budget by ' + formatMoney(-r.left) : ' — ' + formatMoney(r.left) + ' left';
      return '<div class="brow big-row"><div class="brow-head"><span><span class="dot" style="background:' + cat.color + '"></span>' + cat.label + ' <em>(' + cat.kind + ')</em></span>' +
        '<span>' + formatMoney(r.used) + ' of ' + formatMoney(r.limit) + warn + '</span></div>' + progressBar(r.pct, r.left < 0 ? '#c0392b' : cat.color) +
        '<form class="limit-form" data-limit="' + r.category + '"><label>New limit $ <input type="number" name="limit" min="10" step="5" value="' + r.limit + '"></label><button class="mini" type="submit">Save limit</button></form></div>';
    }).join('') +
    '</section>' +
    '<section class="panel"><h2>The 50 / 30 / 20 check</h2><p id="split-out"></p>' +
    '<form id="split-form" class="formgrid"><label>Monthly take-home income $ <input type="number" name="income" value="' + totalIncome() + '" min="100" step="10"></label>' +
    '<button class="btn" type="submit">Recalculate my split</button></form>' +
    '<p class="note">Needs are housing, groceries, utilities, transport and health. Wants are dining, fun, kids and home extras. The rest is savings.</p></section>'
  );
}

export function goalsView() {
  return (
    '<section class="hero"><h1>Goals & upcoming bills</h1><p>What the household is saving towards, and what is about to leave the account.</p></section>' +
    '<section class="grid2">' +
    state.goals.map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      return '<article class="panel goal"><h2>' + g.name + '</h2><p class="big">' + formatMoney(g.saved) + ' <span class="of">of ' + formatMoney(g.target) + '</span></p>' +
        progressBar(pct, '#277da1') + '<p>' + pct + '% there · ' + formatMoney(g.target - g.saved) + ' to go</p><p class="note">' + g.note + '</p>' +
        '<form class="limit-form" data-goal="' + g.id + '"><label>Add $ <input type="number" name="amount" min="5" step="5" value="25"></label><button class="mini" type="submit">Add to goal</button></form></article>';
    }).join('') +
    '</section>' +
    '<section class="panel"><h2>Upcoming bills — December</h2><p>Total still to pay: <strong>' + formatMoney(upcomingBillsTotal()) + '</strong>. Tick a bill off when it is paid and the total updates.</p>' +
    '<ul class="txlist">' +
    state.bills.map((b) => '<li><span>' + b.due + ' · ' + b.name + (b.paid ? ' · <strong>paid</strong>' : '') + '</span><span>' + formatMoney(b.amount) +
      ' <button class="mini" data-bill="' + b.id + '" type="button">' + (b.paid ? 'Mark unpaid' : 'Mark paid') + '</button></span></li>').join('') +
    '</ul></section>' +
    '<section class="panel tips"><h2>Before December starts</h2><ul><li>Rent and electric leave in the first week: keep at least $1,548 in the current account until 3 December.</li>' +
    '<li>June\'s swimming lessons ($56) are the only kids cost due — the school trip is already paid.</li>' +
    '<li>If Tom\'s December invoices land on time, the emergency fund crosses $4,600 before Christmas.</li></ul></section>'
  );
}

export function splitSummary(income) {
  const needs = Math.round(income * 0.5);
  const wants = Math.round(income * 0.3);
  const save = income - needs - wants;
  return 'On ' + formatMoney(income) + ' take-home: aim for about ' + formatMoney(needs) + ' on needs (50%), ' +
    formatMoney(wants) + ' on wants (30%) and ' + formatMoney(save) + ' to savings (20%). This month the household saved ' +
    formatMoney(totalSaved()) + ' — a ' + savingsRate() + '% rate.';
}
