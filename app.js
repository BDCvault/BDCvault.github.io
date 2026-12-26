// BDC Vault - Master Web Client (v5.0.0)
const BANK_CONFIG = {
  VERSION: '5.0.0',
  API_BASE_URL: 'https://script.google.com/macros/s/AKfycbwXK0QWYilIWqPIsi-ymAvJYAYoW8zBq55qYI3Fyp3e_wxI9K6OyxsF4IlWwERLRVI/exec',
  CASH_APP_HANDLE: '$BrianDivaCox',
  CASH_APP_URL: 'https://cash.app/$BrianDivaCox',
  VENMO_HANDLE: '@BrianDivaCox',
  VENMO_URL: 'https://venmo.com/u/BrianDivaCox',
  DEFAULT_APR: 27.90
};

// Session & Signed Token Storage Helpers (sessionStorage only)
function getAdminToken() {
  try {
    const direct = sessionStorage.getItem('bdc_admin_token');
    if (direct) return direct;
    const raw = sessionStorage.getItem('bdc_admin_auth');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.token) return String(parsed.token);
    }
  } catch (e) {}
  return '';
}

function getClientToken() {
  try {
    const direct = sessionStorage.getItem('bdc_client_token');
    if (direct) return direct;
    const raw = sessionStorage.getItem('bdc_client_session');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.token) return String(parsed.token);
    }
  } catch (e) {}
  return '';
}

function setAdminSession(userObj, token) {
  try {
    const payload = Object.assign({}, userObj || {}, token ? { token: String(token) } : {});
    sessionStorage.setItem('bdc_admin_auth', JSON.stringify(payload));
    if (token) {
      sessionStorage.setItem('bdc_admin_token', String(token));
    }
  } catch (e) {}
}

function setClientSession(sessionObj, token) {
  try {
    const payload = Object.assign({}, sessionObj || {}, token ? { token: String(token) } : {});
    sessionStorage.setItem('bdc_client_session', JSON.stringify(payload));
    if (token) {
      sessionStorage.setItem('bdc_client_token', String(token));
    }
  } catch (e) {}
}

function clearAdminSession() {
  try {
    sessionStorage.removeItem('bdc_admin_auth');
    sessionStorage.removeItem('bdc_admin_token');
  } catch (e) {}
}

function clearClientSession() {
  try {
    sessionStorage.removeItem('bdc_client_session');
    sessionStorage.removeItem('bdc_client_token');
  } catch (e) {}
}

function clearAllVaultSessions() {
  clearAdminSession();
  clearClientSession();
}

function getActiveToken() {
  try {
    const path = (window.location && window.location.pathname) ? window.location.pathname.toLowerCase() : '';
    const search = (window.location && window.location.search) ? window.location.search : '';
    const isAdminContext =
      path.includes('admin.html') ||
      path.includes('bills.html') ||
      (path.includes('portal.html') && new URLSearchParams(search).has('preview'));

    if (isAdminContext) {
      return getAdminToken() || '';
    }
    if (path.includes('portal.html')) {
      return getClientToken() || getAdminToken() || '';
    }
    return getAdminToken() || getClientToken() || '';
  } catch (e) {
    return getAdminToken() || getClientToken() || '';
  }
}

// POST-Only JSON API Client (Zero credentials or mutations in GET URLs)
async function fetchBankApi(endpoint, params = {}) {
  try {
    const activeToken = getActiveToken();
    const bodyObj = Object.assign(
      { api: endpoint },
      activeToken ? { token: activeToken } : {},
      params || {}
    );

    const res = await fetch(BANK_CONFIG.API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(bodyObj),
      redirect: 'follow'
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn(`Bank API (${endpoint}) offline or blocked:`, err);
    return null;
  }
}

// Security Utility: HTML Escaping
function escapeHtml(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch] || ch));
}

// Utility: Format Currency
function formatMoney(amount) {
  const num = Number(amount) || 0;
  return '$' + Math.abs(num).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Utility: Format Balance (Emerald Credit for Overpaid / Negative Balances)
function formatBalanceDisplay(amount) {
  const num = Number(amount) || 0;
  if (num < -0.004) {
    const txt = '+' + formatMoney(Math.abs(num)) + ' Credit';
    return {
      text: txt,
      isCredit: true,
      isZero: false,
      color: '#10b981',
      html: `<span style="color:#10b981;">${escapeHtml(txt)}</span>`
    };
  }
  if (Math.abs(num) <= 0.004) {
    return {
      text: '$0.00',
      isCredit: false,
      isZero: true,
      color: '#10b981',
      html: `<span style="color:#10b981;">$0.00</span>`
    };
  }
  const txt = formatMoney(num);
  return {
    text: txt,
    isCredit: false,
    isZero: false,
    color: '#f8fafc',
    html: `<span>${escapeHtml(txt)}</span>`
  };
}

// Utility: English Ordinal Suffix (1st, 2nd, 3rd, 11th, 12th, 13th, 21st...)
function formatOrdinal(dayNum) {
  const n = parseInt(dayNum, 10);
  if (isNaN(n)) return String(dayNum || '');
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return n + 'th';
  switch (n % 10) {
    case 1: return n + 'st';
    case 2: return n + 'nd';
    case 3: return n + 'rd';
    default: return n + 'th';
  }
}
