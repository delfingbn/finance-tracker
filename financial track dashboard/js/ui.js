function applyTheme() {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    document.getElementById('themeToggle').textContent = isDark ? '🌙' : '☀️';
    localStorage.setItem('ft_theme', isDark ? 'dark' : 'light');
    updateCharts();
}
document.getElementById('themeToggle').onclick = () => { isDark = !isDark; applyTheme(); };

function setType(t) {
    currentType = t;
    document.getElementById('btnIncome').className = 'type-btn' + (t === 'income' ? ' active-income' : '');
    document.getElementById('btnExpense').className = 'type-btn' + (t === 'expense' ? ' active-expense' : '');
}

function setFilter(f, btn) {
    currentFilter = f;
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderList();
}

function render() {
    renderStats();
    renderList();
    updateCharts();
}

function renderStats() {
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = income - expense;
    const incCount = transactions.filter(t => t.type === 'income').length;
    const expCount = transactions.filter(t => t.type === 'expense').length;

    document.getElementById('statBalance').textContent = fmt(balance);
    document.getElementById('statIncome').textContent = fmt(income);
    document.getElementById('statExpense').textContent = fmt(expense);
    document.getElementById('statTxCount').textContent = transactions.length + ' işlem';
    document.getElementById('statIncomeCount').textContent = incCount + ' kayıt';
    document.getElementById('statExpenseCount').textContent = expCount + ' kayıt';
    const now = new Date();
    document.getElementById('monthLabel').textContent =
        now.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' });
}

function renderList() {
    const list = document.getElementById('txList');
    const filtered = transactions.filter(t => currentFilter === 'all' || t.type === currentFilter);
    if (!filtered.length) {
        list.innerHTML = `<div class="empty-state"><div class="empty-icon">📋</div>Henüz işlem yok</div>`;
        return;
    }
    list.innerHTML = filtered.map(t => `
    <div class="tx-item">
      <div class="tx-left">
        <div class="tx-icon ${t.type}">${CATEGORY_ICONS[t.cat] || '📦'}</div>
        <div>
          <div class="tx-desc">${t.desc}</div>
          <div class="tx-meta">${t.cat} · ${formatDate(t.date)}</div>
        </div>
      </div>
      <div class="tx-right">
        <div class="tx-amount ${t.type}">${t.type === 'income' ? '+' : '−'}${fmt(t.amount)}</div>
        <button class="tx-delete" onclick="deleteTransaction(${t.id})" title="Sil">✕</button>
      </div>
    </div>
  `).join('');
}

function shake(id) {
    const el = document.getElementById(id);
    el.style.borderColor = 'var(--expense)';
    el.style.animation = 'none';
    setTimeout(() => { el.style.borderColor = ''; }, 800);
}

document.getElementById('themeToggle').onclick = () => {
    isDark = !isDark;
    applyTheme();
};