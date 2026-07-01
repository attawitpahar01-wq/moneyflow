const APP_KEY = 'moneyflow_v2_state';
const LEGACY_TX_KEY = 'moneyflow_txs';
const LEGACY_BUDGET_KEY = 'moneyflow_budget';
const LEGACY_MONTH_KEY = 'moneyflow_selected_month';
const MOBILE_PREVIEW_KEY = 'moneyflow_mobile_preview';

const incomeCategories = ['Salary', 'Bonus', 'Freelance', 'Other Income'];
const expenseCategories = ['Food', 'Coffee', 'Transportation', 'Shopping', 'Entertainment', 'Bills', 'Health', 'Travel', 'Debt Payment', 'Subscription', 'Other Expense'];
const categoryLabels = {
  Salary: 'เงินเดือน',
  Bonus: 'โบนัส',
  Freelance: 'งานฟรีแลนซ์',
  'Other Income': 'รายได้อื่น ๆ',
  Food: 'อาหาร',
  Coffee: 'กาแฟ/เครื่องดื่ม',
  Transportation: 'การเดินทาง',
  Shopping: 'ช้อปปิ้ง',
  Entertainment: 'ความบันเทิง',
  Bills: 'บิล/ค่าสาธารณูปโภค',
  Health: 'สุขภาพ/ยา',
  Travel: 'ท่องเที่ยว',
  'Debt Payment': 'ชำระหนี้',
  Subscription: 'Subscription',
  'Other Expense': 'รายจ่ายอื่น ๆ',
};
const accountTypeLabels = {
  cash: 'เงินสด',
  bank: 'ธนาคาร',
  wallet: 'Wallet',
  credit: 'บัตรเครดิต',
};
const frequencyLabels = {
  daily: 'รายวัน',
  weekly: 'รายสัปดาห์',
  monthly: 'รายเดือน',
  yearly: 'รายปี',
};
const monthNames = {
  '01': 'มกราคม', '02': 'กุมภาพันธ์', '03': 'มีนาคม', '04': 'เมษายน',
  '05': 'พฤษภาคม', '06': 'มิถุนายน', '07': 'กรกฎาคม', '08': 'สิงหาคม',
  '09': 'กันยายน', '10': 'ตุลาคม', '11': 'พฤศจิกายน', '12': 'ธันวาคม',
};
const pageTitles = {
  dashboard: 'Dashboard',
  transactions: 'Transactions',
  accounts: 'Accounts',
  debts: 'Debts',
  recurring: 'Recurring',
  goals: 'Goals',
  insights: 'Insights',
  settings: 'Settings',
};

let selectedMonth = localStorage.getItem(LEGACY_MONTH_KEY) || monthKey(localDate());
let state = loadState();

const $ = (id) => document.getElementById(id);
const els = {
  pageTitle: $('pageTitle'),
  todayLabel: $('todayLabel'),
  navLinks: [...document.querySelectorAll('[data-view]')],
  pageViews: [...document.querySelectorAll('[data-page]')],
  monthSelect: $('monthSelect'),
  seedDemoBtn: $('seedDemoBtn'),
  mobilePreviewBtn: $('mobilePreviewBtn'),
  heroMetrics: $('heroMetrics'),
  healthRing: $('healthRing'),
  healthScore: $('healthScore'),
  healthTitle: $('healthTitle'),
  healthAdvice: $('healthAdvice'),
  healthCaption: $('healthCaption'),
  summaryGrid: $('summaryGrid'),
  forecastCards: $('forecastCards'),
  accountSummary: $('accountSummary'),
  dueDebtList: $('dueDebtList'),
  goalSummary: $('goalSummary'),
  transactionForm: $('transactionForm'),
  transactionFormTitle: $('transactionFormTitle'),
  cancelEditBtn: $('cancelEditBtn'),
  editingTransactionId: $('editingTransactionId'),
  transactionType: $('transactionType'),
  transactionDate: $('transactionDate'),
  transactionAmount: $('transactionAmount'),
  transactionAccount: $('transactionAccount'),
  transferFromAccount: $('transferFromAccount'),
  transferToAccount: $('transferToAccount'),
  accountField: $('accountField'),
  fromAccountField: $('fromAccountField'),
  toAccountField: $('toAccountField'),
  transactionCategory: $('transactionCategory'),
  transactionDescription: $('transactionDescription'),
  transactionNote: $('transactionNote'),
  transactionCount: $('transactionCount'),
  transactionRows: $('transactionRows'),
  searchInput: $('searchInput'),
  filterType: $('filterType'),
  exportCsvBtn: $('exportCsvBtn'),
  accountForm: $('accountForm'),
  editingAccountId: $('editingAccountId'),
  accountName: $('accountName'),
  accountType: $('accountType'),
  accountInitial: $('accountInitial'),
  accountCards: $('accountCards'),
  debtForm: $('debtForm'),
  editingDebtId: $('editingDebtId'),
  debtName: $('debtName'),
  debtBalance: $('debtBalance'),
  debtMonthly: $('debtMonthly'),
  debtInterest: $('debtInterest'),
  debtDueDate: $('debtDueDate'),
  debtAccount: $('debtAccount'),
  debtSummary: $('debtSummary'),
  debtCards: $('debtCards'),
  recurringForm: $('recurringForm'),
  editingRecurringId: $('editingRecurringId'),
  recurringName: $('recurringName'),
  recurringType: $('recurringType'),
  recurringAmount: $('recurringAmount'),
  recurringAccount: $('recurringAccount'),
  recurringCategory: $('recurringCategory'),
  recurringFrequency: $('recurringFrequency'),
  recurringNextDate: $('recurringNextDate'),
  recurringCards: $('recurringCards'),
  generateRecurringBtn: $('generateRecurringBtn'),
  goalForm: $('goalForm'),
  editingGoalId: $('editingGoalId'),
  goalName: $('goalName'),
  goalTarget: $('goalTarget'),
  goalCurrent: $('goalCurrent'),
  goalDueDate: $('goalDueDate'),
  goalCards: $('goalCards'),
  healthBreakdown: $('healthBreakdown'),
  smartInsights: $('smartInsights'),
  exportJsonBtn: $('exportJsonBtn'),
  exportAllCsvBtn: $('exportAllCsvBtn'),
  importJsonInput: $('importJsonInput'),
  resetAllBtn: $('resetAllBtn'),
  systemStatus: $('systemStatus'),
  toast: $('toast'),
};

function localDate(date = new Date()) {
  return date.toLocaleDateString('en-CA');
}
function monthKey(dateStr) {
  return dateStr.slice(0, 7);
}
function id(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
function money(value) {
  return Number(value || 0).toLocaleString('th-TH', { maximumFractionDigits: 0 });
}
function monthLabel(key) {
  const [year, month] = key.split('-');
  return `${monthNames[month] || month} พ.ศ. ${Number(year) + 543}`;
}
function parseDate(dateStr) {
  return new Date(`${dateStr}T00:00:00`);
}
function addByFrequency(dateStr, frequency) {
  const date = parseDate(dateStr);
  if (frequency === 'daily') date.setDate(date.getDate() + 1);
  if (frequency === 'weekly') date.setDate(date.getDate() + 7);
  if (frequency === 'monthly') date.setMonth(date.getMonth() + 1);
  if (frequency === 'yearly') date.setFullYear(date.getFullYear() + 1);
  return localDate(date);
}
function daysUntil(dateStr) {
  if (!dateStr) return Infinity;
  return Math.ceil((parseDate(dateStr) - parseDate(localDate())) / 86400000);
}
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;',
  }[char]));
}
function showToast(text, type = 'info') {
  els.toast.textContent = text;
  els.toast.dataset.type = type;
  els.toast.classList.remove('hidden');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => els.toast.classList.add('hidden'), 3200);
}

function defaultState() {
  const cash = { id: 'acc-cash', name: 'Cash', type: 'cash', initialBalance: 0, createdAt: localDate() };
  return {
    version: 2,
    settings: { monthlyBudget: Number(localStorage.getItem(LEGACY_BUDGET_KEY) || 30000), emergencyFundTarget: 60000 },
    accounts: [cash],
    transactions: [],
    debts: [],
    recurring: [],
    goals: [],
    migratedAt: localDate(),
  };
}
function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(APP_KEY));
    if (saved && saved.version === 2) return normalizeState(saved);
  } catch {}

  const next = defaultState();
  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_TX_KEY) || '[]');
    next.transactions = legacy.map((tx) => ({
      id: tx.id || id('tx'),
      date: tx.date || localDate(),
      type: tx.type === 'income' ? 'income' : 'expense',
      amount: Number(tx.amount || 0),
      category: tx.category || (tx.type === 'income' ? 'Other Income' : 'Other Expense'),
      description: tx.description || 'รายการเดิม',
      note: tx.note || '',
      accountId: 'acc-cash',
      createdAt: localDate(),
      source: 'legacy',
    }));
  } catch {}
  localStorage.setItem(APP_KEY, JSON.stringify(next));
  return next;
}
function normalizeState(input) {
  const base = defaultState();
  return {
    ...base,
    ...input,
    settings: { ...base.settings, ...(input.settings || {}) },
    accounts: Array.isArray(input.accounts) && input.accounts.length ? input.accounts : base.accounts,
    transactions: Array.isArray(input.transactions) ? input.transactions : [],
    debts: Array.isArray(input.debts) ? input.debts : [],
    recurring: Array.isArray(input.recurring) ? input.recurring : [],
    goals: Array.isArray(input.goals) ? input.goals : [],
  };
}
function saveState() {
  localStorage.setItem(APP_KEY, JSON.stringify(state));
}
function seedDemoData() {
  const cash = { id: 'acc-cash', name: 'Cash', type: 'cash', initialBalance: 8000, createdAt: localDate() };
  const scb = { id: 'acc-scb', name: 'SCB', type: 'bank', initialBalance: 32000, createdAt: localDate() };
  const wallet = { id: 'acc-wallet', name: 'Wallet', type: 'wallet', initialBalance: 2500, createdAt: localDate() };
  const credit = { id: 'acc-credit', name: 'Credit Card', type: 'credit', initialBalance: 0, createdAt: localDate() };
  const m = monthKey(localDate());
  const prev = monthKey(localDate(new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1)));
  state = {
    version: 2,
    settings: { monthlyBudget: 30000, emergencyFundTarget: 60000 },
    accounts: [cash, scb, wallet, credit],
    transactions: [
      makeTx(`${prev}-01`, 'income', 45000, 'Salary', 'เงินเดือนเดือนก่อน', scb.id),
      makeTx(`${prev}-05`, 'expense', 2400, 'Bills', 'ค่าน้ำค่าไฟ', scb.id),
      makeTx(`${prev}-10`, 'expense', 2800, 'Food', 'มื้อพิเศษกับครอบครัว', credit.id),
      makeTx(`${m}-01`, 'income', 45000, 'Salary', 'เงินเดือนประจำเดือน', scb.id),
      makeTx(`${m}-03`, 'expense', 2100, 'Bills', 'ค่าอินเทอร์เน็ตและโทรศัพท์', scb.id),
      makeTx(`${m}-08`, 'income', 12000, 'Bonus', 'โบนัสพิเศษ', scb.id),
      makeTx(`${m}-10`, 'expense', 4500, 'Travel', 'มัดจำที่พัก', scb.id),
      makeTx(localDate(), 'expense', 90, 'Coffee', 'กาแฟวันนี้', wallet.id),
      { id: id('tx'), date: `${m}-12`, type: 'transfer', amount: 3000, category: 'Transfer', description: 'โอนเข้า Wallet', fromAccountId: scb.id, toAccountId: wallet.id, createdAt: localDate() },
    ],
    debts: [
      { id: id('debt'), name: 'ค่างวดรถ', balance: 420000, monthlyPayment: 8500, interestRate: 3.2, dueDate: `${m}-28`, accountId: scb.id, status: 'active', createdAt: localDate() },
      { id: id('debt'), name: 'บัตรเครดิต', balance: 18500, monthlyPayment: 5000, interestRate: 16, dueDate: `${m}-18`, accountId: scb.id, status: 'active', createdAt: localDate() },
    ],
    recurring: [
      { id: id('rec'), name: 'เงินเดือน', type: 'income', amount: 45000, accountId: scb.id, category: 'Salary', frequency: 'monthly', nextDate: `${m}-01`, active: true, createdAt: localDate() },
      { id: id('rec'), name: 'ค่าโทรศัพท์', type: 'expense', amount: 699, accountId: scb.id, category: 'Bills', frequency: 'monthly', nextDate: `${m}-25`, active: true, createdAt: localDate() },
    ],
    goals: [
      { id: id('goal'), name: 'เงินฉุกเฉิน', target: 60000, current: 22000, dueDate: `${new Date().getFullYear()}-12-31`, createdAt: localDate() },
      { id: id('goal'), name: 'ท่องเที่ยว', target: 30000, current: 8500, dueDate: `${new Date().getFullYear()}-10-31`, createdAt: localDate() },
    ],
    migratedAt: localDate(),
  };
  saveState();
}
function makeTx(date, type, amount, category, description, accountId) {
  return { id: id('tx'), date, type, amount, category, description, accountId, note: '', createdAt: localDate() };
}

function accountName(accountId) {
  return state.accounts.find((a) => a.id === accountId)?.name || 'ไม่ระบุบัญชี';
}
function getAccountBalances() {
  const balances = Object.fromEntries(state.accounts.map((account) => [account.id, Number(account.initialBalance || 0)]));
  state.transactions.forEach((tx) => {
    if (tx.type === 'income') balances[tx.accountId] = (balances[tx.accountId] || 0) + Number(tx.amount || 0);
    if (tx.type === 'expense') balances[tx.accountId] = (balances[tx.accountId] || 0) - Number(tx.amount || 0);
    if (tx.type === 'transfer') {
      balances[tx.fromAccountId] = (balances[tx.fromAccountId] || 0) - Number(tx.amount || 0);
      balances[tx.toAccountId] = (balances[tx.toAccountId] || 0) + Number(tx.amount || 0);
    }
  });
  return balances;
}
function monthTransactions(key = selectedMonth) {
  return state.transactions.filter((tx) => monthKey(tx.date) === key);
}
function statsForMonth(key = selectedMonth) {
  const list = monthTransactions(key);
  const income = list.filter((tx) => tx.type === 'income').reduce((sum, tx) => sum + Number(tx.amount), 0);
  const expense = list.filter((tx) => tx.type === 'expense').reduce((sum, tx) => sum + Number(tx.amount), 0);
  const debtsDue = state.debts.filter((d) => d.status !== 'closed' && monthKey(d.dueDate || '') === key).reduce((sum, d) => sum + Number(d.monthlyPayment || 0), 0);
  const recurringDue = state.recurring.filter((r) => r.active && monthKey(r.nextDate || '') === key && r.type === 'expense').reduce((sum, r) => sum + Number(r.amount || 0), 0);
  return { income, expense, balance: income - expense, debtsDue, recurringDue };
}
function previousMonthKey(key) {
  const [year, month] = key.split('-').map(Number);
  return monthKey(localDate(new Date(year, month - 2, 1)));
}
function forecastForMonth() {
  const stats = statsForMonth();
  const startingBalance = Object.values(getAccountBalances()).reduce((sum, value) => sum + value, 0) - stats.balance;
  const forecastExpense = stats.expense + stats.debtsDue + stats.recurringDue;
  const endingBalance = startingBalance + stats.income - forecastExpense;
  return { startingBalance, income: stats.income, expense: forecastExpense, endingBalance };
}
function calculateHealth() {
  const stats = statsForMonth();
  const balances = Object.values(getAccountBalances()).reduce((sum, value) => sum + value, 0);
  const activeDebt = state.debts.filter((d) => d.status !== 'closed').reduce((sum, d) => sum + Number(d.balance || 0), 0);
  const monthlyDebt = state.debts.filter((d) => d.status !== 'closed').reduce((sum, d) => sum + Number(d.monthlyPayment || 0), 0);
  const savingRate = stats.income > 0 ? Math.max((stats.income - stats.expense) / stats.income, 0) : 0;
  const debtBurden = stats.income > 0 ? monthlyDebt / stats.income : 0;
  const budgetControl = state.settings.monthlyBudget > 0 ? Math.max(1 - stats.expense / state.settings.monthlyBudget, 0) : 0;
  const emergency = state.settings.emergencyFundTarget > 0 ? Math.min(balances / state.settings.emergencyFundTarget, 1) : 0;
  const cashFlow = stats.balance >= 0 ? 1 : 0.25;
  const components = [
    { label: 'Cash Flow', score: cashFlow * 25, detail: stats.balance >= 0 ? 'กระแสเงินสดเป็นบวก' : 'รายจ่ายมากกว่ารายรับ' },
    { label: 'Debt Burden', score: Math.max(1 - debtBurden, 0) * 20, detail: `ภาระหนี้ต่อรายรับ ${Math.round(debtBurden * 100)}%` },
    { label: 'Saving Rate', score: Math.min(savingRate / 0.2, 1) * 20, detail: `อัตราออม ${Math.round(savingRate * 100)}%` },
    { label: 'Budget Control', score: budgetControl * 20, detail: `ใช้งบ ${Math.round((stats.expense / Math.max(state.settings.monthlyBudget, 1)) * 100)}%` },
    { label: 'Emergency Fund', score: emergency * 15, detail: `เงินสำรอง ${Math.round(emergency * 100)}% ของเป้าหมาย` },
  ];
  const score = Math.round(components.reduce((sum, c) => sum + c.score, 0));
  const advice = [];
  if (debtBurden > 0.35) advice.push('ภาระหนี้สูงเกิน 35% ของรายรับ ควรปิดหนี้ดอกเบี้ยสูงก่อน');
  if (stats.expense > state.settings.monthlyBudget) advice.push('มีแนวโน้มใช้เงินเกินงบประมาณเดือนนี้');
  if (emergency < 1) advice.push(`ควรเพิ่มเงินสำรองฉุกเฉินอีก ${money(Math.max(state.settings.emergencyFundTarget - balances, 0))} บาท`);
  if (savingRate < 0.1 && stats.income > 0) advice.push('อัตราออมต่ำกว่า 10% ลองลดรายจ่ายประจำหรือเพิ่มเป้าหมายออม');
  if (!advice.length) advice.push('ภาพรวมดี ควบคุมรายจ่ายและเป้าหมายการเงินต่อเนื่องได้');
  return { score, components, advice, activeDebt };
}

function setActiveView(view) {
  const next = pageTitles[view] ? view : 'dashboard';
  els.pageTitle.textContent = pageTitles[next];
  els.navLinks.forEach((link) => link.classList.toggle('active', link.dataset.view === next));
  els.pageViews.forEach((page) => page.classList.toggle('active', page.dataset.page === next));
  if (location.hash !== `#${next}`) history.replaceState(null, '', `#${next}`);
}
function setMobilePreview(enabled) {
  document.body.classList.toggle('mobile-preview', enabled);
  els.mobilePreviewBtn.setAttribute('aria-pressed', String(enabled));
  els.mobilePreviewBtn.textContent = enabled ? 'ออกจากมุมมองมือถือ' : 'มุมมองมือถือ';
  localStorage.setItem(MOBILE_PREVIEW_KEY, enabled ? 'true' : 'false');
}

function renderSelects() {
  const accountOptions = state.accounts.map((a) => `<option value="${a.id}">${escapeHtml(a.name)} · ${accountTypeLabels[a.type]}</option>`).join('');
  [els.transactionAccount, els.transferFromAccount, els.transferToAccount, els.debtAccount, els.recurringAccount].forEach((select) => select.innerHTML = accountOptions);
  renderCategoryOptions();
}
function renderCategoryOptions() {
  const txType = els.transactionType.value;
  const txCats = txType === 'income' ? incomeCategories : expenseCategories;
  els.transactionCategory.innerHTML = (txType === 'transfer' ? ['Transfer'] : txCats).map((cat) => `<option value="${cat}">${categoryLabels[cat] || cat}</option>`).join('');
  const recCats = els.recurringType.value === 'income' ? incomeCategories : expenseCategories;
  els.recurringCategory.innerHTML = recCats.map((cat) => `<option value="${cat}">${categoryLabels[cat] || cat}</option>`).join('');
  els.accountField.classList.toggle('hidden', txType === 'transfer');
  els.fromAccountField.classList.toggle('hidden', txType !== 'transfer');
  els.toAccountField.classList.toggle('hidden', txType !== 'transfer');
}
function renderMonthSelect() {
  const months = new Set([selectedMonth, monthKey(localDate())]);
  state.transactions.forEach((tx) => months.add(monthKey(tx.date)));
  const options = [...months].sort((a, b) => b.localeCompare(a));
  els.monthSelect.innerHTML = options.map((m) => `<option value="${m}">${monthLabel(m)}</option>`).join('');
  els.monthSelect.value = selectedMonth;
  els.todayLabel.textContent = `วันนี้ ${localDate()} · ${monthLabel(selectedMonth)}`;
}

function renderDashboard() {
  const stats = statsForMonth();
  const forecast = forecastForMonth();
  const health = calculateHealth();
  const budgetPct = Math.min((stats.expense / Math.max(state.settings.monthlyBudget, 1)) * 100, 100);
  els.healthScore.textContent = health.score;
  els.healthRing.style.setProperty('--pulse', `${health.score * 3.6}deg`);
  els.healthTitle.textContent = health.score >= 80 ? 'สุขภาพการเงินแข็งแรง' : health.score >= 55 ? 'สุขภาพการเงินพอใช้' : 'ควรปรับแผนการเงิน';
  els.healthAdvice.textContent = health.advice[0];
  els.healthCaption.textContent = `งบเดือนนี้ใช้ไป ${Math.round(budgetPct)}%`;
  els.heroMetrics.innerHTML = [
    ['รายรับเดือนนี้', money(stats.income), 'income'],
    ['รายจ่ายเดือนนี้', money(stats.expense), 'expense'],
    ['คาดการณ์ปลายเดือน', money(forecast.endingBalance), forecast.endingBalance >= 0 ? 'balance' : 'expense'],
  ].map(metricCard).join('');
  els.summaryGrid.innerHTML = [
    ['ยอดบัญชีรวม', money(Object.values(getAccountBalances()).reduce((s, v) => s + v, 0)), 'balance', '◆'],
    ['หนี้คงเหลือ', money(health.activeDebt), 'expense', '↓'],
    ['ต้องจ่ายหนี้เดือนนี้', money(stats.debtsDue), 'neutral', '◌'],
    ['เป้าหมายทั้งหมด', `${state.goals.length} เป้าหมาย`, 'income', '↗'],
  ].map(([label, value, cls, icon]) => `<article class="stat stat-${cls}"><i>${icon}</i><small>${label}</small><strong class="${cls}">${value}</strong></article>`).join('');
  els.forecastCards.innerHTML = [
    ['เงินต้นเดือน', forecast.startingBalance],
    ['รายรับ', forecast.income],
    ['รายจ่าย+หนี้', forecast.expense],
    ['คาดการณ์ปลายเดือน', forecast.endingBalance],
  ].map(([label, value]) => `<div class="mini-card"><span>${label}</span><strong>${money(value)}</strong></div>`).join('');
  renderAccountSummary();
  renderDueDebts();
  renderGoalSummary();
}
function metricCard([label, value, cls]) {
  return `<div class="hero-metric"><span>${label}</span><strong class="${cls}">${value}</strong></div>`;
}
function renderAccountSummary() {
  const balances = getAccountBalances();
  els.accountSummary.innerHTML = state.accounts.length ? state.accounts.map((a) => stackItem(a.name, accountTypeLabels[a.type], money(balances[a.id] || 0))).join('') : empty('ยังไม่มีบัญชี');
}
function renderDueDebts() {
  const due = state.debts.filter((d) => d.status !== 'closed').sort((a, b) => daysUntil(a.dueDate) - daysUntil(b.dueDate)).slice(0, 4);
  els.dueDebtList.innerHTML = due.length ? due.map((d) => stackItem(d.name, `${d.dueDate || 'ไม่ระบุวัน'} · เหลือ ${money(d.balance)}`, money(d.monthlyPayment || 0))).join('') : empty('ยังไม่มีหนี้ที่ต้องติดตาม');
}
function renderGoalSummary() {
  const goals = [...state.goals].sort((a, b) => (b.current / b.target) - (a.current / a.target)).slice(0, 4);
  els.goalSummary.innerHTML = goals.length ? goals.map((g) => {
    const pct = Math.min((g.current / Math.max(g.target, 1)) * 100, 100);
    return `<div class="stack-item"><div><strong>${escapeHtml(g.name)}</strong><span>${money(g.current)} / ${money(g.target)} บาท</span><div class="inline-progress"><i style="width:${pct}%"></i></div></div><b>${pct.toFixed(0)}%</b></div>`;
  }).join('') : empty('ยังไม่มีเป้าหมาย');
}

function renderTransactions() {
  const search = els.searchInput.value.trim().toLowerCase();
  const type = els.filterType.value;
  const rows = state.transactions
    .filter((tx) => type === 'all' || tx.type === type)
    .filter((tx) => {
      const text = `${tx.description} ${tx.category} ${accountName(tx.accountId || tx.fromAccountId || tx.toAccountId)}`.toLowerCase();
      return !search || text.includes(search);
    })
    .sort((a, b) => b.date.localeCompare(a.date));
  els.transactionCount.textContent = `แสดง ${rows.length} จาก ${state.transactions.length} รายการ`;
  els.transactionRows.innerHTML = rows.length ? rows.map((tx) => {
    const account = tx.type === 'transfer' ? `${accountName(tx.fromAccountId)} → ${accountName(tx.toAccountId)}` : accountName(tx.accountId);
    const sign = tx.type === 'income' ? '+' : tx.type === 'expense' ? '-' : '';
    return `<tr><td>${tx.date}</td><td><span class="badge ${tx.type}">${tx.type === 'income' ? 'รายรับ' : tx.type === 'expense' ? 'รายจ่าย' : 'โอนเงิน'}</span></td><td>${escapeHtml(account)}</td><td>${categoryLabels[tx.category] || tx.category}</td><td>${escapeHtml(tx.description)}</td><td class="right">${sign}${money(tx.amount)}</td><td><div class="row-actions"><button data-edit-tx="${tx.id}">แก้ไข</button><button data-delete-tx="${tx.id}">ลบ</button></div></td></tr>`;
  }).join('') : `<tr><td colspan="7">${empty('ยังไม่มีรายการ')}</td></tr>`;
}
function renderAccounts() {
  const balances = getAccountBalances();
  els.accountCards.innerHTML = state.accounts.map((a) => `<article class="data-card"><span>${accountTypeLabels[a.type]}</span><h3>${escapeHtml(a.name)}</h3><strong>${money(balances[a.id] || 0)}</strong><div class="row-actions"><button data-edit-account="${a.id}">แก้ไข</button><button data-delete-account="${a.id}">ลบ</button></div></article>`).join('');
}
function renderDebts() {
  const active = state.debts.filter((d) => d.status !== 'closed');
  const total = active.reduce((s, d) => s + Number(d.balance || 0), 0);
  const monthly = active.reduce((s, d) => s + Number(d.monthlyPayment || 0), 0);
  const closeFirst = [...active].sort((a, b) => (b.interestRate || 0) - (a.interestRate || 0))[0];
  els.debtSummary.innerHTML = [
    ['หนี้รวม', money(total), 'expense', '↓'],
    ['ต้องจ่ายเดือนนี้', money(monthly), 'neutral', '◌'],
    ['ควรปิดก่อน', closeFirst ? closeFirst.name : '-', 'balance', '◆'],
  ].map(([label, value, cls, icon]) => `<article class="stat stat-${cls}"><i>${icon}</i><small>${label}</small><strong class="${cls}">${escapeHtml(value)}</strong></article>`).join('');
  els.debtCards.innerHTML = state.debts.map((d) => `<article class="data-card"><span>${d.status === 'closed' ? 'ปิดแล้ว' : `ครบกำหนด ${d.dueDate || '-'}`}</span><h3>${escapeHtml(d.name)}</h3><p>ยอดคงเหลือ ${money(d.balance)} · ดอกเบี้ย ${Number(d.interestRate || 0)}%</p><strong>${money(d.monthlyPayment || 0)} / เดือน</strong><div class="row-actions"><button data-pay-debt="${d.id}">ชำระ</button><button data-edit-debt="${d.id}">แก้ไข</button><button data-delete-debt="${d.id}">ลบ</button></div></article>`).join('') || empty('ยังไม่มีหนี้');
}
function renderRecurring() {
  els.recurringCards.innerHTML = state.recurring.map((r) => `<article class="data-card"><span>${frequencyLabels[r.frequency]} · ${r.nextDate}</span><h3>${escapeHtml(r.name)}</h3><p>${r.type === 'income' ? 'รายรับ' : 'รายจ่าย'} · ${accountName(r.accountId)} · ${categoryLabels[r.category] || r.category}</p><strong>${money(r.amount)}</strong><div class="row-actions"><button data-generate-rec="${r.id}">สร้างรายการ</button><button data-delete-rec="${r.id}">ลบ</button></div></article>`).join('') || empty('ยังไม่มีรายการซ้ำ');
}
function renderGoals() {
  els.goalCards.innerHTML = state.goals.map((g) => {
    const pct = Math.min((g.current / Math.max(g.target, 1)) * 100, 100);
    return `<article class="data-card"><span>${g.dueDate || 'ไม่ระบุวันเป้าหมาย'}</span><h3>${escapeHtml(g.name)}</h3><p>${money(g.current)} / ${money(g.target)} บาท</p><div class="inline-progress"><i style="width:${pct}%"></i></div><strong>${pct.toFixed(0)}%</strong><div class="row-actions"><button data-add-goal="${g.id}">เพิ่มเงิน</button><button data-delete-goal="${g.id}">ลบ</button></div></article>`;
  }).join('') || empty('ยังไม่มีเป้าหมาย');
}
function renderInsights() {
  const health = calculateHealth();
  const prev = statsForMonth(previousMonthKey(selectedMonth));
  const current = statsForMonth();
  const diff = current.expense - prev.expense;
  const forecast = forecastForMonth();
  const insights = [...health.advice];
  if (prev.expense > 0) insights.push(diff > 0 ? `รายจ่ายเดือนนี้สูงกว่าเดือนก่อน ${money(diff)} บาท` : `รายจ่ายเดือนนี้ลดลงจากเดือนก่อน ${money(Math.abs(diff))} บาท`);
  if (forecast.endingBalance < 0) insights.push('คาดการณ์เงินปลายเดือนติดลบ ควรลดรายจ่ายหรือเลื่อนรายการไม่จำเป็น');
  els.smartInsights.innerHTML = insights.map((text) => `<div class="insight">${escapeHtml(text)}</div>`).join('');
  els.healthBreakdown.innerHTML = health.components.map((c) => stackItem(c.label, c.detail, `${Math.round(c.score)} pts`)).join('');
}
function renderSettings() {
  els.systemStatus.innerHTML = [
    stackItem('Schema', `Version ${state.version}`, 'OK'),
    stackItem('Transactions', `${state.transactions.length} รายการ`, 'Local'),
    stackItem('Accounts', `${state.accounts.length} บัญชี`, 'Local'),
    stackItem('Debts / Goals', `${state.debts.length} หนี้ · ${state.goals.length} เป้าหมาย`, 'Local'),
  ].join('');
}
function renderAll() {
  renderMonthSelect();
  renderSelects();
  renderDashboard();
  renderTransactions();
  renderAccounts();
  renderDebts();
  renderRecurring();
  renderGoals();
  renderInsights();
  renderSettings();
}
function stackItem(title, subtitle, value) {
  return `<div class="stack-item"><div><strong>${escapeHtml(title)}</strong><span>${escapeHtml(subtitle)}</span></div><b>${escapeHtml(value)}</b></div>`;
}
function empty(text) {
  return `<div class="empty-state">${escapeHtml(text)}</div>`;
}

function resetTransactionForm() {
  els.editingTransactionId.value = '';
  els.transactionFormTitle.textContent = 'บันทึกรายการ';
  els.cancelEditBtn.classList.add('hidden');
  els.transactionForm.reset();
  els.transactionDate.value = localDate();
  renderCategoryOptions();
}
function fillTransactionForm(tx) {
  setActiveView('transactions');
  els.editingTransactionId.value = tx.id;
  els.transactionFormTitle.textContent = 'แก้ไขรายการ';
  els.cancelEditBtn.classList.remove('hidden');
  els.transactionType.value = tx.type;
  renderCategoryOptions();
  els.transactionDate.value = tx.date;
  els.transactionAmount.value = tx.amount;
  els.transactionCategory.value = tx.category;
  els.transactionDescription.value = tx.description;
  els.transactionNote.value = tx.note || '';
  if (tx.type === 'transfer') {
    els.transferFromAccount.value = tx.fromAccountId;
    els.transferToAccount.value = tx.toAccountId;
  } else {
    els.transactionAccount.value = tx.accountId;
  }
}
function submitTransaction(event) {
  event.preventDefault();
  const type = els.transactionType.value;
  const amount = Number(els.transactionAmount.value || 0);
  if (!amount || amount <= 0) return showToast('กรุณากรอกจำนวนเงินให้ถูกต้อง', 'error');
  const payload = {
    id: els.editingTransactionId.value || id('tx'),
    date: els.transactionDate.value || localDate(),
    type,
    amount,
    category: type === 'transfer' ? 'Transfer' : els.transactionCategory.value,
    description: els.transactionDescription.value.trim() || (type === 'transfer' ? 'โอนเงินระหว่างบัญชี' : categoryLabels[els.transactionCategory.value]),
    note: els.transactionNote.value.trim(),
    createdAt: localDate(),
  };
  if (type === 'transfer') {
    if (els.transferFromAccount.value === els.transferToAccount.value) return showToast('บัญชีต้นทางและปลายทางต้องไม่ซ้ำกัน', 'error');
    payload.fromAccountId = els.transferFromAccount.value;
    payload.toAccountId = els.transferToAccount.value;
  } else {
    payload.accountId = els.transactionAccount.value;
  }
  const index = state.transactions.findIndex((tx) => tx.id === payload.id);
  if (index >= 0) state.transactions[index] = payload;
  else state.transactions.unshift(payload);
  selectedMonth = monthKey(payload.date);
  localStorage.setItem(LEGACY_MONTH_KEY, selectedMonth);
  saveState();
  resetTransactionForm();
  renderAll();
  showToast('บันทึกรายการแล้ว');
}
function submitAccount(event) {
  event.preventDefault();
  const payload = { id: els.editingAccountId.value || id('acc'), name: els.accountName.value.trim(), type: els.accountType.value, initialBalance: Number(els.accountInitial.value || 0), createdAt: localDate() };
  if (!payload.name) return showToast('กรุณากรอกชื่อบัญชี', 'error');
  const index = state.accounts.findIndex((a) => a.id === payload.id);
  if (index >= 0) state.accounts[index] = payload;
  else state.accounts.push(payload);
  els.accountForm.reset();
  els.editingAccountId.value = '';
  saveState();
  renderAll();
}
function submitDebt(event) {
  event.preventDefault();
  const payload = { id: els.editingDebtId.value || id('debt'), name: els.debtName.value.trim(), balance: Number(els.debtBalance.value || 0), monthlyPayment: Number(els.debtMonthly.value || 0), interestRate: Number(els.debtInterest.value || 0), dueDate: els.debtDueDate.value, accountId: els.debtAccount.value, status: Number(els.debtBalance.value || 0) <= 0 ? 'closed' : 'active', createdAt: localDate() };
  if (!payload.name) return showToast('กรุณากรอกชื่อหนี้', 'error');
  const index = state.debts.findIndex((d) => d.id === payload.id);
  if (index >= 0) state.debts[index] = payload;
  else state.debts.push(payload);
  els.debtForm.reset();
  els.editingDebtId.value = '';
  saveState();
  renderAll();
}
function submitRecurring(event) {
  event.preventDefault();
  const payload = { id: els.editingRecurringId.value || id('rec'), name: els.recurringName.value.trim(), type: els.recurringType.value, amount: Number(els.recurringAmount.value || 0), accountId: els.recurringAccount.value, category: els.recurringCategory.value, frequency: els.recurringFrequency.value, nextDate: els.recurringNextDate.value, active: true, createdAt: localDate() };
  if (!payload.name || !payload.amount || !payload.nextDate) return showToast('กรุณากรอกรายการซ้ำให้ครบ', 'error');
  const index = state.recurring.findIndex((r) => r.id === payload.id);
  if (index >= 0) state.recurring[index] = payload;
  else state.recurring.push(payload);
  els.recurringForm.reset();
  els.recurringNextDate.value = localDate();
  saveState();
  renderAll();
}
function submitGoal(event) {
  event.preventDefault();
  const payload = { id: els.editingGoalId.value || id('goal'), name: els.goalName.value.trim(), target: Number(els.goalTarget.value || 0), current: Number(els.goalCurrent.value || 0), dueDate: els.goalDueDate.value, createdAt: localDate() };
  if (!payload.name || payload.target <= 0) return showToast('กรุณากรอกเป้าหมายให้ถูกต้อง', 'error');
  const index = state.goals.findIndex((g) => g.id === payload.id);
  if (index >= 0) state.goals[index] = payload;
  else state.goals.push(payload);
  els.goalForm.reset();
  saveState();
  renderAll();
}
function generateRecurring(ruleId = null, silent = false) {
  let count = 0;
  state.recurring.forEach((rule) => {
    if (ruleId && rule.id !== ruleId) return;
    while (rule.active && rule.nextDate && parseDate(rule.nextDate) <= parseDate(localDate())) {
      state.transactions.unshift(makeTx(rule.nextDate, rule.type, rule.amount, rule.category, rule.name, rule.accountId));
      rule.nextDate = addByFrequency(rule.nextDate, rule.frequency);
      count += 1;
      if (count > 60) break;
    }
  });
  saveState();
  renderAll();
  if (!silent) showToast(count ? `สร้างรายการซ้ำ ${count} รายการแล้ว` : 'ยังไม่มีรายการซ้ำที่ถึงกำหนด');
}
function payDebt(debtId) {
  const debt = state.debts.find((d) => d.id === debtId);
  if (!debt) return;
  const amount = Math.min(Number(debt.monthlyPayment || debt.balance || 0), Number(debt.balance || 0));
  if (!amount) return;
  debt.balance = Math.max(Number(debt.balance || 0) - amount, 0);
  debt.status = debt.balance <= 0 ? 'closed' : 'active';
  state.transactions.unshift(makeTx(localDate(), 'expense', amount, 'Debt Payment', `ชำระหนี้: ${debt.name}`, debt.accountId || state.accounts[0].id));
  saveState();
  renderAll();
}
function addGoalMoney(goalId) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal) return;
  const value = Number(prompt('เพิ่มเงินเข้าเป้าหมายจำนวนเท่าไร?', '1000') || 0);
  if (value <= 0) return;
  goal.current = Math.min(Number(goal.current || 0) + value, Number(goal.target || 0));
  saveState();
  renderAll();
}
function exportJson() {
  download(`MoneyFlow_Backup_${localDate()}.json`, JSON.stringify(state, null, 2), 'application/json');
}
function exportCsv() {
  const header = ['date', 'type', 'account', 'toAccount', 'category', 'description', 'amount', 'note'];
  const lines = state.transactions.map((tx) => [
    tx.date, tx.type, accountName(tx.accountId || tx.fromAccountId), tx.toAccountId ? accountName(tx.toAccountId) : '',
    categoryLabels[tx.category] || tx.category, tx.description, tx.amount, tx.note || '',
  ].map(csvCell).join(','));
  download(`MoneyFlow_Transactions_${localDate()}.csv`, '\uFEFF' + [header.join(','), ...lines].join('\n'), 'text/csv;charset=utf-8');
}
function csvCell(value) {
  return `"${String(value ?? '').replace(/"/g, '""')}"`;
}
function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

els.navLinks.forEach((link) => link.addEventListener('click', () => setActiveView(link.dataset.view)));
document.querySelectorAll('[data-view].nav-jump').forEach((button) => button.addEventListener('click', () => setActiveView(button.dataset.view)));
window.addEventListener('hashchange', () => setActiveView(location.hash.replace('#', '')));
els.monthSelect.addEventListener('change', () => { selectedMonth = els.monthSelect.value; localStorage.setItem(LEGACY_MONTH_KEY, selectedMonth); renderAll(); });
els.seedDemoBtn.addEventListener('click', () => { if (confirm('โหลดข้อมูลตัวอย่างและแทนที่ข้อมูลปัจจุบันใช่ไหม?')) { seedDemoData(); selectedMonth = monthKey(localDate()); renderAll(); } });
els.mobilePreviewBtn.addEventListener('click', () => setMobilePreview(!document.body.classList.contains('mobile-preview')));
els.transactionType.addEventListener('change', renderCategoryOptions);
els.recurringType.addEventListener('change', renderCategoryOptions);
els.transactionForm.addEventListener('submit', submitTransaction);
els.cancelEditBtn.addEventListener('click', resetTransactionForm);
els.accountForm.addEventListener('submit', submitAccount);
els.debtForm.addEventListener('submit', submitDebt);
els.recurringForm.addEventListener('submit', submitRecurring);
els.goalForm.addEventListener('submit', submitGoal);
els.generateRecurringBtn.addEventListener('click', () => generateRecurring());
els.searchInput.addEventListener('input', renderTransactions);
els.filterType.addEventListener('change', renderTransactions);
els.exportCsvBtn.addEventListener('click', exportCsv);
els.exportAllCsvBtn.addEventListener('click', exportCsv);
els.exportJsonBtn.addEventListener('click', exportJson);
els.importJsonInput.addEventListener('change', async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    state = normalizeState(JSON.parse(await file.text()));
    saveState();
    renderAll();
    showToast('นำเข้าข้อมูลเรียบร้อย');
  } catch {
    showToast('ไฟล์ JSON ไม่ถูกต้อง', 'error');
  }
});
els.resetAllBtn.addEventListener('click', () => {
  if (!confirm('ล้างข้อมูลทั้งหมดจริงไหม?')) return;
  state = defaultState();
  saveState();
  renderAll();
});
document.body.addEventListener('click', (event) => {
  const target = event.target;
  const editTx = target.getAttribute('data-edit-tx');
  const deleteTx = target.getAttribute('data-delete-tx');
  const editAccount = target.getAttribute('data-edit-account');
  const deleteAccount = target.getAttribute('data-delete-account');
  const payDebtId = target.getAttribute('data-pay-debt');
  const editDebt = target.getAttribute('data-edit-debt');
  const deleteDebt = target.getAttribute('data-delete-debt');
  const generateRec = target.getAttribute('data-generate-rec');
  const deleteRec = target.getAttribute('data-delete-rec');
  const addGoal = target.getAttribute('data-add-goal');
  const deleteGoal = target.getAttribute('data-delete-goal');
  if (editTx) fillTransactionForm(state.transactions.find((tx) => tx.id === editTx));
  if (deleteTx && confirm('ลบรายการนี้ใช่ไหม?')) { state.transactions = state.transactions.filter((tx) => tx.id !== deleteTx); saveState(); renderAll(); }
  if (editAccount) { const a = state.accounts.find((x) => x.id === editAccount); els.editingAccountId.value = a.id; els.accountName.value = a.name; els.accountType.value = a.type; els.accountInitial.value = a.initialBalance; }
  if (deleteAccount && state.accounts.length > 1 && confirm('ลบบัญชีนี้ใช่ไหม?')) { state.accounts = state.accounts.filter((a) => a.id !== deleteAccount); saveState(); renderAll(); }
  if (payDebtId) payDebt(payDebtId);
  if (editDebt) { const d = state.debts.find((x) => x.id === editDebt); els.editingDebtId.value = d.id; els.debtName.value = d.name; els.debtBalance.value = d.balance; els.debtMonthly.value = d.monthlyPayment; els.debtInterest.value = d.interestRate; els.debtDueDate.value = d.dueDate; els.debtAccount.value = d.accountId; }
  if (deleteDebt && confirm('ลบหนี้นี้ใช่ไหม?')) { state.debts = state.debts.filter((d) => d.id !== deleteDebt); saveState(); renderAll(); }
  if (generateRec) generateRecurring(generateRec);
  if (deleteRec && confirm('ลบรายการซ้ำนี้ใช่ไหม?')) { state.recurring = state.recurring.filter((r) => r.id !== deleteRec); saveState(); renderAll(); }
  if (addGoal) addGoalMoney(addGoal);
  if (deleteGoal && confirm('ลบเป้าหมายนี้ใช่ไหม?')) { state.goals = state.goals.filter((g) => g.id !== deleteGoal); saveState(); renderAll(); }
});

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(console.warn));
}

generateRecurring(null, true);
resetTransactionForm();
els.recurringNextDate.value = localDate();
renderAll();
setActiveView(location.hash.replace('#', '') || 'dashboard');
setMobilePreview(localStorage.getItem(MOBILE_PREVIEW_KEY) === 'true');
