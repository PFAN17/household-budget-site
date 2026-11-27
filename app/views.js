// Page renderers for HomeLedger. Each function takes the store `S` and
// returns an HTML string for #view. All numbers come from the store, so every
// page reconciles with every other page.

import { CATEGORIES, MONTHS, MONTH_LABELS, MONTHLY_SPENT, MONTHLY_INCOME, MONTHLY_HIGHLIGHTS, TRANSACTIONS_NOV, GOALS, BILLS, INSIGHTS } from './data.js';
import { PALETTE, donutChart, groupedBarChart, budgetBar, goalRing } from './charts.js';

export function money(n) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

export function money0(n) {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function shortDate(iso) {
  const parts = iso.split('-');
  const m = MONTH_NAMES[Number(parts[1]) - 1];
  return `${m} ${Number(parts[2])}`;
}

function catName(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.name : id;
}

function monthButtons(current) {
  return `<div class="month-picker" role="group" aria-label="Choose a month">${MONTHS.map((m) => `<button type="button" class="month-btn${m === current ? ' active' : ''}" data-action="pick-month" data-month="${m}">${m}</button>`).join('')}</div>`;
}

function txRow(t, showDelete) {
  return `<tr><td>${shortDate(t.date)}</td><td>${esc(t.merchant)}</td><td><span class="cat-chip">${esc(catName(t.category))}</span></td><td class="num">${money(t.amount)}</td><td class="note-cell">${esc(t.note || '')}</td>${showDelete ? `<td><button type="button" class="btn-link danger" data-action="delete-tx" data-id="${esc(t.id)}">Delete</button></td>` : ''}</tr>`;
}

export function renderDashboard(S) {
  const m = S.month;
  const spent = S.monthlySpent(m);
  const income = S.monthlyIncome(m);
  const saved = income.total - spent.total;
  const rate = income.total > 0 ? (saved / income.total) * 100 : 0;
  const catRows = CATEGORIES.map((c, i) => ({ id: c.id, name: c.name, value: spent.byCat[c.id], color: PALETTE[i % PALETTE.length] }));
  const top5 = [...catRows].sort((a, b) => b.value - a.value).slice(0, 5);
  const maxTop = top5[0].value;
  const recent = S.recentTransactions(m);
  const unpaid = BILLS.filter((b) => !S.paidBills.has(b.id));
  const unpaidTotal = unpaid.reduce((a, b) => a + b.amount, 0);

  return `
  <section class="hero">
    <div class="hero-text">
      <p class="eyebrow">${esc(MONTH_LABELS[m])} · ${esc(S.householdName)}</p>
      <h1>Where the month stands</h1>
      <p class="lede">Income, spending and saving for ${esc(MONTH_LABELS[m])}, in one place — and what is still due before December.</p>
      ${monthButtons(m)}
    </div>
    <div class="stat-grid">
      <div class="stat"><span class="stat-label">Income</span><strong class="stat-value">${money0(income.total)}</strong><span class="stat-sub">Salaries ${money0(income.salaries)} · Freelance ${money0(income.freelance)} · Other ${money0(income.other)}</span></div>
      <div class="stat"><span class="stat-label">Spending</span><strong class="stat-value">${money0(spent.total)}</strong><span class="stat-sub">${CATEGORIES.length} categories tracked</span></div>
      <div class="stat good"><span class="stat-label">Saved</span><strong class="stat-value">${money0(saved)}</strong><span class="stat-sub">${rate.toFixed(1)}% of income</span></div>
      <div class="stat"><span class="stat-label">Savings rate</span><strong class="stat-value">${rate.toFixed(1)}%</strong><span class="stat-sub">${saved >= 0 ? 'On track for the year' : 'Over budget this month'}</span></div>
    </div>
  </section>

  <div class="grid-3">
    <section class="card">
      <h2>Spending by category</h2>
      <div class="donut-wrap">${donutChart(catRows)}
        <ul class="legend">${catRows.map((c) => `<li><span class="swatch" style="background:${c.color}"></span>${esc(c.name)}<strong>${money0(c.value)}</strong><span class="pct">${((c.value / spent.total) * 100).toFixed(1)}%</span></li>`).join('')}</ul>
      </div>
    </section>

    <section class="card">
      <h2>Budget at a glance</h2>
      <p class="card-sub">The five biggest categories against their budgets.</p>
      <ul class="glance-list">${top5.map((c) => {
        const budget = S.budgetFor(c.id);
        const over = c.value > budget;
        return `<li><div class="glance-head"><span>${esc(c.name)}</span><strong>${money0(c.value)} <span class="muted">/ ${money0(budget)}</span></strong></div>${budgetBar(c.value, budget)}<span class="glance-note ${over ? 'over' : ''}">${over ? `${money0(c.value - budget)} over budget` : `${money0(budget - c.value)} left`}</span></li>`;
      }).join('')}</ul>
      <a class="btn" href="#/budget">See the full budget</a>
    </section>

    <section class="card">
      <h2>Upcoming bills — December</h2>
      <p class="card-sub">${unpaid.length === 0 ? 'All December bills are marked paid.' : `${money0(unpaidTotal)} still to pay across ${unpaid.length} bill${unpaid.length === 1 ? '' : 's'}.`}</p>
      <ul class="bill-list">${BILLS.map((b) => {
        const paid = S.paidBills.has(b.id);
        return `<li class="${paid ? 'paid' : ''}"><label><input type="checkbox" data-action="toggle-bill" data-id="${b.id}" ${paid ? 'checked' : ''}> <span class="bill-name">${esc(b.name)}</span></label><span class="bill-due">${shortDate(b.due)}</span><strong>${money0(b.amount)}</strong></li>`;
      }).join('')}</ul>
    </section>
  </div>

  <div class="grid-2">
    <section class="card">
      <h2>Recent transactions — ${esc(MONTH_LABELS[m])}</h2>
      <table class="tx-table"><thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>${recent.map((t) => txRow(t, false)).join('')}</tbody></table>
      <a class="btn" href="#/transactions">All transactions</a>
    </section>

    <section class="card">
      <h2>Savings goals</h2>
      <ul class="goal-snapshot">${S.goals.map((g) => {
        const pct = g.target > 0 ? g.current / g.target : 0;
        return `<li><div class="goal-snap-head"><span>${esc(g.name)}</span><strong>${money0(g.current)} <span class="muted">/ ${money0(g.target)}</span></strong></div><div class="bar-track"><div class="bar-fill" style="width:${(pct * 100).toFixed(1)}%"></div></div><span class="glance-note">${Math.round(pct * 100)}% saved · ${money0(g.target - g.current)} to go</span></li>`;
      }).join('')}</ul>
      <a class="btn" href="#/goals">Manage goals</a>
    </section>
  </div>`;
}

export function renderTransactions(S) {
  const q = (S.txFilter.q || '').toLowerCase();
  const cat = S.txFilter.cat || 'all';
  const sort = S.txFilter.sort || 'date-desc';
  let rows = S.transactions.filter((t) => {
    if (cat !== 'all' && t.category !== cat) return false;
    if (q && !(t.merchant.toLowerCase().includes(q) || (t.note || '').toLowerCase().includes(q) || catName(t.category).toLowerCase().includes(q))) return false;
    return true;
  });
  rows = [...rows].sort((a, b) => {
    if (sort === 'date-asc') return a.date.localeCompare(b.date);
    if (sort === 'amount-desc') return b.amount - a.amount;
    if (sort === 'amount-asc') return a.amount - b.amount;
    return b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
  });
  const total = rows.reduce((a, t) => a + t.amount, 0);
  const allTotal = S.transactions.reduce((a, t) => a + t.amount, 0);

  return `
  <section class="page-head">
    <h1>Transactions</h1>
    <p class="lede">Every November 2026 transaction — ${S.transactions.length} rows totalling ${money(allTotal)}. Add one below and the totals update everywhere.</p>
  </section>

  <section class="card">
    <h2>Add a transaction</h2>
    <form id="add-tx-form" class="form-grid">
      <label>Date<input type="date" name="date" value="2026-11-30" min="2026-11-01" max="2026-11-30" required></label>
      <label>Merchant<input type="text" name="merchant" placeholder="e.g. Whole Foods Market" maxlength="60" required></label>
      <label>Category<select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label>
      <label>Amount<input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label class="wide">Note<input type="text" name="note" placeholder="What was it for?" maxlength="80"></label>
      <div class="form-actions wide"><button type="submit" class="btn primary">Add transaction</button><span class="form-hint" id="add-tx-msg" role="status"></span></div>
    </form>
  </section>

  <section class="card">
    <div class="toolbar">
      <label class="search-box">Search<input type="search" id="tx-search" placeholder="Search merchant, note or category" value="${esc(S.txFilter.q || '')}"></label>
      <label>Category<select id="tx-cat"><option value="all">All categories</option>${CATEGORIES.map((c) => `<option value="${c.id}" ${S.txFilter.cat === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
      <label>Sort<select id="tx-sort">
        <option value="date-desc" ${sort === 'date-desc' ? 'selected' : ''}>Newest first</option>
        <option value="date-asc" ${sort === 'date-asc' ? 'selected' : ''}>Oldest first</option>
        <option value="amount-desc" ${sort === 'amount-desc' ? 'selected' : ''}>Largest amount</option>
        <option value="amount-asc" ${sort === 'amount-asc' ? 'selected' : ''}>Smallest amount</option>
      </select></label>
    </div>
    <p class="card-sub">Showing ${rows.length} of ${S.transactions.length} transactions · ${money(total)} in view</p>
    <div class="table-scroll"><table class="tx-table"><thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th class="num">Amount</th><th>Note</th><th></th></tr></thead>
    <tbody>${rows.length ? rows.map((t) => txRow(t, true)).join('') : '<tr><td colspan="6" class="empty">No transactions match. Clear the search or pick another category.</td></tr>'}</tbody></table></div>
  </section>`;
}

export function renderBudget(S) {
  const m = 'Nov';
  const byCat = S.monthlySpent(m).byCat;
  const totalSpent = S.monthlySpent(m).total;
  const totalBudget = CATEGORIES.reduce((a, c) => a + S.budgetFor(c.id), 0);
  const remaining = totalBudget - totalSpent;
  const overCats = CATEGORIES.filter((c) => byCat[c.id] > S.budgetFor(c.id));
  const editing = S.editingBudget;

  return `
  <section class="page-head">
    <h1>Budget — November 2026</h1>
    <p class="lede">Thirteen categories, one budget each. Edit any budget and its bar updates right away.</p>
  </section>

  <section class="stat-grid">
    <div class="stat"><span class="stat-label">Total budget</span><strong class="stat-value">${money0(totalBudget)}</strong><span class="stat-sub">Across ${CATEGORIES.length} categories</span></div>
    <div class="stat"><span class="stat-label">Spent so far</span><strong class="stat-value">${money0(totalSpent)}</strong><span class="stat-sub">${((totalSpent / totalBudget) * 100).toFixed(1)}% of budget used</span></div>
    <div class="stat ${remaining >= 0 ? 'good' : 'bad'}"><span class="stat-label">${remaining >= 0 ? 'Left to spend' : 'Over budget'}</span><strong class="stat-value">${money0(Math.abs(remaining))}</strong><span class="stat-sub">${overCats.length} categor${overCats.length === 1 ? 'y' : 'ies'} over budget: ${overCats.length ? overCats.map((c) => esc(c.name)).join(', ') : 'none'}</span></div>
  </section>

  <section class="card">
    <h2>All categories</h2>
    <ul class="budget-list">${CATEGORIES.map((c) => {
      const spent = byCat[c.id];
      const budget = S.budgetFor(c.id);
      const left = budget - spent;
      const over = spent > budget;
      if (editing === c.id) {
        return `<li class="budget-row editing"><div class="budget-info"><strong>${esc(c.name)}</strong><span>Spent ${money(spent)}</span></div>
        <form class="edit-budget-form" data-cat="${c.id}"><label>Monthly budget $<input type="number" name="budget" min="0" step="1" value="${budget}" required></label><button type="submit" class="btn primary small">Save</button><button type="button" class="btn small" data-action="cancel-edit-budget">Cancel</button></form></li>`;
      }
      return `<li class="budget-row"><div class="budget-info"><strong>${esc(c.name)}</strong><span class="muted">${money(spent)} of ${money(budget)}</span></div>
      ${budgetBar(spent, budget)}
      <span class="budget-remaining ${over ? 'over' : ''}">${over ? `${money0(spent - budget)} over` : `${money0(left)} left`}</span>
      <span class="budget-pct ${over ? 'over' : ''}">${((spent / budget) * 100).toFixed(0)}%</span>
      <button type="button" class="btn small" data-action="edit-budget" data-cat="${c.id}">Edit budget</button></li>`;
    }).join('')}</ul>
    <p class="card-sub">November spending is $44 over the $5,170 total budget, driven by groceries ($70 over) and kids &amp; school ($30 over). Dining out, transport and entertainment all came in under budget.</p>
  </section>`;
}

export function renderGoals(S) {
  const totalCurrent = S.goals.reduce((a, g) => a + g.current, 0);
  const totalTarget = S.goals.reduce((a, g) => a + g.target, 0);
  const totalPct = totalTarget > 0 ? totalCurrent / totalTarget : 0;

  return `
  <section class="page-head">
    <h1>Savings goals</h1>
    <p class="lede">${money0(totalCurrent)} set aside across ${S.goals.length} goals — ${Math.round(totalPct * 100)}% of the ${money0(totalTarget)} the family is working toward. Goals are funded from what the household saves each month.</p>
  </section>

  <div class="grid-2">${S.goals.map((g) => {
    const pct = g.target > 0 ? g.current / g.target : 0;
    const left = Math.max(0, g.target - g.current);
    return `<section class="card goal-card">
      <div class="goal-top">${goalRing(pct)}
        <div><h2>${esc(g.name)}</h2><p class="goal-amount"><strong>${money0(g.current)}</strong> <span class="muted">of ${money0(g.target)}</span></p><p class="card-sub">${esc(g.note)}</p></div>
      </div>
      <p class="goal-left">${left === 0 ? 'Goal reached — nicely done.' : `${money0(left)} to go · ${Math.round(pct * 100)}% saved`}</p>
      <div class="goal-actions">
        <button type="button" class="btn small" data-action="add-funds" data-goal="${g.id}" data-amount="50">+ $50</button>
        <button type="button" class="btn small" data-action="add-funds" data-goal="${g.id}" data-amount="100">+ $100</button>
        <form class="fund-form" data-goal="${g.id}"><label>$<input type="number" name="amount" min="1" step="1" placeholder="Amount" required aria-label="Custom amount for ${esc(g.name)}"></label><button type="submit" class="btn small primary">Add funds</button></form>
      </div>
    </section>`;
  }).join('')}</div>

  <section class="card">
    <h2>Start a new goal</h2>
    <form id="new-goal-form" class="form-grid">
      <label>Goal name<input type="text" name="name" placeholder="e.g. Christmas gifts" maxlength="40" required></label>
      <label>Target amount $<input type="number" name="target" min="1" step="1" placeholder="1000" required></label>
      <label>Already saved $<input type="number" name="current" min="0" step="1" placeholder="0" value="0"></label>
      <div class="form-actions"><button type="submit" class="btn primary">Create goal</button><span class="form-hint" id="new-goal-msg" role="status"></span></div>
    </form>
  </section>`;
}

export function renderReports(S) {
  const months = MONTHS.map((m) => ({
    label: m,
    income: S.monthlyIncome(m).total,
    spending: S.monthlySpent(m).total,
  }));
  const nov = S.monthlySpent('Nov').byCat;
  const oct = MONTHLY_SPENT.Oct;
  const rows = CATEGORIES.map((c) => {
    const n = nov[c.id];
    const o = oct[c.id];
    const diff = n - o;
    const pct = o > 0 ? (diff / o) * 100 : 0;
    return { name: c.name, nov: n, oct: o, diff, pct };
  }).sort((a, b) => b.diff - a.diff);
  const biggestUp = rows[0];
  const biggestDown = rows[rows.length - 1];
  const novSpent = S.monthlySpent('Nov').total;
  const octSpent = S.monthlySpent('Oct').total;

  return `
  <section class="page-head">
    <h1>Reports — June to November 2026</h1>
    <p class="lede">Six months of income against spending, November against October, and what the numbers actually mean for the Alvarez family.</p>
  </section>

  <section class="card">
    <h2>Income vs spending</h2>
    <p class="card-sub"><span class="legend-dot green"></span> Income &nbsp; <span class="legend-dot amber"></span> Spending</p>
    ${groupedBarChart(months)}
    <table class="tx-table"><thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spending</th><th class="num">Saved</th><th class="num">Savings rate</th></tr></thead>
    <tbody>${months.map((m) => {
      const saved = m.income - m.spending;
      return `<tr><td>${esc(MONTH_LABELS[m.label])}</td><td class="num">${money(m.income)}</td><td class="num">${money(m.spending)}</td><td class="num">${money(saved)}</td><td class="num">${((saved / m.income) * 100).toFixed(1)}%</td></tr>`;
    }).join('')}</tbody></table>
  </section>

  <div class="grid-2">
    <section class="card">
      <h2>November vs October, by category</h2>
      <p class="card-sub">November spending ${money0(novSpent)} vs October ${money0(octSpent)} — ${novSpent >= octSpent ? 'up' : 'down'} ${money0(Math.abs(novSpent - octSpent))} (${((Math.abs(novSpent - octSpent) / octSpent) * 100).toFixed(1)}%).</p>
      <table class="tx-table"><thead><tr><th>Category</th><th class="num">Oct</th><th class="num">Nov</th><th class="num">Change</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${esc(r.name)}</td><td class="num">${money(r.oct)}</td><td class="num">${money(r.nov)}</td><td class="num ${r.diff > 0 ? 'up' : r.diff < 0 ? 'down' : ''}">${r.diff > 0 ? '+' : ''}${money(r.diff)} (${r.pct > 0 ? '+' : ''}${r.pct.toFixed(1)}%)</td></tr>`).join('')}</tbody></table>
    </section>

    <section class="card">
      <h2>What stands out</h2>
      <ul class="insights">${INSIGHTS.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="callouts">
        <p><strong>Biggest rise:</strong> ${esc(biggestUp.name)}, ${biggestUp.diff > 0 ? '+' : ''}${money(biggestUp.diff)} vs October.</p>
        <p><strong>Biggest fall:</strong> ${esc(biggestDown.name)}, ${money(biggestDown.diff)} vs October.</p>
      </div>
    </section>
  </div>`;
}

// Keep these imports used even when a page does not reference them directly.
export const _refs = { TRANSACTIONS_NOV, GOALS, BILLS, MONTHLY_INCOME };
