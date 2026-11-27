// HomeLedger entry point: the store, the hash router and the event wiring.
// Everything the household changes — added transactions, edited budgets,
// goal funds, paid bills — is kept in localStorage on this device only.

import { HOUSEHOLD, CATEGORIES, MONTHS, MONTHLY_SPENT, MONTHLY_INCOME, TRANSACTIONS_NOV, MONTHLY_HIGHLIGHTS, GOALS } from './data.js';
import { renderDashboard, renderTransactions, renderBudget, renderGoals, renderReports } from './views.js';

const STORE_KEY = 'homeledger-v1';
const view = document.getElementById('view');
const navLinks = [...document.querySelectorAll('.nav-link')];

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (e) {
    return {};
  }
}

function saveAll() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      added: S.added,
      deleted: [...S.deleted],
      budgets: S.budgets,
      goalFunds: S.goalFunds,
      extraGoals: S.extraGoals,
      paidBills: [...S.paidBills],
    }));
  } catch (e) {
    // Storage full or unavailable: the page still works for this visit.
  }
}

const saved = loadSaved();

const S = {
  householdName: HOUSEHOLD.name,
  month: 'Nov',
  added: Array.isArray(saved.added) ? saved.added : [],
  deleted: new Set(Array.isArray(saved.deleted) ? saved.deleted : []),
  budgets: saved.budgets && typeof saved.budgets === 'object' ? saved.budgets : {},
  goalFunds: saved.goalFunds && typeof saved.goalFunds === 'object' ? saved.goalFunds : {},
  extraGoals: Array.isArray(saved.extraGoals) ? saved.extraGoals : [],
  paidBills: new Set(Array.isArray(saved.paidBills) ? saved.paidBills : []),
  txFilter: { q: '', cat: 'all', sort: 'date-desc' },
  editingBudget: null,
};

// --- Derived figures -------------------------------------------------------

Object.defineProperty(S, 'transactions', {
  get() {
    const base = TRANSACTIONS_NOV.filter((t) => !S.deleted.has(t.id));
    return [...base, ...S.added];
  },
  configurable: true,
});

// November spending by category, from the transaction list (so an added or
// deleted transaction moves the totals on every page).
S.novSpentByCat = function () {
  const byCat = {};
  for (const c of CATEGORIES) byCat[c.id] = 0;
  for (const t of S.transactions) {
    if (byCat[t.category] !== undefined) byCat[t.category] += t.amount;
  }
  for (const k of Object.keys(byCat)) byCat[k] = Math.round(byCat[k] * 100) / 100;
  return byCat;
};

S.monthlySpent = function (m) {
  if (m === 'Nov') {
    const byCat = S.novSpentByCat();
    return { byCat, total: Math.round(Object.values(byCat).reduce((a, b) => a + b, 0) * 100) / 100 };
  }
  const byCat = { ...MONTHLY_SPENT[m] };
  return { byCat, total: Object.values(byCat).reduce((a, b) => a + b, 0) };
};

S.monthlyIncome = function (m) {
  const inc = MONTHLY_INCOME[m];
  return { ...inc, total: inc.salaries + inc.freelance + inc.other };
};

S.budgetFor = function (catId) {
  if (S.budgets[catId] !== undefined) return S.budgets[catId];
  const c = CATEGORIES.find((x) => x.id === catId);
  return c ? c.budget : 0;
};

Object.defineProperty(S, 'goals', {
  get() {
    const base = GOALS.map((g) => ({
      ...g,
      current: g.current + (S.goalFunds[g.id] || 0),
    }));
    return [...base, ...S.extraGoals];
  },
  configurable: true,
});

S.recentTransactions = function (m) {
  if (m === 'Nov') {
    return [...S.transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)).slice(0, 8);
  }
  return MONTHLY_HIGHLIGHTS[m] || [];
};

// --- Router ----------------------------------------------------------------

const ROUTES = {
  '': renderDashboard,
  transactions: renderTransactions,
  budget: renderBudget,
  goals: renderGoals,
  reports: renderReports,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const name = hash.split('/')[0];
  return ROUTES[name] ? name : '';
}

function render() {
  const route = currentRoute();
  const fn = ROUTES[route];
  view.innerHTML = fn(S);
  navLinks.forEach((a) => {
    const href = a.getAttribute('href');
    const name = href === '#/' ? '' : href.replace(/^#\//, '');
    a.classList.toggle('active', name === route);
    if (name === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => {
  S.editingBudget = null;
  render();
});

// --- Events (delegation on the whole document) ------------------------------

document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;

  if (action === 'pick-month') {
    if (MONTHS.includes(el.dataset.month)) {
      S.month = el.dataset.month;
      render();
    }
  } else if (action === 'toggle-bill') {
    const id = el.dataset.id;
    if (el.checked) S.paidBills.add(id);
    else S.paidBills.delete(id);
    saveAll();
    render();
  } else if (action === 'delete-tx') {
    const id = el.dataset.id;
    if (id.startsWith('u')) {
      S.added = S.added.filter((t) => t.id !== id);
    } else {
      S.deleted.add(id);
    }
    saveAll();
    render();
  } else if (action === 'edit-budget') {
    S.editingBudget = el.dataset.cat;
    render();
  } else if (action === 'cancel-edit-budget') {
    S.editingBudget = null;
    render();
  } else if (action === 'add-funds') {
    const goal = S.goals.find((g) => g.id === el.dataset.goal);
    if (!goal) return;
    const amount = Number(el.dataset.amount);
    if (!Number.isFinite(amount) || amount <= 0) return;
    addFunds(goal, amount);
  }
});

function addFunds(goal, amount) {
  if (GOALS.some((g) => g.id === goal.id)) {
    S.goalFunds[goal.id] = (S.goalFunds[goal.id] || 0) + amount;
  } else {
    const extra = S.extraGoals.find((g) => g.id === goal.id);
    if (extra) extra.current += amount;
  }
  saveAll();
  render();
}

document.addEventListener('submit', (ev) => {
  const form = ev.target;
  ev.preventDefault();

  if (form.id === 'add-tx-form') {
    const data = new FormData(form);
    const amount = Math.round(Number(data.get('amount')) * 100) / 100;
    const date = String(data.get('date') || '2026-11-30');
    const merchant = String(data.get('merchant') || '').trim();
    const category = String(data.get('category') || 'misc');
    const note = String(data.get('note') || '').trim();
    const msg = document.getElementById('add-tx-msg');
    if (!merchant || !Number.isFinite(amount) || amount <= 0 || !CATEGORIES.some((c) => c.id === category)) {
      if (msg) msg.textContent = 'Please fill in a merchant and an amount above $0.';
      return;
    }
    S.added.push({
      id: `u${Date.now()}`,
      date,
      merchant,
      category,
      amount,
      note,
    });
    saveAll();
    render();
    const after = document.getElementById('add-tx-msg');
    if (after) after.textContent = `Added ${merchant} — ${amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}.`;
  } else if (form.id === 'new-goal-form') {
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const target = Number(data.get('target'));
    const current = Number(data.get('current')) || 0;
    const msg = document.getElementById('new-goal-msg');
    if (!name || !Number.isFinite(target) || target <= 0) {
      if (msg) msg.textContent = 'Please give the goal a name and a target above $0.';
      return;
    }
    S.extraGoals.push({
      id: `g${Date.now()}`,
      name,
      current: Math.max(0, current),
      target,
      note: 'A goal the family just started.',
    });
    saveAll();
    render();
    const after = document.getElementById('new-goal-msg');
    if (after) after.textContent = `Goal “${name}” created.`;
  } else if (form.classList.contains('edit-budget-form')) {
    const data = new FormData(form);
    const value = Number(data.get('budget'));
    if (Number.isFinite(value) && value >= 0) {
      S.budgets[form.dataset.cat] = Math.round(value);
    }
    S.editingBudget = null;
    saveAll();
    render();
  } else if (form.classList.contains('fund-form')) {
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    const goal = S.goals.find((g) => g.id === form.dataset.goal);
    if (goal && Number.isFinite(amount) && amount > 0) addFunds(goal, Math.round(amount));
  }
});

document.addEventListener('input', (ev) => {
  if (ev.target.id === 'tx-search') {
    S.txFilter.q = ev.target.value;
    const pos = ev.target.selectionStart;
    render();
    const again = document.getElementById('tx-search');
    if (again) {
      again.focus();
      again.setSelectionRange(pos, pos);
    }
  }
});

document.addEventListener('change', (ev) => {
  if (ev.target.id === 'tx-cat') {
    S.txFilter.cat = ev.target.value;
    render();
  } else if (ev.target.id === 'tx-sort') {
    S.txFilter.sort = ev.target.value;
    render();
  }
});

render();
