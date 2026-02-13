// ============================================
// Categories Configuration
// ============================================
const categorySubcategories = {
    Housing: ['Rent', 'SpeseCondo', 'Internet', 'Furniture', 'Insurances', 'Cleaning', 'TV', 'Electricity', 'Phone'],
    Health: ['Dottori', 'Medicine', 'Sport', 'Palestra'],
    Groceries: ['Migros', 'Coop', 'OtherGrocerie'],
    Transport: ['Treno', 'Benzina', 'AltroMacchina'],
    Out: ['Restaurants', 'Bar', 'Asporto&Domicilio', 'Cinema', 'AltreEsperienze'],
    Travel: ['Travel', 'Concerts'],
    Clothing: ['Robe', 'Accessori', 'Scarpe', 'Makeup', 'Skincare', 'Hair'],
    Leisure: ['Tech', 'Books', 'Leisure', 'Learning', 'Games', 'OtherLeisure'],
    Gifts: ['Gifts'],
    Fees: ['Brokers', 'Banks', 'Consulting', 'OtherFees'],
    OtherExpenses: ['Pepe', 'OtherExpenses']
};

const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const monthNames = {
    jan: 'January', feb: 'February', mar: 'March', apr: 'April',
    may: 'May', jun: 'June', jul: 'July', aug: 'August',
    sep: 'September', oct: 'October', nov: 'November', dec: 'December'
};

// ============================================
// State
// ============================================
let expenses = {};
let monthlySummaries = {};
let currentMonth = 'jan';
let editingExpense = null;
let originalWorkbookData = null;
let currentSummaryMonth = null;

// ============================================
// Initialization
// ============================================
function init() {
    loadFromLocalStorage();
    setupEventListeners();
    updateHeaderStats();
    renderView('dashboard');
}

// ============================================
// Event Listeners
// ============================================
function setupEventListeners() {
    // Tab navigation
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.nav-tab').forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            e.currentTarget.classList.add('active');
            e.currentTarget.setAttribute('aria-selected', 'true');
            renderView(e.currentTarget.dataset.view);
        });
    });

    // Expense form
    document.getElementById('expenseForm').addEventListener('submit', (e) => {
        e.preventDefault();
        saveExpense();
    });

    // Primary category change
    document.getElementById('expensePrimary').addEventListener('change', updateSubcategoryOptions);

    // Modal close handlers
    document.querySelectorAll('[data-close-modal]').forEach(el => {
        el.addEventListener('click', closeExpenseModal);
    });

    document.querySelectorAll('[data-close-summary]').forEach(el => {
        el.addEventListener('click', closeSummaryModal);
    });

    // Summary save
    document.getElementById('saveSummaryBtn').addEventListener('click', saveMonthlySummary);

    // Summary character count
    document.getElementById('monthlySummaryText').addEventListener('input', (e) => {
        document.getElementById('summaryCharCount').textContent = `${e.target.value.length} characters`;
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeExpenseModal();
            closeSummaryModal();
        }
    });
}

// ============================================
// Subcategory Options
// ============================================
function updateSubcategoryOptions() {
    const primary = document.getElementById('expensePrimary').value;
    const secondary = document.getElementById('expenseSecondary');

    secondary.innerHTML = '<option value="">Select...</option>';

    if (primary && categorySubcategories[primary]) {
        categorySubcategories[primary].forEach(sub => {
            const opt = document.createElement('option');
            opt.value = sub;
            opt.textContent = sub;
            secondary.appendChild(opt);
        });
        secondary.disabled = false;
    } else {
        secondary.disabled = true;
    }
}

// ============================================
// Header Stats
// ============================================
function updateHeaderStats() {
    const now = new Date();
    const currentMonthKey = months[now.getMonth()];
    const monthTotal = calculateMonthTotal(currentMonthKey);
    const yearTotal = calculateYearTotal();

    document.getElementById('currentMonthTotal').textContent = `\u20AC ${monthTotal.toFixed(2)}`;
    document.getElementById('yearTotalHeader').textContent = `\u20AC ${yearTotal.toFixed(2)}`;
}

// ============================================
// View Rendering
// ============================================
function renderView(view) {
    const content = document.getElementById('content');
    content.style.opacity = '0';

    requestAnimationFrame(() => {
        if (view === 'dashboard') {
            content.innerHTML = renderDashboard();
            setupDashboardListeners();
        } else {
            currentMonth = view;
            content.innerHTML = renderMonth(view);
        }

        requestAnimationFrame(() => {
            content.style.opacity = '1';
            content.style.transition = 'opacity 0.3s ease';
        });
    });
}

// ============================================
// Dashboard
// ============================================
function renderDashboard() {
    const totalYear = calculateYearTotal();
    const monthlyTotals = calculateMonthlyTotals();
    const categoryTotals = calculateCategoryTotals();
    const subcategoryTotals = calculateSubcategoryTotals();
    const activeMonths = months.filter(m => (monthlyTotals[m] || 0) > 0).length || 1;

    return `
        <div class="dashboard-toolbar">
            <div class="toolbar-group">
                <label for="importExcelFile" class="btn btn--success">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M2.75 14A1.75 1.75 0 011 12.25v-8.5C1 2.784 1.784 2 2.75 2h5.586a.25.25 0 01.177.073l3.414 3.414a.25.25 0 01.073.177v6.586A1.75 1.75 0 0110.25 14h-7.5z"/></svg>
                    Import Excel
                </label>
                <input type="file" id="importExcelFile" accept=".xlsx,.xls">
                <button class="btn btn--primary" onclick="downloadExcel()">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M7.47 10.78a.75.75 0 001.06 0l3.75-3.75a.75.75 0 00-1.06-1.06L8.75 8.44V1.75a.75.75 0 00-1.5 0v6.69L4.78 5.97a.75.75 0 00-1.06 1.06l3.75 3.75zM3.75 13a.75.75 0 000 1.5h8.5a.75.75 0 000-1.5h-8.5z"/></svg>
                    Download Excel
                </button>
            </div>

            <div class="toolbar-group">
                <select class="toolbar-select" id="filterMonth" onchange="updateFilteredTotal()">
                    <option value="">All Months</option>
                    ${months.map(m => `<option value="${m}">${monthNames[m]}</option>`).join('')}
                </select>
                <select class="toolbar-select" id="filterCategory" onchange="updateFilteredTotal()">
                    <option value="">All Categories</option>
                    ${Object.keys(categorySubcategories).map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                </select>
            </div>

            <div class="toolbar-group toolbar-group--end">
                <div class="stat-pill">
                    <span class="stat-pill__label">Filtered</span>
                    <span class="stat-pill__value" id="filteredTotal">\u20AC ${totalYear.toFixed(2)}</span>
                </div>
            </div>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-card__label">Total Year 2026</div>
                <div class="stat-card__value">\u20AC ${totalYear.toFixed(2)}</div>
            </div>
            <div class="stat-card">
                <div class="stat-card__label">Monthly Average</div>
                <div class="stat-card__value stat-card__value--amber">\u20AC ${(totalYear / activeMonths).toFixed(2)}</div>
            </div>
            <div class="stat-card">
                <div class="stat-card__label">Top Month</div>
                <div class="stat-card__value stat-card__value--green">${getMostExpensiveMonth(monthlyTotals)}</div>
            </div>
            <div class="stat-card">
                <div class="stat-card__label">Total Entries</div>
                <div class="stat-card__value">${getTotalExpensesCount()}</div>
            </div>
        </div>

        <div class="dashboard-grid">
            <div class="section-card">
                <div class="section-card__header">
                    <span class="section-card__title">Monthly Breakdown</span>
                </div>
                <div class="section-card__body">
                    ${months.map(month => {
                        const amount = monthlyTotals[month] || 0;
                        const pct = totalYear > 0 ? ((amount / totalYear) * 100).toFixed(1) : '0.0';
                        return `
                            <div class="spending-row">
                                <span class="spending-row__name">${monthNames[month].substring(0, 3)}</span>
                                <div class="spending-row__bar">
                                    <div class="spending-row__fill" style="width: ${pct}%"></div>
                                </div>
                                <span class="spending-row__value">\u20AC ${amount.toFixed(2)}</span>
                                <span class="spending-row__pct">${pct}%</span>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>

            <div class="section-card">
                <div class="section-card__header">
                    <span class="section-card__title">By Category</span>
                </div>
                <div class="section-card__body">
                    ${Object.entries(categoryTotals)
                        .sort((a, b) => b[1] - a[1])
                        .map(([cat, amount]) => {
                            const pct = totalYear > 0 ? ((amount / totalYear) * 100).toFixed(1) : '0.0';
                            return `
                                <div class="spending-row">
                                    <span class="spending-row__name">${cat}</span>
                                    <div class="spending-row__bar">
                                        <div class="spending-row__fill" style="width: ${pct}%"></div>
                                    </div>
                                    <span class="spending-row__value">\u20AC ${amount.toFixed(2)}</span>
                                    <span class="spending-row__pct">${pct}%</span>
                                </div>
                            `;
                        }).join('')}
                </div>
            </div>

            <div class="section-card">
                <div class="section-card__header">
                    <span class="section-card__title">Subcategories</span>
                </div>
                <div class="section-card__body">
                    ${Object.entries(subcategoryTotals)
                        .filter(([sub, amount]) => sub && sub.trim() !== '' && amount > 0)
                        .sort((a, b) => b[1] - a[1])
                        .map(([sub, amount]) => {
                            const pct = totalYear > 0 ? ((amount / totalYear) * 100).toFixed(1) : '0.0';
                            return `
                                <div class="spending-row">
                                    <span class="spending-row__name">${sub}</span>
                                    <div class="spending-row__bar">
                                        <div class="spending-row__fill" style="width: ${pct}%"></div>
                                    </div>
                                    <span class="spending-row__value">\u20AC ${amount.toFixed(2)}</span>
                                    <span class="spending-row__pct">${pct}%</span>
                                </div>
                            `;
                        }).join('')}
                </div>
            </div>
        </div>
    `;
}

function setupDashboardListeners() {
    const importInput = document.getElementById('importExcelFile');
    if (importInput) {
        importInput.addEventListener('change', importExcel);
    }
}

// ============================================
// Month View
// ============================================
function renderMonth(month) {
    const monthExpenses = expenses[month] || [];
    const total = monthExpenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);
    const summary = monthlySummaries[month] || '';

    return `
        <div class="month-view__header">
            <h2 class="month-view__title">${monthNames[month]} <span>2026</span></h2>
            <div class="month-view__total">\u20AC ${total.toFixed(2)}</div>
        </div>

        <div class="month-view__actions">
            <button class="btn btn--primary" onclick="openAddExpenseModal('${month}')">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2a.75.75 0 01.75.75v4.5h4.5a.75.75 0 010 1.5h-4.5v4.5a.75.75 0 01-1.5 0v-4.5h-4.5a.75.75 0 010-1.5h4.5v-4.5A.75.75 0 018 2z"/></svg>
                Add Expense
            </button>
            <button class="btn btn--ghost" onclick="openSummaryModal('${month}')">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0114.25 16H1.75A1.75 1.75 0 010 14.25V1.75zM1.75 1a.75.75 0 00-.75.75v12.5c0 .414.336.75.75.75h12.5a.75.75 0 00.75-.75V1.75a.75.75 0 00-.75-.75H1.75zM3.5 3.5h9v1.5h-9V3.5zM3.5 7h9v1.5h-9V7zM3.5 10.5h5v1.5h-5v-1.5z"/></svg>
                Monthly Summary
            </button>
        </div>

        <div class="month-summary-preview" onclick="openSummaryModal('${month}')">
            <div class="month-summary-preview__label">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M11.93 8.5a4.002 4.002 0 01-7.86 0H.75a.75.75 0 010-1.5h3.32a4.002 4.002 0 017.86 0h3.32a.75.75 0 010 1.5h-3.32zM8 10.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"/></svg>
                Monthly Summary
            </div>
            <div class="month-summary-preview__text ${!summary ? 'month-summary-preview__text--empty' : ''}">
                ${summary ? escapeHtml(summary) : 'Click to write your monthly summary, reflections, and goals...'}
            </div>
        </div>

        ${monthExpenses.length === 0 ? `
            <div class="empty-state">
                <div class="empty-state__icon">&lt;/&gt;</div>
                <div class="empty-state__title">No expenses recorded</div>
                <div class="empty-state__subtitle">Click "Add Expense" to start tracking this month</div>
            </div>
        ` : `
            <div class="expenses-table-wrapper">
                <table class="expenses-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Subcategory</th>
                            <th>Amount</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${monthExpenses.map((exp, index) => `
                            <tr>
                                <td><span class="expense-date">${String(exp.date).padStart(2, '0')}/${getMonthNumber(month)}/2026</span></td>
                                <td><span class="expense-name">${escapeHtml(exp.name)}</span></td>
                                <td><span class="category-chip">${escapeHtml(exp.primary)}</span></td>
                                <td>${escapeHtml(exp.secondary || '-')}</td>
                                <td><span class="expense-amount">\u20AC ${parseFloat(exp.amount).toFixed(2)}</span></td>
                                <td>
                                    <div class="expense-actions">
                                        <button class="btn btn--ghost btn--icon" onclick="editExpense('${month}', ${index})" title="Edit" aria-label="Edit expense">
                                            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M11.013 1.427a1.75 1.75 0 012.474 0l1.086 1.086a1.75 1.75 0 010 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 01-.927-.928l.929-3.25a1.75 1.75 0 01.445-.758l8.61-8.61zm1.414 1.06a.25.25 0 00-.354 0L3.462 11.098a.25.25 0 00-.064.108l-.631 2.208 2.208-.63a.25.25 0 00.108-.064l8.61-8.61a.25.25 0 000-.355l-1.086-1.086z"/></svg>
                                        </button>
                                        <button class="btn btn--danger btn--icon" onclick="deleteExpense('${month}', ${index})" title="Delete" aria-label="Delete expense">
                                            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M6.5 1.75a.25.25 0 01.25-.25h2.5a.25.25 0 01.25.25V3h-3V1.75zm4.5 0V3h2.25a.75.75 0 010 1.5H2.75a.75.75 0 010-1.5H5V1.75C5 .784 5.784 0 6.75 0h2.5C10.216 0 11 .784 11 1.75zM4.496 6.675a.75.75 0 10-1.492.15l.66 6.6A1.75 1.75 0 005.405 15h5.19a1.75 1.75 0 001.741-1.575l.66-6.6a.75.75 0 00-1.492-.15l-.66 6.6a.25.25 0 01-.249.225h-5.19a.25.25 0 01-.249-.225l-.66-6.6z"/></svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `}

        <button class="btn btn--fab" onclick="openAddExpenseModal('${month}')" title="Add expense" aria-label="Add new expense">+</button>
    `;
}

// ============================================
// Modal Functions
// ============================================
function openAddExpenseModal(month) {
    currentMonth = month;
    editingExpense = null;
    document.getElementById('modalTitle').textContent = 'New Expense';
    document.getElementById('expenseForm').reset();
    document.getElementById('expenseSecondary').innerHTML = '<option value="">Select category first...</option>';
    document.getElementById('expenseSecondary').disabled = true;
    document.getElementById('expenseModal').showModal();
}

function editExpense(month, index) {
    currentMonth = month;
    editingExpense = index;
    const exp = expenses[month][index];

    document.getElementById('modalTitle').textContent = 'Edit Expense';
    document.getElementById('expenseName').value = exp.name;
    document.getElementById('expenseDate').value = exp.date;
    document.getElementById('expenseAmount').value = exp.amount;
    document.getElementById('expensePrimary').value = exp.primary;

    updateSubcategoryOptions();
    document.getElementById('expenseSecondary').value = exp.secondary || '';

    document.getElementById('expenseModal').showModal();
}

function closeExpenseModal() {
    document.getElementById('expenseModal').close();
    editingExpense = null;
}

function saveExpense() {
    const name = document.getElementById('expenseName').value.trim();
    const date = parseInt(document.getElementById('expenseDate').value);
    const amount = parseFloat(document.getElementById('expenseAmount').value);
    const primary = document.getElementById('expensePrimary').value;
    const secondary = document.getElementById('expenseSecondary').value;

    if (!name || isNaN(date) || isNaN(amount) || !primary) {
        showToast('Please fill all required fields', 'error');
        return;
    }

    const expense = { name, date, amount, primary, secondary };

    if (!expenses[currentMonth]) {
        expenses[currentMonth] = [];
    }

    if (editingExpense !== null) {
        expenses[currentMonth][editingExpense] = expense;
        showToast('Expense updated', 'success');
    } else {
        expenses[currentMonth].push(expense);
        showToast('Expense added', 'success');
    }

    expenses[currentMonth].sort((a, b) => a.date - b.date);

    saveToLocalStorage();
    updateHeaderStats();
    closeExpenseModal();
    renderView(currentMonth);
}

function deleteExpense(month, index) {
    if (confirm('Delete this expense?')) {
        expenses[month].splice(index, 1);
        saveToLocalStorage();
        updateHeaderStats();
        renderView(month);
        showToast('Expense deleted', 'info');
    }
}

// ============================================
// Monthly Summary Modal
// ============================================
function openSummaryModal(month) {
    currentSummaryMonth = month;
    document.getElementById('summaryModalTitle').textContent = `${monthNames[month]} Summary`;
    const text = monthlySummaries[month] || '';
    document.getElementById('monthlySummaryText').value = text;
    document.getElementById('summaryCharCount').textContent = `${text.length} characters`;
    document.getElementById('summaryModal').showModal();
}

function closeSummaryModal() {
    document.getElementById('summaryModal').close();
    currentSummaryMonth = null;
}

function saveMonthlySummary() {
    if (!currentSummaryMonth) return;

    const text = document.getElementById('monthlySummaryText').value;
    monthlySummaries[currentSummaryMonth] = text;

    localStorage.setItem('monthlySummaries2026', JSON.stringify(monthlySummaries));
    closeSummaryModal();
    renderView(currentSummaryMonth);
    showToast('Summary saved', 'success');
}

// ============================================
// Toast Notifications
// ============================================
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        if (toast.parentNode) toast.remove();
    }, 3200);
}

// ============================================
// Calculation Functions
// ============================================
function calculateYearTotal() {
    let total = 0;
    months.forEach(m => {
        if (expenses[m]) {
            total += expenses[m].reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);
        }
    });
    return total;
}

function calculateMonthlyTotals() {
    const totals = {};
    months.forEach(m => {
        totals[m] = expenses[m]
            ? expenses[m].reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0)
            : 0;
    });
    return totals;
}

function calculateCategoryTotals() {
    const totals = {};
    months.forEach(m => {
        (expenses[m] || []).forEach(exp => {
            totals[exp.primary] = (totals[exp.primary] || 0) + parseFloat(exp.amount || 0);
        });
    });
    return totals;
}

function calculateSubcategoryTotals() {
    const totals = {};
    months.forEach(m => {
        (expenses[m] || []).forEach(exp => {
            const sub = exp.secondary || '';
            if (sub.trim()) {
                totals[sub] = (totals[sub] || 0) + parseFloat(exp.amount || 0);
            }
        });
    });
    return totals;
}

function calculateMonthTotal(month) {
    return (expenses[month] || []).reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);
}

function getMostExpensiveMonth(totals) {
    let maxMonth = 'jan';
    let maxAmount = 0;
    Object.entries(totals).forEach(([m, amount]) => {
        if (amount > maxAmount) { maxAmount = amount; maxMonth = m; }
    });
    return monthNames[maxMonth];
}

function getTotalExpensesCount() {
    let count = 0;
    months.forEach(m => { count += (expenses[m] || []).length; });
    return count;
}

function updateFilteredTotal() {
    const month = document.getElementById('filterMonth')?.value;
    const category = document.getElementById('filterCategory')?.value;
    let total = 0;

    months.forEach(m => {
        if (month && m !== month) return;
        (expenses[m] || []).forEach(exp => {
            if (category && exp.primary !== category) return;
            total += parseFloat(exp.amount || 0);
        });
    });

    const el = document.getElementById('filteredTotal');
    if (el) el.textContent = `\u20AC ${total.toFixed(2)}`;
}

// ============================================
// Utility Functions
// ============================================
function getMonthNumber(month) {
    return (months.indexOf(month) + 1).toString().padStart(2, '0');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// LocalStorage
// ============================================
function saveToLocalStorage() {
    localStorage.setItem('codeExpenses2026', JSON.stringify(expenses));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('codeExpenses2026');
    expenses = saved ? JSON.parse(saved) : {};

    const savedSummaries = localStorage.getItem('monthlySummaries2026');
    monthlySummaries = savedSummaries ? JSON.parse(savedSummaries) : {};

    const savedWorkbook = localStorage.getItem('originalExcelWorkbook');
    if (savedWorkbook) {
        originalWorkbookData = savedWorkbook;
    }
}

// ============================================
// Import Excel
// ============================================
function importExcel(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = new Uint8Array(e.target.result);

            // Save original workbook
            let binary = '';
            const chunkSize = 0x8000;
            for (let i = 0; i < data.length; i += chunkSize) {
                binary += String.fromCharCode.apply(null, data.subarray(i, i + chunkSize));
            }
            const base64 = btoa(binary);

            try {
                originalWorkbookData = base64;
                localStorage.setItem('originalExcelWorkbook', base64);
            } catch (quotaError) {
                console.error('LocalStorage full:', quotaError);
                showToast('Excel too large for local storage', 'error');
                originalWorkbookData = null;
            }

            const workbook = XLSX.read(data, { type: 'array', cellFormula: true, cellStyles: true });

            expenses = {};

            months.forEach((month) => {
                const sheetNameCap = month.charAt(0).toUpperCase() + month.slice(1);
                const monthName = monthNames[month];
                let sheet = workbook.Sheets[sheetNameCap] || workbook.Sheets[month] || workbook.Sheets[monthName];
                if (!sheet) return;

                const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1, raw: false });
                const monthExpenses = [];

                for (let i = 2; i < jsonData.length; i++) {
                    const row = jsonData[i];
                    if (!row || !row[0] || row[0].toString().trim() === '') continue;

                    const name = row[0] ? row[0].toString() : '';
                    const date = row[1] ? parseInt(row[1]) : 1;
                    const amount = row[4] ? parseFloat(row[4]) : (row[2] ? parseFloat(row[2]) : 0);
                    const primary = row[5] ? row[5].toString() : 'OtherExpenses';
                    const secondary = row[6] ? row[6].toString() : '';

                    if (amount > 0 && name) {
                        monthExpenses.push({ name, date, amount, primary, secondary, rowIndex: i });
                    }
                }

                if (monthExpenses.length > 0) {
                    monthExpenses.sort((a, b) => a.date - b.date);
                    expenses[month] = monthExpenses;
                }
            });

            // Import monthly summaries from "Summaries" sheet if present
            const summarySheet = workbook.Sheets['Summaries'] || workbook.Sheets['summaries'];
            if (summarySheet) {
                const summaryData = XLSX.utils.sheet_to_json(summarySheet, { header: 1, raw: false });
                for (let i = 1; i < summaryData.length; i++) {
                    const row = summaryData[i];
                    if (row && row[0] && row[1]) {
                        const monthKey = row[0].toString().toLowerCase().substring(0, 3);
                        if (months.includes(monthKey)) {
                            monthlySummaries[monthKey] = row[1].toString();
                        }
                    }
                }
                localStorage.setItem('monthlySummaries2026', JSON.stringify(monthlySummaries));
            }

            saveToLocalStorage();
            updateHeaderStats();
            renderView('dashboard');
            showToast('Excel imported successfully', 'success');
        } catch (error) {
            console.error(error);
            showToast('Error importing Excel: ' + error.message, 'error');
        }
    };
    reader.readAsArrayBuffer(file);
}

// ============================================
// Download Excel
// ============================================
function downloadExcel() {
    try {
        let wb;
        const savedWorkbook = originalWorkbookData || localStorage.getItem('originalExcelWorkbook');

        if (savedWorkbook) {
            const binaryString = atob(savedWorkbook);
            const bytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
            }
            wb = XLSX.read(bytes, { type: 'array', cellFormula: true, cellStyles: true, bookVBA: true });

            months.forEach((month) => {
                const monthExpenses = expenses[month] || [];
                const monthNameCap = month.charAt(0).toUpperCase() + month.slice(1);
                let sheet = wb.Sheets[monthNameCap];
                if (!sheet) return;

                const range = XLSX.utils.decode_range(sheet['!ref']);
                for (let R = 2; R <= range.e.r; R++) {
                    for (let C = 0; C <= 9; C++) {
                        delete sheet[XLSX.utils.encode_cell({ r: R, c: C })];
                    }
                }

                monthExpenses.forEach((exp, index) => {
                    const rowIndex = 2 + index;
                    sheet[XLSX.utils.encode_cell({ r: rowIndex, c: 0 })] = { t: 's', v: exp.name };
                    sheet[XLSX.utils.encode_cell({ r: rowIndex, c: 1 })] = { t: 'n', v: exp.date };
                    sheet[XLSX.utils.encode_cell({ r: rowIndex, c: 2 })] = { t: 'n', v: exp.amount };
                    sheet[XLSX.utils.encode_cell({ r: rowIndex, c: 3 })] = { t: 's', v: '' };
                    sheet[XLSX.utils.encode_cell({ r: rowIndex, c: 4 })] = { t: 'n', v: exp.amount };
                    sheet[XLSX.utils.encode_cell({ r: rowIndex, c: 5 })] = { t: 's', v: exp.primary };
                    sheet[XLSX.utils.encode_cell({ r: rowIndex, c: 6 })] = { t: 's', v: exp.secondary || '' };
                });

                const newRange = XLSX.utils.decode_range(sheet['!ref']);
                newRange.e.r = Math.max(newRange.e.r, 2 + monthExpenses.length - 1);
                sheet['!ref'] = XLSX.utils.encode_range(newRange);
            });
        } else {
            showToast('No original Excel found, creating new file', 'info');
            wb = XLSX.utils.book_new();

            months.forEach((month) => {
                const monthExpenses = expenses[month] || [];
                const monthNameCap = month.charAt(0).toUpperCase() + month.slice(1);

                const wsData = [
                    ['Expense name', 'Date', 'Amount', 'Curr', 'EU', 'Primary', 'Secondary', 'Sum', 'EURCHF', 'USDCHF'],
                    ['', '', '', '', '', '', '', '', '0.93', '0.8084116']
                ];

                monthExpenses.forEach(exp => {
                    wsData.push([exp.name, exp.date, exp.amount, '', exp.amount, exp.primary, exp.secondary || '', '', '', '']);
                });

                const ws = XLSX.utils.aoa_to_sheet(wsData);
                XLSX.utils.book_append_sheet(wb, ws, monthNameCap);
            });
        }

        // Add/update Summaries sheet
        const summarySheetName = 'Summaries';
        if (wb.Sheets[summarySheetName]) {
            delete wb.Sheets[summarySheetName];
            const idx = wb.SheetNames.indexOf(summarySheetName);
            if (idx > -1) wb.SheetNames.splice(idx, 1);
        }

        const summaryData = [['Month', 'Summary']];
        months.forEach(m => {
            summaryData.push([monthNames[m], monthlySummaries[m] || '']);
        });
        const summaryWs = XLSX.utils.aoa_to_sheet(summaryData);
        XLSX.utils.book_append_sheet(wb, summaryWs, summarySheetName);

        const today = new Date().toISOString().split('T')[0];
        XLSX.writeFile(wb, `2026 - Expences - ${today}.xlsx`);
        showToast('Excel downloaded', 'success');
    } catch (error) {
        console.error(error);
        showToast('Error downloading Excel: ' + error.message, 'error');
    }
}

// ============================================
// Service Worker Registration
// ============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then((reg) => {
                console.log('SW registered:', reg.scope);
            })
            .catch((err) => {
                console.log('SW registration failed:', err);
            });
    });
}

// ============================================
// Init
// ============================================
init();
