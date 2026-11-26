// Seed data for HearthLedger: one household, one month, real figures.
// Amounts are whole US dollars. Negative amounts in transactions are money out.

export const HOUSEHOLD = {
  name: 'The Alvarez Household',
  monthLabel: 'November 2026',
  members: ['Maya (salary)', 'Tom (freelance design)', 'June (age 9)', 'Pip the cat'],
  paydayNote: 'Next payday: Friday 4 December — Tom invoices on the 1st.',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing & rent', color: '#2f6f4e', kind: 'need' },
  { id: 'groceries', label: 'Groceries', color: '#7fb069', kind: 'need' },
  { id: 'utilities', label: 'Utilities & bills', color: '#4d908e', kind: 'need' },
  { id: 'transport', label: 'Transport', color: '#577590', kind: 'need' },
  { id: 'health', label: 'Health & pharmacy', color: '#90be6d', kind: 'need' },
  { id: 'dining', label: 'Dining out', color: '#f8961e', kind: 'want' },
  { id: 'fun', label: 'Fun & streaming', color: '#f3722c', kind: 'want' },
  { id: 'kids', label: 'Kids & school', color: '#f9c74f', kind: 'want' },
  { id: 'home', label: 'Home & garden', color: '#43aa8b', kind: 'want' },
  { id: 'savings', label: 'Savings transfer', color: '#277da1', kind: 'save' },
  { id: 'income', label: 'Income', color: '#1d3557', kind: 'income' },
];

export const SEED_TRANSACTIONS = [
  { id: 1, date: '2026-11-01', text: 'Maya salary — Northgate School', category: 'income', amount: 3420 },
  { id: 2, date: '2026-11-01', text: 'Rent — 14 Willow Lane', category: 'housing', amount: -1450 },
  { id: 3, date: '2026-11-02', text: 'Green Basket Market — weekly shop', category: 'groceries', amount: -132 },
  { id: 4, date: '2026-11-03', text: 'Electric bill — City Power', category: 'utilities', amount: -96 },
  { id: 5, date: '2026-11-04', text: 'Tom invoice #118 — bakery branding', category: 'income', amount: 780 },
  { id: 6, date: '2026-11-05', text: 'Metro cards topped up x2', category: 'transport', amount: -60 },
  { id: 7, date: '2026-11-06', text: 'Pharmacy — prescriptions & vitamins', category: 'health', amount: -48 },
  { id: 8, date: '2026-11-07', text: 'Noodle Bar — family dinner', category: 'dining', amount: -64 },
  { id: 9, date: '2026-11-08', text: 'Transfer to emergency fund', category: 'savings', amount: -300 },
  { id: 10, date: '2026-11-09', text: 'Green Basket Market — weekly shop', category: 'groceries', amount: -121 },
  { id: 11, date: '2026-11-10', text: 'Water & broadband bundle', category: 'utilities', amount: -84 },
  { id: 12, date: '2026-11-11', text: 'School trip contribution — June', category: 'kids', amount: -35 },
  { id: 13, date: '2026-11-12', text: 'Cinema + popcorn — Saturday matinee', category: 'fun', amount: -42 },
  { id: 14, date: '2026-11-13', text: 'Fuel — family car', category: 'transport', amount: -55 },
  { id: 15, date: '2026-11-14', text: 'Farmers market — veg box & eggs', category: 'groceries', amount: -58 },
  { id: 16, date: '2026-11-15', text: 'Tom invoice #121 — cafe menu design', category: 'income', amount: 640 },
  { id: 17, date: '2026-11-16', text: 'Streaming bundle — films & music', category: 'fun', amount: -24 },
  { id: 18, date: '2026-11-17', text: 'Dentist check-up — Maya', category: 'health', amount: -75 },
  { id: 19, date: '2026-11-18', text: 'Garden centre — winter bulbs & soil', category: 'home', amount: -39 },
  { id: 20, date: '2026-11-19', text: 'Green Basket Market — weekly shop', category: 'groceries', amount: -128 },
  { id: 21, date: '2026-11-20', text: 'Coffee & cake — Corner Crumb', category: 'dining', amount: -23 },
  { id: 22, date: '2026-11-21', text: 'New school shoes — June', category: 'kids', amount: -52 },
  { id: 23, date: '2026-11-22', text: 'Transfer to holiday jar', category: 'savings', amount: -150 },
  { id: 24, date: '2026-11-23', text: 'Gas heating bill', category: 'utilities', amount: -71 },
  { id: 25, date: '2026-11-24', text: 'Bookshop — two novels & a puzzle', category: 'fun', amount: -31 },
];

export const SEED_BUDGETS = [
  { category: 'housing', limit: 1500 },
  { category: 'groceries', limit: 560 },
  { category: 'utilities', limit: 280 },
  { category: 'transport', limit: 160 },
  { category: 'health', limit: 150 },
  { category: 'dining', limit: 120 },
  { category: 'fun', limit: 110 },
  { category: 'kids', limit: 140 },
  { category: 'home', limit: 90 },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 6000, saved: 4350, note: 'Three months of essentials. Auto-transfer $300 on the 8th.' },
  { id: 'g2', name: 'Spring break in the Lakes', target: 1200, saved: 690, note: 'Cottage deposit due in February. The holiday jar feeds this.' },
  { id: 'g3', name: 'New washing machine', target: 650, saved: 410, note: 'The current one rattles on spin. Buying in the January sales.' },
];

export const SEED_BILLS = [
  { id: 'b1', name: 'Rent — 14 Willow Lane', due: '2026-12-01', amount: 1450, paid: false },
  { id: 'b2', name: 'City Power electric', due: '2026-12-03', amount: 98, paid: false },
  { id: 'b3', name: 'Broadband & water bundle', due: '2026-12-10', amount: 84, paid: false },
  { id: 'b4', name: 'Home insurance (monthly)', due: '2026-12-12', amount: 37, paid: true },
  { id: 'b5', name: 'June — swimming lessons', due: '2026-12-15', amount: 56, paid: false },
];

export const MONTH_HISTORY = [
  { month: 'Jun', income: 4520, spent: 3980 },
  { month: 'Jul', income: 4610, spent: 4215 },
  { month: 'Aug', income: 4480, spent: 4360 },
  { month: 'Sep', income: 4725, spent: 3890 },
  { month: 'Oct', income: 4590, spent: 3745 },
  { month: 'Nov', income: 4840, spent: 2688 },
];

export const TIPS = [
  'Groceries are $121 under the monthly pace — the veg box swap saved about $18 a week.',
  'Dining out has $33 left for the rest of November. One more family dinner fits; two do not.',
  'The two savings transfers ($450) went out right after income landed — saving first, before the month could spend it.',
];
