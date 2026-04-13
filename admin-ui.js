/* ===========================
   Alpha Bank - Admin JS
   =========================== */

// ---- Theme ----
const savedTheme = localStorage.getItem('alphabank-theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
const tt = document.getElementById('themeToggle');
const th = document.getElementById('themeThumb');
if (tt && th) {
  if (savedTheme === 'dark') { tt.classList.add('dark'); th.textContent = '🌙'; }
  tt.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('alphabank-theme', next);
    tt.classList.toggle('dark', next === 'dark');
    th.textContent = next === 'dark' ? '🌙' : '☀️';
    setTimeout(() => { destroyAdminCharts(); initAdminCharts(); }, 100);
  });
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

// ---- Sidebar ----
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  sidebar.classList.toggle('mobile-open');
  if (overlay) overlay.style.display = sidebar.classList.contains('mobile-open') ? 'block' : 'none';
}
function closeSidebar() {
  const s = document.getElementById('sidebar');
  const o = document.getElementById('sidebarOverlay');
  if (s) s.classList.remove('mobile-open');
  if (o) o.style.display = 'none';
}
window.toggleSidebar = toggleSidebar;
window.closeSidebar = closeSidebar;

// ---- Notifications ----
function showAdminNotifications() {
  showToast('🚨 12 fraud alerts · 3 pending approvals · 1 system warning', 'info');
}
window.showAdminNotifications = showAdminNotifications;

// ---- Section Nav ----
function showAdminSection(name, el) {
  document.querySelectorAll('[id^="admin-section-"]').forEach(s => s.style.display = 'none');
  const sec = document.getElementById(`admin-section-${name}`);
  if (sec) sec.style.display = 'block';
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  if (el) el.classList.add('active');
  const title = document.getElementById('adminTopbarTitle');
  if (title) title.textContent = 'Admin · ' + name.charAt(0).toUpperCase() + name.slice(1);
  closeSidebar();
  if (name === 'analytics') setTimeout(initAnalyticsSection, 150);
  return false;
}
window.showAdminSection = showAdminSection;

// ---- KPI Animated Counters ----
function animateKPI(id, target, format) {
  const el = document.getElementById(id);
  if (!el) return;
  let start = 0;
  const duration = 1800;
  const startTime = performance.now();
  function update(t) {
    const progress = Math.min((t - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(eased * target);
    if (format === 'currency') el.textContent = '$' + (current / 1000).toFixed(0) + 'K';
    else if (format === 'number') el.textContent = current.toLocaleString();
    else el.textContent = current;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

setTimeout(() => {
  animateKPI('kpi-users', 12847, 'number');
  animateKPI('kpi-revenue', 294000, 'currency');
  animateKPI('kpi-tx', 15284, 'number');
  animateKPI('kpi-fraud', 12, '');
}, 400);

// ---- Fraud Alerts ----
const fraudData = [
  { icon: '🚨', name: 'Suspicious Login', desc: 'User #4821 · IP mismatch', amount: '$12,400' },
  { icon: '⚠️', name: 'Large Transfer', desc: 'Alex M. → Unknown account', amount: '$48,000' },
  { icon: '🔍', name: 'Multiple Failed Auth', desc: 'User #2291 · 8 attempts', amount: '-' },
  { icon: '💸', name: 'Velocity Check', desc: 'User #9182 · 45 TX/hour', amount: '$2,840' },
];
const fraudContainer = document.getElementById('fraudAlerts');
if (fraudContainer) {
  fraudData.forEach(f => {
    fraudContainer.innerHTML += `
      <div class="fraud-item">
        <div class="fraud-icon">${f.icon}</div>
        <div class="fraud-info">
          <div class="fraud-name">${f.name}</div>
          <div class="fraud-desc">${f.desc}</div>
        </div>
        <div class="fraud-amount">${f.amount}</div>
      </div>
    `;
  });
}

// ---- Recent Signups ----
const signups = [
  { name: 'Jennifer Blake', country: '🇺🇸', time: '2 min ago', initials: 'JB' },
  { name: 'Kwame Mensah', country: '🇬🇭', time: '8 min ago', initials: 'KM' },
  { name: 'Yuki Tanaka', country: '🇯🇵', time: '15 min ago', initials: 'YT' },
  { name: 'Oliver Smith', country: '🇬🇧', time: '23 min ago', initials: 'OS' },
  { name: 'Priya Kumar', country: '🇮🇳', time: '31 min ago', initials: 'PK' },
];
const signupContainer = document.getElementById('recentSignups');
if (signupContainer) {
  signups.forEach(s => {
    signupContainer.innerHTML += `
      <div class="signup-item">
        <div class="signup-avatar">${s.initials}</div>
        <div class="signup-name">${s.name} ${s.country}</div>
        <div class="signup-time">${s.time}</div>
      </div>
    `;
  });
}

// ---- System Status ----
const services = [
  { name: 'API Gateway', uptime: '99.99%', status: 'operational' },
  { name: 'Core Banking', uptime: '99.97%', status: 'operational' },
  { name: 'Auth Service', uptime: '100.0%', status: 'operational' },
  { name: 'Payments', uptime: '99.8%', status: 'operational' },
];
const sysContainer = document.getElementById('systemStatus');
if (sysContainer) {
  services.forEach(s => {
    sysContainer.innerHTML += `
      <div class="system-status-item">
        <div class="system-status-dot dot-${s.status}"></div>
        <div class="system-name">${s.name}</div>
        <div class="system-uptime">${s.uptime} uptime</div>
      </div>
    `;
  });
}

// ---- Users Table ----
const usersData = [
  { id: 4291, name: 'Alex Morrison', email: 'alex@example.com', type: 'Premium', country: '🇺🇸', balance: '$48,291', joined: 'Jan 2021', status: 'active', initials: 'AM' },
  { id: 8821, name: 'Sarah Johnson', email: 'sarah@example.com', type: 'Personal', country: '🇬🇧', balance: '$12,480', joined: 'Mar 2022', status: 'active', initials: 'SJ' },
  { id: 2291, name: 'Emmanuel Okafor', email: 'eo@example.com', type: 'Business', country: '🇳🇬', balance: '$94,100', joined: 'Jun 2020', status: 'active', initials: 'EO' },
  { id: 4821, name: 'Marie Kuznetsova', email: 'mk@example.com', type: 'Personal', country: '🇩🇪', balance: '$7,200', joined: 'Nov 2023', status: 'suspended', initials: 'MK' },
  { id: 9182, name: 'David Lim', email: 'dlim@example.com', type: 'Premium', country: '🇸🇬', balance: '$31,500', joined: 'Aug 2021', status: 'active', initials: 'DL' },
  { id: 3301, name: 'Aisha Patel', email: 'aisha@example.com', type: 'Business', country: '🇦🇪', balance: '$156,800', joined: 'Apr 2019', status: 'active', initials: 'AP' },
  { id: 7722, name: 'Lucas Costa', email: 'lucas@example.com', type: 'Personal', country: '🇧🇷', balance: '$3,290', joined: 'Sep 2024', status: 'pending', initials: 'LC' },
];

function renderUsersTable(data) {
  const tbody = document.getElementById('usersTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  data.forEach(u => {
    const statusMap = { active: 'status-completed', suspended: 'status-failed', pending: 'status-pending' };
    tbody.innerHTML += `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--accent));display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:0.72rem;flex-shrink:0;">${u.initials}</div>
            <div>
              <div style="font-weight:600;font-size:0.875rem;">${u.name}</div>
              <div style="font-size:0.72rem;color:var(--text-muted);">${u.email}</div>
            </div>
          </div>
        </td>
        <td><span style="font-size:0.78rem;color:var(--text-muted);">${u.type}</span></td>
        <td>${u.country}</td>
        <td><span style="font-weight:700;font-family:'Space Grotesk',sans-serif;font-size:0.875rem;">${u.balance}</span></td>
        <td><span style="font-size:0.8rem;color:var(--text-secondary);">${u.joined}</span></td>
        <td><span class="status-badge ${statusMap[u.status]}">${u.status}</span></td>
        <td>
          <div class="action-btns">
            <button class="action-btn" title="View" onclick="showToast('Viewing user ${u.name}', 'info')"><i class="fas fa-eye"></i></button>
            <button class="action-btn" title="Edit" onclick="showToast('Edit user ${u.name}', 'info')"><i class="fas fa-edit"></i></button>
            <button class="action-btn danger" title="Suspend" onclick="showToast('${u.name} account action taken', 'info')"><i class="fas fa-ban"></i></button>
          </div>
        </td>
      </tr>
    `;
  });
}

renderUsersTable(usersData);

function filterUsers(query) {
  const filtered = usersData.filter(u =>
    u.name.toLowerCase().includes(query.toLowerCase()) ||
    u.email.toLowerCase().includes(query.toLowerCase())
  );
  renderUsersTable(filtered);
}
window.filterUsers = filterUsers;

// ---- Admin Transactions ----
const adminTxData = [
  { id: '#TX92847', user: 'Alex M.', type: 'Transfer', amount: '$8,200', date: 'Nov 15, 14:22', status: 'completed', risk: 'low' },
  { id: '#TX92846', user: 'Sarah J.', type: 'Deposit', amount: '$5,200', date: 'Nov 15, 14:00', status: 'completed', risk: 'low' },
  { id: '#TX92845', user: 'Emmanuel O.', type: 'Withdrawal', amount: '$48,000', date: 'Nov 15, 13:45', status: 'pending', risk: 'high' },
  { id: '#TX92844', user: 'Marie K.', type: 'Payment', amount: '$120', date: 'Nov 15, 13:30', status: 'failed', risk: 'medium' },
  { id: '#TX92843', user: 'David L.', type: 'Transfer', amount: '$2,800', date: 'Nov 15, 12:15', status: 'completed', risk: 'low' },
  { id: '#TX92842', user: 'Aisha P.', type: 'Investment', amount: '$15,000', date: 'Nov 15, 11:00', status: 'completed', risk: 'low' },
  { id: '#TX92841', user: 'Lucas C.', type: 'Deposit', amount: '$500', date: 'Nov 15, 09:30', status: 'completed', risk: 'low' },
];

const adminTxBody = document.getElementById('adminTxTableBody');
if (adminTxBody) {
  adminTxData.forEach(tx => {
    const statusMap = { completed: 'status-completed', pending: 'status-pending', failed: 'status-failed' };
    adminTxBody.innerHTML += `
      <tr>
        <td><span style="font-size:0.78rem;font-weight:600;color:var(--primary);font-family:'Space Grotesk',sans-serif;">${tx.id}</span></td>
        <td><span style="font-size:0.85rem;font-weight:600;">${tx.user}</span></td>
        <td><span style="font-size:0.78rem;color:var(--text-muted);">${tx.type}</span></td>
        <td><span style="font-weight:700;font-family:'Space Grotesk',sans-serif;">${tx.amount}</span></td>
        <td><span style="font-size:0.8rem;color:var(--text-secondary);">${tx.date}</span></td>
        <td><span class="status-badge ${statusMap[tx.status]}">${tx.status}</span></td>
        <td><span class="risk-badge risk-${tx.risk}">${tx.risk}</span></td>
        <td>
          <div class="action-btns">
            <button class="action-btn" onclick="showToast('Viewing TX ${tx.id}', 'info')"><i class="fas fa-eye"></i></button>
            <button class="action-btn" onclick="showToast('TX ${tx.id} approved', 'success')"><i class="fas fa-check"></i></button>
            <button class="action-btn danger" onclick="showToast('TX ${tx.id} flagged', 'info')"><i class="fas fa-flag"></i></button>
          </div>
        </td>
      </tr>
    `;
  });
}

// ---- Charts ----
let adminTxChartInst, adminRevChartInst, growthChartInst, geoChartInst, revTargetChartInst;

function destroyAdminCharts() {
  [adminTxChartInst, adminRevChartInst, growthChartInst, geoChartInst, revTargetChartInst].forEach(c => { if (c) c.destroy(); });
}

function getColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    grid: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
    text: isDark ? '#64748B' : '#94A3B8',
    tooltipBg: isDark ? '#1E293B' : '#FFFFFF',
    tooltipText: isDark ? '#F1F5F9' : '#0F172A',
    tooltipBorder: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
  };
}

function initAdminCharts() {
  const c = getColors();
  const baseOpts = (title) => ({
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: c.tooltipBg, titleColor: c.tooltipText, bodyColor: c.tooltipText, borderColor: c.tooltipBorder, borderWidth: 1, cornerRadius: 8, padding: 10 }
    }
  });

  // Transaction Volume Chart
  const txEl = document.getElementById('adminTxChart');
  if (txEl) {
    adminTxChartInst = new Chart(txEl, {
      type: 'line',
      data: {
        labels: ['00:00','04:00','08:00','12:00','16:00','20:00','24:00'],
        datasets: [
          {
            label: 'Transactions',
            data: [420, 180, 890, 2140, 1980, 1560, 820],
            borderColor: '#2563EB',
            backgroundColor: 'rgba(37,99,235,0.1)',
            fill: true,
            tension: 0.4,
            borderWidth: 2,
            pointRadius: 4,
            pointBackgroundColor: '#2563EB',
          },
          {
            label: 'Volume ($K)',
            data: [180, 60, 340, 960, 840, 620, 280],
            borderColor: '#7C3AED',
            backgroundColor: 'rgba(124,58,237,0.05)',
            fill: false,
            tension: 0.4,
            borderWidth: 2,
            pointRadius: 3,
            borderDash: [5, 5],
          }
        ]
      },
      options: {
        ...baseOpts(),
        plugins: { ...baseOpts().plugins, legend: { display: true, position: 'top', labels: { color: c.text, boxWidth: 12, font: { size: 11 } } } },
        scales: {
          x: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 10 } }, border: { display: false } },
          y: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 10 } }, border: { display: false } }
        }
      }
    });
  }

  // Revenue Donut
  const revEl = document.getElementById('adminRevenueChart');
  if (revEl) {
    adminRevChartInst = new Chart(revEl, {
      type: 'doughnut',
      data: {
        labels: ['TX Fees', 'Interest', 'Premium', 'Other'],
        datasets: [{ data: [42, 30, 18, 10], backgroundColor: ['#2563EB','#7C3AED','#06B6D4','#F59E0B'], borderWidth: 0, hoverOffset: 8 }]
      },
      options: { ...baseOpts(), cutout: '70%' }
    });
  }
}

function initAnalyticsSection() {
  const c = getColors();
  const baseOpts = () => ({
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { backgroundColor: c.tooltipBg, titleColor: c.tooltipText, bodyColor: c.tooltipText, borderColor: c.tooltipBorder, borderWidth: 1 } }
  });

  const gEl = document.getElementById('growthChart');
  if (gEl && !growthChartInst) {
    growthChartInst = new Chart(gEl, {
      type: 'bar',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'],
        datasets: [
          { label: 'New Users', data: [820,940,1100,980,1250,1380,1200,1450,1600,1550,1700], backgroundColor: 'rgba(37,99,235,0.7)', borderRadius: 6, barPercentage: 0.6 },
          { label: 'Churned', data: [120,90,140,110,95,120,100,80,95,88,92], backgroundColor: 'rgba(255,68,68,0.5)', borderRadius: 6, barPercentage: 0.6 }
        ]
      },
      options: {
        ...baseOpts(),
        plugins: { ...baseOpts().plugins, legend: { display: true, position: 'top', labels: { color: c.text, boxWidth: 12, font: { size: 10 } } } },
        scales: { x: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 10 } }, border: { display: false }, stacked: false }, y: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 10 } }, border: { display: false } } }
      }
    });
  }

  const geEl = document.getElementById('geoChart');
  if (geEl && !geoChartInst) {
    geoChartInst = new Chart(geEl, {
      type: 'doughnut',
      data: {
        labels: ['USA', 'Europe', 'Africa', 'Asia', 'Other'],
        datasets: [{ data: [35, 25, 20, 15, 5], backgroundColor: ['#2563EB','#7C3AED','#F59E0B','#06B6D4','#10B981'], borderWidth: 0, hoverOffset: 8 }]
      },
      options: {
        ...baseOpts(),
        cutout: '65%',
        plugins: { ...baseOpts().plugins, legend: { display: true, position: 'right', labels: { color: c.text, boxWidth: 12, font: { size: 10 }, padding: 12 } } }
      }
    });
  }

  const rtEl = document.getElementById('revenueTargetChart');
  if (rtEl && !revTargetChartInst) {
    revTargetChartInst = new Chart(rtEl, {
      type: 'bar',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'],
        datasets: [
          { label: 'Revenue', data: [218,242,265,280,295,310,298,312,325,318,294], backgroundColor: 'rgba(37,99,235,0.7)', borderRadius: 6 },
          { label: 'Target', data: [250,250,270,270,290,290,310,310,330,330,350], backgroundColor: 'rgba(124,58,237,0.3)', borderRadius: 6 }
        ]
      },
      options: {
        ...baseOpts(),
        plugins: { ...baseOpts().plugins, legend: { display: true, position: 'top', labels: { color: c.text, boxWidth: 12, font: { size: 10 } } } },
        scales: { x: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 10 } }, border: { display: false } }, y: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 10 }, callback: v => '$' + v + 'K' }, border: { display: false } } }
      }
    });
  }
}

// Init charts
setTimeout(initAdminCharts, 200);

// ---- Search ----
function adminSearch(query) {
  if (query.length > 2) {
    showToast(`Searching for "${query}"...`, 'info');
  }
}
window.adminSearch = adminSearch;

// Page load
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.4s ease';
window.addEventListener('load', () => { document.body.style.opacity = '1'; });
