// FundTrace AI — Shared App Logic

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  const key = e.key.toUpperCase();
  if (key === 'D') window.location.href = 'index.html';
  else if (key === 'G') window.location.href = 'graph.html';
  else if (key === 'A') window.location.href = 'alerts.html';
  else if (key === 'R') window.location.href = 'report.html';
});

// Staggered fade-up for cards
function animateCards(selector = '.fade-up', baseDelay = 0) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.style.animationDelay = `${baseDelay + i * 100}ms`;
  });
}

// Number counter animation
function animateCounter(el, target, duration = 1800, prefix = '', suffix = '') {
  const start = performance.now();
  const isFloat = target % 1 !== 0;
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = isFloat ? (eased * target).toFixed(1) : Math.floor(eased * target).toLocaleString('en-IN');
    el.textContent = prefix + current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// Format currency
function formatINR(amount) {
  if (amount >= 10000000) return '₹' + (amount / 10000000).toFixed(2) + ' Cr';
  if (amount >= 100000) return '₹' + (amount / 100000).toFixed(2) + ' L';
  if (amount >= 1000) return '₹' + (amount / 1000).toFixed(1) + 'K';
  return '₹' + amount.toLocaleString('en-IN');
}

// Sidebar collapse
function initSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const toggle = document.querySelector('.sidebar-toggle');
  if (!sidebar || !toggle) return;
  toggle.addEventListener('click', () => sidebar.classList.toggle('collapsed'));
}

// Mini bar chart
function renderMiniChart(containerId, data) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const max = Math.max(...data);
  container.innerHTML = data.map(v => {
    const pct = max > 0 ? (v / max) * 100 : 0;
    return `<div class="mini-bar" style="height:${Math.max(pct, 4)}%"></div>`;
  }).join('');
}

// Set active nav link
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .sidebar-nav-item').forEach(a => {
    const href = a.getAttribute('href');
    if (href && href.includes(page)) a.classList.add('active');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  setActiveNav();
  animateCards('.fade-up');
  if (typeof ALERTS_BY_HOUR !== 'undefined') {
    renderMiniChart('mini-chart-bars', ALERTS_BY_HOUR.slice(6, 22));
  }
});
