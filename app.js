const TX_KEY = 'moneyflow_txs';
const BUDGET_KEY = 'moneyflow_budget';
const MONTH_KEY = 'moneyflow_selected_month';
const MOBILE_PREVIEW_KEY = 'moneyflow_mobile_preview';

const incomeCategories = ['Salary', 'Bonus', 'Freelance', 'Other Income'];
const expenseCategories = ['Food', 'Coffee', 'Transportation', 'Shopping', 'Entertainment', 'Bills', 'Health', 'Travel', 'Alcohol / Social', 'Other Expense'];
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
  'Alcohol / Social': 'สังสรรค์',
  'Other Expense': 'รายจ่ายอื่น ๆ',
};
const paymentLabels = {
  Cash: 'เงินสด',
  'Bank Transfer': 'โอนผ่านธนาคาร',
  'Credit Card': 'บัตรเครดิต',
  'E-Wallet': 'e-Wallet',
};
const monthNames = {
  '01': 'มกราคม', '02': 'กุมภาพันธ์', '03': 'มีนาคม', '04': 'เมษายน',
  '05': 'พฤษภาคม', '06': 'มิถุนายน', '07': 'กรกฎาคม', '08': 'สิงหาคม',
  '09': 'กันยายน', '10': 'ตุลาคม', '11': 'พฤศจิกายน', '12': 'ธันวาคม',
};

let transactions = loadJson(TX_KEY, []);
let selectedMonth = localStorage.getItem(MONTH_KEY) || monthKey(localDate());
let budgetLimit = Number(localStorage.getItem(BUDGET_KEY) || 30000);

const els = {
  pageTitle: document.getElementById('pageTitle'),
  navLinks: [...document.querySelectorAll('[data-view]')],
  pageViews: [...document.querySelectorAll('[data-page]')],
  todayLabel: document.getElementById('todayLabel'),
  monthSelect: document.getElementById('monthSelect'),
  loadDemoBtn: document.getElementById('loadDemoBtn'),
  clearBtn: document.getElementById('clearBtn'),
  mobilePreviewBtn: document.getElementById('mobilePreviewBtn'),
  heroMetrics: document.getElementById('heroMetrics'),
  pulseRing: document.getElementById('pulseRing'),
  pulsePercent: document.getElementById('pulsePercent'),
  pulseCaption: document.getElementById('pulseCaption'),
  cashflowBars: document.getElementById('cashflowBars'),
  categoryPills: document.getElementById('categoryPills'),
  summary: document.getElementById('summary'),
  budgetInput: document.getElementById('budgetInput'),
  budgetBar: document.getElementById('budgetBar'),
  budgetStatus: document.getElementById('budgetStatus'),
  form: document.getElementById('form'),
  formTitle: document.getElementById('formTitle'),
  cancelEditBtn: document.getElementById('cancelEditBtn'),
  editingId: document.getElementById('editingId'),
  dateInput: document.getElementById('dateInput'),
  amountInput: document.getElementById('amountInput'),
  categorySelect: document.getElementById('categorySelect'),
  paymentSelect: document.getElementById('paymentSelect'),
  descriptionInput: document.getElementById('descriptionInput'),
  noteInput: document.getElementById('noteInput'),
  insights: document.getElementById('insights'),
  transactionCount: document.getElementById('transactionCount'),
  exportBtn: document.getElementById('exportBtn'),
  searchInput: document.getElementById('searchInput'),
  filterType: document.getElementById('filterType'),
  rows: document.getElementById('transactionRows'),
  recentPreview: document.getElementById('recentPreview'),
  toast: document.getElementById('toast'),
};

const pageTitles = {
  overview: 'ภาพรวม',
  record: 'บันทึกรายการ',
  budget: 'งบ/วิเคราะห์',
  transactions: 'รายการทั้งหมด',
};

function localDate(date = new Date()) {
  return date.toLocaleDateString('en-CA');
}

function monthKey(dateStr) {
  return dateStr.slice(0, 7);
}

function loadJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function saveTransactions() {
  localStorage.setItem(TX_KEY, JSON.stringify(transactions));
}

function money(value) {
  return Number(value || 0).toLocaleString('th-TH');
}

function monthLabel(key) {
  const [year, month] = key.split('-');
  return `${monthNames[month] || month} พ.ศ. ${Number(year) + 543}`;
}

function showToast(text) {
  els.toast.textContent = text;
  els.toast.classList.remove('hidden');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => els.toast.classList.add('hidden'), 2500);
}

function setActiveView(view) {
  const nextView = pageTitles[view] ? view : 'overview';
  els.pageTitle.textContent = pageTitles[nextView];
  els.navLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.view === nextView);
  });
  els.pageViews.forEach((page) => {
    page.classList.toggle('active', page.dataset.page === nextView);
  });
  if (location.hash !== `#${nextView}`) {
    history.replaceState(null, '', `#${nextView}`);
  }
}

function setMobilePreview(enabled) {
  document.body.classList.toggle('mobile-preview', enabled);
  els.mobilePreviewBtn.setAttribute('aria-pressed', String(enabled));
  els.mobilePreviewBtn.textContent = enabled ? 'ออกจากมุมมองมือถือ' : 'มุมมองมือถือ';
  localStorage.setItem(MOBILE_PREVIEW_KEY, enabled ? 'true' : 'false');
}

function getDemoTransactions() {
  const thisMonth = monthKey(localDate());
  const [year, month] = thisMonth.split('-').map(Number);
  const prevMonthDate = new Date(year, month - 2, 1);
  const prevMonth = monthKey(localDate(prevMonthDate));
  return [
    tx(`${prevMonth}-01`, 'income', 'Salary', 45000, 'เงินเดือนประจำเดือน'),
    tx(`${prevMonth}-05`, 'expense', 'Bills', 2450, 'ค่าน้ำค่าไฟ'),
    tx(`${prevMonth}-10`, 'expense', 'Food', 2800, 'มื้อพิเศษกับครอบครัว'),
    tx(`${prevMonth}-20`, 'expense', 'Transportation', 1500, 'เติมน้ำมัน'),
    tx(`${thisMonth}-01`, 'income', 'Salary', 45000, 'เงินเดือนประจำเดือน'),
    tx(`${thisMonth}-04`, 'expense', 'Food', 120, 'อาหารกลางวัน'),
    tx(`${thisMonth}-05`, 'expense', 'Shopping', 1190, 'ซื้อของใช้'),
    tx(`${thisMonth}-07`, 'expense', 'Transportation', 1200, 'ค่าเดินทาง'),
    tx(`${thisMonth}-08`, 'income', 'Bonus', 12000, 'โบนัสพิเศษ'),
    tx(`${thisMonth}-10`, 'expense', 'Travel', 4500, 'มัดจำที่พัก'),
    tx(localDate(), 'expense', 'Coffee', 90, 'กาแฟวันนี้'),
  ];
}

function tx(date, type, category, amount, description) {
  return {
    id: `demo-${date}-${category}-${Math.random().toString(36).slice(2, 7)}`,
    date,
    type,
    category,
    description,
    amount,
    paymentMethod: type === 'income' ? 'Bank Transfer' : 'E-Wallet',
  };
}

function currentType() {
  return document.querySelector('input[name="type"]:checked').value;
}

function setType(type) {
  document.querySelector(`input[name="type"][value="${type}"]`).checked = true;
  renderCategories();
}

function renderCategories() {
  const list = currentType() === 'income' ? incomeCategories : expenseCategories;
  const current = els.categorySelect.value;
  els.categorySelect.innerHTML = list.map((cat) => `<option value="${cat}">${categoryLabels[cat] || cat}</option>`).join('');
  if (list.includes(current)) els.categorySelect.value = current;
}

function renderPayments() {
  els.paymentSelect.innerHTML = Object.entries(paymentLabels)
    .map(([value, label]) => `<option value="${value}">${label}</option>`)
    .join('');
}

function monthTransactions() {
  return transactions.filter((t) => monthKey(t.date) === selectedMonth);
}

function calculateStats() {
  const list = monthTransactions();
  const income = list.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expense = list.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const todaySpend = transactions.filter((t) => t.date === localDate() && t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const daysInMonth = new Date(Number(selectedMonth.slice(0, 4)), Number(selectedMonth.slice(5, 7)), 0).getDate();
  const divisor = selectedMonth === monthKey(localDate()) ? Number(localDate().slice(8, 10)) : daysInMonth;
  return { income, expense, balance: income - expense, todaySpend, avgDaily: expense / Math.max(divisor, 1) };
}

function renderMonthSelect() {
  const months = new Set([monthKey(localDate()), selectedMonth]);
  transactions.forEach((t) => months.add(monthKey(t.date)));
  const options = [...months].sort((a, b) => b.localeCompare(a));
  els.monthSelect.innerHTML = options.map((m) => `<option value="${m}">${monthLabel(m)}</option>`).join('');
  els.monthSelect.value = selectedMonth;
}

function renderSummary() {
  const stats = calculateStats();
  els.todayLabel.textContent = `วันนี้ ${localDate()} | ${monthLabel(selectedMonth)}`;
  els.summary.innerHTML = [
    ['รายรับ', money(stats.income), 'income', '↗'],
    ['รายจ่าย', money(stats.expense), 'expense', '↘'],
    ['คงเหลือสุทธิ', money(stats.balance), 'balance', '◆'],
    ['เฉลี่ยรายวัน', money(stats.avgDaily.toFixed(0)), 'neutral', '◌'],
  ].map(([label, value, cls, icon]) => `
    <article class="stat stat-${cls}">
      <i>${icon}</i>
      <small>${label}</small>
      <strong class="${cls}">${value}</strong>
    </article>
  `).join('');

  const pct = budgetLimit > 0 ? (stats.expense / budgetLimit) * 100 : 0;
  els.budgetInput.value = budgetLimit;
  els.budgetBar.style.width = `${Math.min(pct, 100)}%`;
  els.budgetBar.style.background = pct >= 100 ? 'var(--red)' : pct >= 80 ? 'var(--amber)' : 'var(--green)';
  const remaining = budgetLimit - stats.expense;
  els.budgetStatus.textContent = remaining >= 0
    ? `ใช้ไป ${pct.toFixed(1)}% คงเหลือ ${money(remaining)}`
    : `เกินงบแล้ว ${money(Math.abs(remaining))}`;
}

function renderDashboard() {
  const stats = calculateStats();
  const expenses = monthTransactions().filter((t) => t.type === 'expense');
  const budgetPct = budgetLimit > 0 ? Math.min((stats.expense / budgetLimit) * 100, 100) : 0;
  const savingsRate = stats.income > 0 ? (stats.balance / stats.income) * 100 : 0;
  const maxFlow = Math.max(stats.income, stats.expense, 1);

  els.heroMetrics.innerHTML = [
    ['เงินคงเหลือ', money(stats.balance), stats.balance >= 0 ? 'income' : 'expense'],
    ['ใช้วันนี้', money(stats.todaySpend), 'expense'],
    ['อัตราออม', `${Math.max(savingsRate, 0).toFixed(0)}%`, 'balance'],
  ].map(([label, value, cls]) => `
    <div class="hero-metric">
      <span>${label}</span>
      <strong class="${cls}">${value}</strong>
    </div>
  `).join('');

  els.pulseRing.style.setProperty('--pulse', `${budgetPct * 3.6}deg`);
  els.pulseRing.classList.toggle('danger', budgetPct >= 90);
  els.pulseRing.classList.toggle('warn', budgetPct >= 70 && budgetPct < 90);
  els.pulsePercent.textContent = `${budgetPct.toFixed(0)}%`;
  els.pulseCaption.textContent = budgetPct >= 100
    ? 'งบเดือนนี้ทะลุเพดานแล้ว'
    : budgetPct >= 70
      ? 'ใกล้แตะเพดานงบ ควรดูรายจ่ายหลัก'
      : 'งบยังอยู่ในโซนควบคุมได้';

  els.cashflowBars.innerHTML = [
    ['รายรับ', stats.income, 'income'],
    ['รายจ่าย', stats.expense, 'expense'],
  ].map(([label, amount, cls]) => `
    <div class="flow-row">
      <div class="flow-label">
        <span>${label}</span>
        <b class="${cls}">${money(amount)}</b>
      </div>
      <div class="flow-track">
        <span class="${cls}" style="width:${Math.max((amount / maxFlow) * 100, amount > 0 ? 4 : 0)}%"></span>
      </div>
    </div>
  `).join('');

  const byCat = {};
  expenses.forEach((t) => byCat[t.category] = (byCat[t.category] || 0) + t.amount);
  const topCategories = Object.entries(byCat).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const totalExpense = Math.max(stats.expense, 1);
  els.categoryPills.innerHTML = topCategories.length ? topCategories.map(([category, amount], index) => `
    <div class="category-pill">
      <span class="rank">0${index + 1}</span>
      <div>
        <strong>${categoryLabels[category] || category}</strong>
        <small>${((amount / totalExpense) * 100).toFixed(0)}% ของรายจ่าย</small>
      </div>
      <b>${money(amount)}</b>
    </div>
  `).join('') : `<div class="empty-state">ยังไม่มีรายจ่ายในเดือนนี้</div>`;
}

function renderInsights() {
  const list = monthTransactions().filter((t) => t.type === 'expense');
  if (!list.length) {
    els.insights.innerHTML = `<div class="insight">ยังไม่มีรายจ่ายในเดือนนี้ เริ่มบันทึกเพื่อดูคำแนะนำจากข้อมูลในเครื่อง</div>`;
    return;
  }
  const total = list.reduce((sum, t) => sum + t.amount, 0);
  const byCat = {};
  list.forEach((t) => byCat[t.category] = (byCat[t.category] || 0) + t.amount);
  const top = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];
  const pct = budgetLimit ? (total / budgetLimit) * 100 : 0;
  const notes = [
    `หมวดที่ใช้จ่ายสูงสุดคือ ${categoryLabels[top[0]] || top[0]} รวม ${money(top[1])}`,
    pct >= 100 ? `เดือนนี้ใช้เกินงบแล้ว ควรชะลอรายจ่ายที่ไม่จำเป็น` : `ใช้งบไปแล้ว ${pct.toFixed(1)}% ของงบเดือนนี้`,
  ];
  if ((byCat.Coffee || 0) > 500) notes.push(`ค่าเครื่องดื่มเดือนนี้ ${money(byCat.Coffee)} ลองตั้งเพดานรายสัปดาห์ดูได้`);
  els.insights.innerHTML = notes.map((n) => `<div class="insight">${n}</div>`).join('');
}

function filteredTransactions() {
  const search = els.searchInput.value.trim().toLowerCase();
  const type = els.filterType.value;
  return transactions
    .filter((t) => type === 'all' || t.type === type)
    .filter((t) => {
      const text = `${t.description} ${t.note || ''} ${categoryLabels[t.category] || t.category}`.toLowerCase();
      return !search || text.includes(search);
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

function renderRows() {
  const rows = filteredTransactions();
  els.transactionCount.textContent = `แสดง ${rows.length} จาก ${transactions.length} รายการ`;
  els.rows.innerHTML = rows.length ? rows.map((t) => `
    <tr>
      <td>${t.date}</td>
      <td><span class="badge ${t.type === 'income' ? 'income' : 'expense'}">${t.type === 'income' ? 'รายรับ' : 'รายจ่าย'}</span></td>
      <td>${categoryLabels[t.category] || t.category}</td>
      <td>${escapeHtml(t.description)}${t.note ? `<br><small>${escapeHtml(t.note)}</small>` : ''}</td>
      <td>${paymentLabels[t.paymentMethod] || t.paymentMethod}</td>
      <td class="right ${t.type === 'income' ? 'income' : 'expense'}">${t.type === 'income' ? '+' : '-'}${money(t.amount)}</td>
      <td>
        <div class="row-actions">
          <button type="button" data-edit="${t.id}">แก้ไข</button>
          <button type="button" data-delete="${t.id}">ลบ</button>
        </div>
      </td>
    </tr>
  `).join('') : `<tr><td colspan="7">ยังไม่มีรายการ</td></tr>`;
}

function renderRecentPreview() {
  const rows = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  els.recentPreview.innerHTML = rows.length ? rows.map((t) => `
    <article class="recent-item">
      <div>
        <strong>${escapeHtml(t.description)}</strong>
        <span>${t.date} · ${categoryLabels[t.category] || t.category}</span>
      </div>
      <b class="${t.type === 'income' ? 'income' : 'expense'}">${t.type === 'income' ? '+' : '-'}${money(t.amount)}</b>
    </article>
  `).join('') : `<div class="empty-state">ยังไม่มีรายการล่าสุด</div>`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;',
  }[char]));
}

function renderAll() {
  renderMonthSelect();
  renderSummary();
  renderDashboard();
  renderInsights();
  renderRows();
  renderRecentPreview();
}

function resetForm() {
  els.editingId.value = '';
  els.formTitle.textContent = 'บันทึกรายการ';
  els.cancelEditBtn.classList.add('hidden');
  els.form.reset();
  els.dateInput.value = localDate();
  setType('expense');
  els.paymentSelect.value = 'Cash';
}

function fillForm(id) {
  const item = transactions.find((t) => t.id === id);
  if (!item) return;
  setActiveView('record');
  els.editingId.value = item.id;
  els.formTitle.textContent = 'แก้ไขรายการ';
  els.cancelEditBtn.classList.remove('hidden');
  setType(item.type);
  els.dateInput.value = item.date;
  els.categorySelect.value = item.category;
  els.amountInput.value = item.amount;
  els.paymentSelect.value = item.paymentMethod;
  els.descriptionInput.value = item.description;
  els.noteInput.value = item.note || '';
  els.form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function exportCsv() {
  if (!transactions.length) return showToast('ยังไม่มีข้อมูลให้ส่งออก');
  const header = ['ID', 'วันที่', 'ประเภท', 'หมวดหมู่', 'รายละเอียด', 'ช่องทาง', 'จำนวนเงิน', 'บันทึก'];
  const lines = transactions.map((t) => [
    t.id, t.date, t.type === 'income' ? 'รายรับ' : 'รายจ่าย',
    categoryLabels[t.category] || t.category, t.description, paymentLabels[t.paymentMethod] || t.paymentMethod,
    t.amount, t.note || '',
  ].map(csvCell).join(','));
  const blob = new Blob(['\uFEFF' + [header.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `MoneyFlow_${selectedMonth}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function csvCell(value) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

els.form.addEventListener('submit', (event) => {
  event.preventDefault();
  const payload = {
    id: els.editingId.value || `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    date: els.dateInput.value,
    type: currentType(),
    category: els.categorySelect.value,
    description: els.descriptionInput.value.trim() || categoryLabels[els.categorySelect.value] || els.categorySelect.value,
    amount: Number(els.amountInput.value),
    paymentMethod: els.paymentSelect.value,
    note: els.noteInput.value.trim() || undefined,
  };
  if (!payload.date || !payload.amount || payload.amount <= 0) return showToast('กรุณากรอกวันที่และจำนวนเงินให้ถูกต้อง');
  const existingIndex = transactions.findIndex((t) => t.id === payload.id);
  if (existingIndex >= 0) transactions[existingIndex] = payload;
  else transactions.unshift(payload);
  selectedMonth = monthKey(payload.date);
  localStorage.setItem(MONTH_KEY, selectedMonth);
  saveTransactions();
  resetForm();
  renderAll();
  showToast('บันทึกเรียบร้อย');
});

els.navLinks.forEach((link) => {
  link.addEventListener('click', () => setActiveView(link.dataset.view));
});
window.addEventListener('hashchange', () => setActiveView(location.hash.replace('#', '')));
document.querySelectorAll('input[name="type"]').forEach((input) => input.addEventListener('change', renderCategories));
els.cancelEditBtn.addEventListener('click', resetForm);
els.monthSelect.addEventListener('change', () => {
  selectedMonth = els.monthSelect.value;
  localStorage.setItem(MONTH_KEY, selectedMonth);
  renderAll();
});
els.budgetInput.addEventListener('change', () => {
  budgetLimit = Number(els.budgetInput.value || 0);
  localStorage.setItem(BUDGET_KEY, String(budgetLimit));
  renderAll();
});
els.loadDemoBtn.addEventListener('click', () => {
  transactions = getDemoTransactions();
  selectedMonth = monthKey(localDate());
  saveTransactions();
  localStorage.setItem(MONTH_KEY, selectedMonth);
  renderAll();
  showToast('โหลดข้อมูลตัวอย่างแล้ว');
});
els.clearBtn.addEventListener('click', () => {
  if (!confirm('ต้องการล้างข้อมูลทั้งหมดใช่ไหม?')) return;
  transactions = [];
  saveTransactions();
  resetForm();
  renderAll();
});
els.mobilePreviewBtn.addEventListener('click', () => {
  setMobilePreview(!document.body.classList.contains('mobile-preview'));
});
els.exportBtn.addEventListener('click', exportCsv);
els.searchInput.addEventListener('input', renderRows);
els.filterType.addEventListener('change', renderRows);
els.rows.addEventListener('click', (event) => {
  const editId = event.target.getAttribute('data-edit');
  const deleteId = event.target.getAttribute('data-delete');
  if (editId) fillForm(editId);
  if (deleteId && confirm('ลบรายการนี้ใช่ไหม?')) {
    transactions = transactions.filter((t) => t.id !== deleteId);
    saveTransactions();
    renderAll();
  }
});

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(console.warn));
}

renderPayments();
resetForm();
if (!transactions.length) {
  transactions = getDemoTransactions();
  saveTransactions();
}
renderAll();
setActiveView(location.hash.replace('#', '') || 'overview');
setMobilePreview(localStorage.getItem(MOBILE_PREVIEW_KEY) === 'true');
