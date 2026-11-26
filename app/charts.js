// Small SVG charts drawn from the real numbers: a six-month income vs
// spending bar chart and a spending-by-category donut. No library needed.

import { formatMoney } from './store.js';

export function barChart(history) {
  const max = Math.max(...history.map((h) => Math.max(h.income, h.spent)));
  const width = 560;
  const height = 220;
  const base = 188;
  const group = width / history.length;
  const bars = history
    .map((h, i) => {
      const x = i * group + group / 2;
      const ih = Math.round((h.income / max) * 150);
      const sh = Math.round((h.spent / max) * 150);
      return (
        '<rect x="' + (x - 24) + '" y="' + (base - ih) + '" width="20" height="' + ih + '" rx="4" fill="#277da1"><title>' + h.month + ' income ' + formatMoney(h.income) + '</title></rect>' +
        '<rect x="' + (x + 4) + '" y="' + (base - sh) + '" width="20" height="' + sh + '" rx="4" fill="#f8961e"><title>' + h.month + ' spent ' + formatMoney(h.spent) + '</title></rect>' +
        '<text x="' + x + '" y="' + (base + 20) + '" text-anchor="middle" class="chart-label">' + h.month + '</text>'
      );
    })
    .join('');
  return (
    '<svg viewBox="0 0 ' + width + ' ' + height + '" class="chart" role="img" aria-label="Income versus spending for the last six months">' +
    '<line x1="8" y1="' + base + '" x2="' + (width - 8) + '" y2="' + base + '" stroke="#cbd5c0" stroke-width="2"/>' +
    bars +
    '<rect x="330" y="4" width="14" height="14" rx="3" fill="#277da1"/><text x="350" y="16" class="chart-label">Income</text>' +
    '<rect x="420" y="4" width="14" height="14" rx="3" fill="#f8961e"/><text x="440" y="16" class="chart-label">Spent</text></svg>'
  );
}

export function donutChart(spentMap, categories) {
  const entries = [...spentMap.entries()]
    .map(([id, value]) => ({ cat: categories.find((c) => c.id === id), value }))
    .filter((e) => e.cat && e.value > 0)
    .sort((a, b) => b.value - a.value);
  const total = entries.reduce((s, e) => s + e.value, 0) || 1;
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const arcs = entries
    .map((e) => {
      const frac = e.value / total;
      const dash = frac * circumference;
      const arc =
        '<circle cx="90" cy="90" r="' + radius + '" fill="none" stroke="' + e.cat.color + '" stroke-width="26" ' +
        'stroke-dasharray="' + dash.toFixed(1) + ' ' + (circumference - dash).toFixed(1) + '" ' +
        'stroke-dashoffset="' + (-offset).toFixed(1) + '" transform="rotate(-90 90 90)"><title>' + e.cat.label + ' ' + formatMoney(e.value) + '</title></circle>';
      offset += dash;
      return arc;
    })
    .join('');
  const legend = entries
    .slice(0, 6)
    .map(
      (e) =>
        '<li><span class="dot" style="background:' + e.cat.color + '"></span>' + e.cat.label +
        ' <strong>' + formatMoney(e.value) + '</strong> (' + Math.round((e.value / total) * 100) + '%)</li>',
    )
    .join('');
  return (
    '<div class="donut-wrap"><svg viewBox="0 0 180 180" class="donut" role="img" aria-label="Spending by category donut chart">' +
    arcs +
    '<text x="90" y="86" text-anchor="middle" class="donut-total">' + formatMoney(total) + '</text>' +
    '<text x="90" y="106" text-anchor="middle" class="chart-label">spent + saved</text></svg>' +
    '<ul class="legend">' + legend + '</ul></div>'
  );
}
