// State and arithmetic for HearthLedger. Everything the views show is
// computed here from the transaction list, so adding, deleting or editing
// an entry updates every total, chart and budget bar at once.

import { CATEGORIES, SEED_BILLS, SEED_BUDGETS, SEED_GOALS, SEED_TRANSACTIONS } from './data.js';

export const state = {
  transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
  budgets: SEED_BUDGETS.map((b) => ({ ...b })),
  goals: SEED_GOALS.map((g) => ({ ...g })),
  bills: SEED_BILLS.map((b) => ({ ...b })),
  nextId: 100,
  filterCategory: 'all',
  search: '',
};

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[1];
}

export function formatMoney(amount) {
  const sign = amount < 0 ? '-' : '';
  return sign + '$' + Math.abs(Math.round(amount)).toLocaleString('en-US');
}

export function totalIncome() {
  return state.transactions.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
}

export function totalSpent() {
  return state.transactions
    .filter((t) => t.amount < 0 && t.category !== 'savings')
    .reduce((s, t) => s - t.amount, 0);
}

export function totalSaved() {
  return state.transactions
    .filter((t) => t.category === 'savings')
    .reduce((s, t) => s - t.amount, 0);
}

export function balanceLeft() {
  return totalIncome() - totalSpent() - totalSaved();
}

export function savingsRate() {
  const inc = totalIncome();
  return inc === 0 ? 0 : Math.round((totalSaved() / inc) * 100);
}

export function spentByCategory() {
  const map = new Map();
  for (const t of state.transactions) {
    if (t.amount < 0) map.set(t.category, (map.get(t.category) || 0) - t.amount);
  }
  return map;
}

export function budgetRows() {
  const spent = spentByCategory();
  return state.budgets.map((b) => {
    const used = spent.get(b.category) || 0;
    return { ...b, used, left: b.limit - used, pct: b.limit ? Math.min(100, Math.round((used / b.limit) * 100)) : 0 };
  });
}

export function visibleTransactions() {
  return state.transactions
    .filter((t) => state.filterCategory === 'all' || t.category === state.filterCategory)
    .filter((t) => t.text.toLowerCase().includes(state.search.toLowerCase()))
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function addTransaction({ date, text, category, kind, amount }) {
  const value = Math.abs(Number(amount) || 0);
  if (!text.trim() || value <= 0) return false;
  // The form's Type field decides the sign; the category only labels it.
  const signed = kind === 'income' ? value : -value;
  state.transactions.push({ id: state.nextId++, date: date || '2026-11-25', text: text.trim(), category, amount: signed });
  return true;
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
}

export function setBudgetLimit(category, limit) {
  const row = state.budgets.find((b) => b.category === category);
  if (row && Number(limit) > 0) row.limit = Math.round(Number(limit));
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal && Number(amount) > 0) goal.saved = Math.min(goal.target, goal.saved + Number(amount));
}

export function toggleBillPaid(id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) bill.paid = !bill.paid;
}

export function upcomingBillsTotal() {
  return state.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
}
