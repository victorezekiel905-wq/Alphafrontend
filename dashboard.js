/* ===========================
   Alpha Bank - Dashboard JS
   =========================== */

// ---- Theme ----
const savedTheme = localStorage.getItem('alphabank-theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
const tt = document.getElementById('themeToggle');
const th = document.getElementById('themeThumb');
if (tt && th) {
  if (savedTheme === 'dark') { tt.classList.add('dark'); th.textContent = '🌙'; }
  tt.addEventListener('click', toggleTheme);
}
const stt = document.getElementById('settingsThemeToggle');
const sth = document.getElementById('settingsThemeThumb');
if (stt && sth) {
  if (savedTheme === 'dark') { stt.classList.add('dark'); sth.textContent = '🌙'; }
  stt.addEventListener('click', toggleTheme);
}

function toggleTheme() {
  const c = document.documentElement.getAttribute('data-theme');
  const next = c === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('alphabank-theme', next);
  [tt, stt].forEach(el => el && el.classList.toggle('dark', next === 'dark'));
  [th, sth].forEach(el => {
    if (el) el.textContent = next === 'dark' ? '🌙' : '☀️';
  });
  // Update charts
  setTimeout(() => { destroyCharts(); initCharts(); }, 100);
}

// ---- Toast ----
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ️'}</span><span class="toast-msg">${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('removing'); setTimeout(() => toast.remove(), 300); }, 3500);
}
window.showToast = showToast;

// ---- Section Navigation ----
let activeSection = 'overview';
function showSection(name, el) {
  document.querySelectorAll('[id^="section-"]').forEach(s => s.style.display = 'none');
  const sec = document.getElementById(`section-${name}`);
  if (sec) sec.style.display = 'block';
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  if (el) el.classList.add('active');
  const title = document.getElementById('topbarTitle');
  if (title) title.textContent = name.charAt(0).toUpperCase() + name.slice(1);
  activeSection = name;
  closeSidebar();
  if (name === 'analytics') setTimeout(initAnalyticsCharts, 100);
  return false;
}
window.showSection = showSection;

// ---- Sidebar Mobile ----
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  sidebar.classList.toggle('mobile-open');
  if (overlay) overlay.style.display = sidebar.classList.contains('mobile-open') ? 'block' : 'none';
}
function closeSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar) sidebar.classList.remove('mobile-open');
  if (overlay) overlay.style.display = 'none';
}
window.toggleSidebar = toggleSidebar;
window.closeSidebar = closeSidebar;

// ---- Notifications ----
function showNotifications() {
  showToast('You have 3 new notifications: payment received, security alert, monthly statement.', 'info');
}
window.showNotifications = showNotifications;

// ---- Transactions Data ----
const transactions = [
  { id: 1, name: 'Amazon', category: 'Shopping', icon: '🛒', iconBg: 'rgba(37,99,235,0.1)', date: 'Nov 15, 2024', time: '2:34 PM', amount: -89.99, type: 'debit', status: 'completed' },
  { id: 2, name: 'Salary Deposit', category: 'Income', icon: '💼', iconBg: 'rgba(0,200,83,0.1)', date: 'Nov 14, 2024', time: '9:00 AM', amount: 5200.00, type: 'credit', status: 'completed' },
  { id: 3, name: 'Starbucks Coffee', category: 'Food', icon: '☕', iconBg: 'rgba(245,158,11,0.1)', date: 'Nov 13, 2024', time: '8:15 AM', amount: -6.50, type: 'debit', status: 'completed' },
  { id: 4, name: 'Netflix', category: 'Entertainment', icon: '🎬', iconBg: 'rgba(229,9,20,0.1)', date: 'Nov 12, 2024', time: '12:00 AM', amount: -15.99, type: 'debit', status: 'completed' },
  { id: 5, name: 'Transfer from Sarah', category: 'Transfer', icon: '💸', iconBg: 'rgba(124,58,237,0.1)', date: 'Nov 11, 2024', time: '3:22 PM', amount: 250.00, type: 'credit', status: 'completed' },
  { id: 6, name: 'Uber Ride', category: 'Transport', icon: '🚗', iconBg: 'rgba(6,182,212,0.1)', date: 'Nov 10, 2024', time: '7:45 PM', amount: -22.40, type: 'debit', status: 'completed' },
  { id: 7, name: 'Freelance Payment', category: 'Income', icon: '💻', iconBg: 'rgba(0,200,83,0.1)', date: 'Nov 9, 2024', time: '4:10 PM', amount: 800.00, type: 'credit', status: 'pending' },
  { id: 8, name: 'Electricity Bill', category: 'Utilities', icon: '⚡', iconBg: 'rgba(245,158,11,0.1)', date: 'Nov 8, 2024', time: '10:00 AM', amount: -110.00, type: 'debit', status: 'completed' },
  { id: 9, name: 'Gym Membership', category: 'Health', icon: '🏋️', iconBg: 'rgba(6,182,212,0.1)', date: 'Nov 7, 2024', time: '6:00 AM', amount: -45.00, type: 'debit', status: 'failed' },
  { id: 10, name: 'Interest Earned', category: 'Savings', icon: '🏦', iconBg: 'rgba(37,99,235,0.1)', date: 'Nov 6, 2024', time: '12:00 AM', amount: 48.50, type: 'credit', status: 'completed' },
];

function renderTransactions(data, tableId) {
  const tbody = document.getElementById(tableId);
  if (!tbody) return;
  tbody.innerHTML = '';
  data.forEach(tx => {
    const isPos = tx.amount > 0;
    const statusMap = { completed: 'status-completed', pending: 'status-pending', failed: 'status-failed' };
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="tx-type-icon" style="background:${tx.iconBg};">${tx.icon}</div>
          <div>
            <div style="font-weight:600;font-size:0.875rem;">${tx.name}</div>
          </div>
        </div>
      </td>
      <td><span style="font-size:0.78rem;color:var(--text-muted);">${tx.category}</span></td>
      <td><span style="font-size:0.8rem;color:var(--text-secondary);">${tx.date}<br><span style="font-size:0.72rem;color:var(--text-muted);">${tx.time}</span></span></td>
      <td><span style="font-weight:700;color:${isPos ? '#00C853' : '#FF4444'};">${isPos ? '+' : ''}$${Math.abs(tx.amount).toFixed(2)}</span></td>
      <td><span class="status-badge ${statusMap[tx.status]}">${tx.status}</span></td>
      ${tableId === 'allTxTableBody' ? `<td><button onclick="showToast('Transaction details: ${tx.name} · $${Math.abs(tx.amount).toFixed(2)}', 'info')" style="padding:4px 10px;border-radius:6px;border:1px solid var(--border-color);background:var(--bg-glass);cursor:pointer;font-size:0.72rem;font-family:inherit;color:var(--text-primary);transition:all 0.2s ease;">Details</button></td>` : ''}
    `;
    tbody.appendChild(row);
  });
}

renderTransactions(transactions.slice(0, 5), 'txTableBody');
renderTransactions(transactions, 'allTxTableBody');

function filterTransactions(query) {
  const filtered = transactions.filter(tx =>
    tx.name.toLowerCase().includes(query.toLowerCase()) ||
    tx.category.toLowerCase().includes(query.toLowerCase())
  );
  renderTransactions(filtered, 'allTxTableBody');
}
function filterByType(type) {
  const filtered = !type ? transactions : transactions.filter(tx => tx.type === type);
  renderTransactions(filtered, 'allTxTableBody');
}
window.filterTransactions = filterTransactions;
window.filterByType = filterByType;

// ---- Charts ----
let spendingChartInst, categoryChartInst, cashflowChartInst, savingsChartInst;

function getChartColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    gridColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
    textColor: isDark ? '#64748B' : '#94A3B8',
    tooltipBg: isDark ? '#1E293B' : '#FFFFFF',
    tooltipBorder: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
    tooltipText: isDark ? '#F1F5F9' : '#0F172A',
  };
}

function destroyCharts() {
  [spendingChartInst, categoryChartInst, cashflowChartInst, savingsChartInst].forEach(c => { if (c) c.destroy(); });
}

function initCharts() {
  const colors = getChartColors();
  const chartDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: colors.tooltipBg,
        borderColor: colors.tooltipBorder,
        borderWidth: 1,
        titleColor: colors.tooltipText,
        bodyColor: colors.tooltipText,
        padding: 12,
        cornerRadius: 10,
        displayColors: true,
      }
    }
  };

  // Spending chart
  const sc = document.getElementById('spendingChart');
  if (sc) {
    spendingChartInst = new Chart(sc, {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            label: 'Income',
            data: [0, 5200, 0, 0, 0, 250, 800],
            backgroundColor: 'rgba(0,200,83,0.7)',
            borderRadius: 6,
            barPercentage: 0.4,
          },
          {
            label: 'Expenses',
            data: [89.99, 0, 6.50, 15.99, 22.40, 0, 110],
            backgroundColor: 'rgba(37,99,235,0.7)',
            borderRadius: 6,
            barPercentage: 0.4,
          }
        ]
      },
      options: {
        ...chartDefaults,
        plugins: { ...chartDefaults.plugins, legend: { display: true, position: 'top', labels: { color: colors.textColor, boxWidth: 12, padding: 16, font: { size: 11 } } } },
        scales: {
          x: { grid: { color: colors.gridColor }, ticks: { color: colors.textColor, font: { size: 11 } }, border: { display: false } },
          y: { grid: { color: colors.gridColor }, ticks: { color: colors.textColor, font: { size: 11 }, callback: v => '$' + v.toLocaleString() }, border: { display: false } }
        }
      }
    });
  }

  // Category donut
  const cc = document.getElementById('categoryChart');
  if (cc) {
    categoryChartInst = new Chart(cc, {
      type: 'doughnut',
      data: {
        labels: ['Housing', 'Food', 'Transport', 'Shopping', 'Other'],
        datasets: [{
          data: [34, 21, 16, 19, 10],
          backgroundColor: ['#2563EB', '#7C3AED', '#06B6D4', '#F59E0B', '#10B981'],
          borderWidth: 0,
          hoverOffset: 8,
        }]
      },
      options: {
        ...chartDefaults,
        cutout: '70%',
      }
    });
  }
}

function switchChartPeriod(period, btn) {
  document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const dataMap = {
    '1W': { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], income: [0,5200,0,0,0,250,800], expense: [89.99,0,6.50,15.99,22.40,0,110] },
    '1M': { labels: ['W1','W2','W3','W4'], income: [2000,5200,800,1200], expense: [450,890,320,180] },
    '3M': { labels: ['Sep','Oct','Nov'], income: [5800,6100,6200], expense: [1750,1920,1840] },
    '1Y': { labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], income: [5400,5200,5600,5800,6000,5900,6100,6000,5800,6100,6200,5700], expense: [1800,1650,1900,2100,1850,2200,1950,1800,1700,1890,1840,2000] }
  };
  const d = dataMap[period];
  if (spendingChartInst && d) {
    spendingChartInst.data.labels = d.labels;
    spendingChartInst.data.datasets[0].data = d.income;
    spendingChartInst.data.datasets[1].data = d.expense;
    spendingChartInst.update();
  }
}
window.switchChartPeriod = switchChartPeriod;

function initAnalyticsCharts() {
  const colors = getChartColors();
  const cf = document.getElementById('cashflowChart');
  if (cf && !cashflowChartInst) {
    cashflowChartInst = new Chart(cf, {
      type: 'line',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'],
        datasets: [
          { label: 'Net Cash Flow', data: [3600,3550,3700,3700,4150,3700,4150,4200,4100,4210,4360], borderColor: '#2563EB', backgroundColor: 'rgba(37,99,235,0.1)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 4, pointBackgroundColor: '#2563EB' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { backgroundColor: colors.tooltipBg, titleColor: colors.tooltipText, bodyColor: colors.tooltipText, borderColor: colors.tooltipBorder, borderWidth: 1 } },
        scales: {
          x: { grid: { color: colors.gridColor }, ticks: { color: colors.textColor, font: { size: 10 } }, border: { display: false } },
          y: { grid: { color: colors.gridColor }, ticks: { color: colors.textColor, font: { size: 10 }, callback: v => '$' + v.toLocaleString() }, border: { display: false } }
        }
      }
    });
  }
  const sv = document.getElementById('savingsChart');
  if (sv && !savingsChartInst) {
    savingsChartInst = new Chart(sv, {
      type: 'line',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'],
        datasets: [
          { label: 'Total Savings', data: [6000,6800,7200,8100,8900,9400,10200,11000,11600,12100,12500], borderColor: '#10B981', backgroundColor: 'rgba(16,185,129,0.1)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 4, pointBackgroundColor: '#10B981' }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { backgroundColor: colors.tooltipBg, titleColor: colors.tooltipText, bodyColor: colors.tooltipText, borderColor: colors.tooltipBorder, borderWidth: 1 } },
        scales: {
          x: { grid: { color: colors.gridColor }, ticks: { color: colors.textColor, font: { size: 10 } }, border: { display: false } },
          y: { grid: { color: colors.gridColor }, ticks: { color: colors.textColor, font: { size: 10 }, callback: v => '$' + v.toLocaleString() }, border: { display: false } }
        }
      }
    });
  }
}

// Initialize charts after DOM
setTimeout(initCharts, 200);

// ---- Send Money Modal ----
function openSendModal() {
  document.getElementById('sendModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeSendModal() {
  document.getElementById('sendModal').classList.remove('open');
  document.body.style.overflow = '';
}
window.openSendModal = openSendModal;
window.closeSendModal = closeSendModal;

// Close on overlay click
document.getElementById('sendModal').addEventListener('click', function(e) {
  if (e.target === this) closeSendModal();
});

function setAmount(val) {
  document.getElementById('sendAmount').value = val.toFixed(2);
}
window.setAmount = setAmount;

function selectRecipient(name, initials) {
  document.getElementById('recipientField').value = name;
  showToast(`${name} selected as recipient`, 'info');
}
window.selectRecipient = selectRecipient;

function processSend() {
  const recipient = document.getElementById('recipientField').value;
  const amount = parseFloat(document.getElementById('sendAmount').value) || 0;
  const note = document.getElementById('sendNote').value;

  if (!recipient) { showToast('Please enter a recipient', 'error'); return; }
  if (amount <= 0) { showToast('Please enter a valid amount', 'error'); return; }
  if (amount > 28450) { showToast('Insufficient funds', 'error'); return; }

  const btn = document.getElementById('sendBtn');
  btn.innerHTML = '<span class="spinner"></span> Processing...';
  btn.classList.add('loading');
  btn.style.pointerEvents = 'none';

  setTimeout(() => {
    closeSendModal();
    btn.innerHTML = '<i class="fas fa-paper-plane" style="margin-right:6px;"></i> Send Money';
    btn.classList.remove('loading');
    btn.style.pointerEvents = '';
    showToast(`✅ $${amount.toFixed(2)} sent to ${recipient} successfully!`, 'success');
    document.getElementById('sendAmount').value = '0.00';
    document.getElementById('recipientField').value = '';
    document.getElementById('sendNote').value = '';
  }, 2000);
}
window.processSend = processSend;

// ---- Real-time balance simulation ----
function simulateBalanceUpdate() {
  const changes = ['+$24.50 interest', '-$6.50 coffee', '+$100 cashback'];
  const change = changes[Math.floor(Math.random() * changes.length)];
  // Subtle notification
}
setInterval(simulateBalanceUpdate, 30000);

// ---- Page transition ----
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.4s ease';
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});
