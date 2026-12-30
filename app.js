const SYSTEMS = [
  {
    id: 'rsb',
    hotkey: '1',
    name: 'CSC RSB 現場物料庫存管理',
    shortName: 'RSB 物料系統',
    category: 'work',
    categoryLabel: '工作 · 現場管理',
    accent: 'rsb',
    dotColor: '#1e3a5f',
    url: 'https://neilyokuo.github.io/csc-rsb-inventory/',
    displayUrl: 'neilyokuo.github.io/csc-rsb-inventory',
    description:
      '現場手機掃碼物料庫存管理系統，支援 QR Code 與 Code39 雙碼掃描、即時入出庫盤點，以及歷史請購單 PDF 快速查閱。',
    features: ['QR / Code39 雙碼掃描', '即時入出庫盤點', '歷史請購單查閱'],
    embedHint: '若需使用相機掃碼，建議點擊右側「開新分頁」以獲得完整權限',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
  },
  {
    id: 'cycling',
    hotkey: '2',
    name: 'VeloMind 個人 AI 單車教練',
    shortName: 'AI 單車訓練',
    category: 'sport',
    categoryLabel: '運動 · 訓練分析',
    accent: 'cycling',
    dotColor: '#b84a14',
    url: 'https://neilyokuo.github.io/ai-cycling-coach/',
    displayUrl: 'neilyokuo.github.io/ai-cycling-coach',
    description:
      '整合 Intervals.icu 體能數據與 AI 教練分析，提供 CTL / ATL / TSB 恢復監控、FTP 與爬坡課表規劃，並可一鍵同步至 Garmin 車錶。',
    features: ['體能與恢復儀表板', 'AI 爬坡 / FTP 教練', '一鍵同步 Garmin'],
    embedHint: '個人 API Key 僅存於本機瀏覽器，建議開新分頁以保持設定同步',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>`,
  },
  {
    id: 'insurance',
    hotkey: '3',
    name: '家庭保險總覽儀表板',
    shortName: '家庭保險總覽',
    category: 'family',
    categoryLabel: '家庭 · 保障規劃',
    accent: 'insurance',
    dotColor: '#1b6550',
    url: 'https://neilyokuo.github.io/family-insurance/',
    displayUrl: 'neilyokuo.github.io/family-insurance',
    description:
      '去識別化互動式家庭保障總覽，完整整理家人保單明細對比、情境理賠試算模擬器，以及車險保障明細與到期日倒數提醒。',
    features: ['保單總覽對比', '情境理賠試算', '車險到期倒數'],
    embedHint: '所有保障資料皆已去識別化，可直接於此視窗或新分頁瀏覽',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>`,
  },
  {
    id: 'health',
    hotkey: '4',
    name: '歷年健檢數據與趨勢總覽',
    shortName: '歷年健檢總覽',
    category: 'health',
    categoryLabel: '健康 · 健檢追蹤',
    accent: 'health',
    dotColor: '#b91c4c',
    url: 'https://neilyokuo.github.io/health-checkup/',
    displayUrl: 'neilyokuo.github.io/health-checkup',
    description:
      '去識別化民國 106–114 年個人健檢趨勢儀表板，整合體位、血壓、血脂、血糖、腎功能與純音聽力圖視覺化分析及追蹤清單。',
    features: ['歷年紅字與趨勢圖', '純音聽力圖對比', '個人追蹤行動清單'],
    embedHint: '所有健檢數據皆已去識別化，可直接於此視窗或新分頁瀏覽',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>`,
  },
  {
    id: 'weight-journey',
    hotkey: '5',
    name: '443 天減重與健康日誌',
    shortName: '太太減重日誌',
    category: 'health',
    categoryLabel: '健康 · 體重日誌',
    accent: 'wellness',
    dotColor: '#0d9488',
    url: 'https://neilyokuo.github.io/weight-journey/',
    displayUrl: 'neilyokuo.github.io/weight-journey',
    description:
      '去識別化 443 天每日體重與劑量階段趨勢儀表板，整合 7 日均線、六大用藥階段成效、停滯期解析與飲水／運動／排便關聯分析。',
    features: ['443天體重曲線', '劑量階段成效', '習慣關聯分析'],
    embedHint: '所有體重日誌皆已去識別化，可直接於此視窗或新分頁瀏覽',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
  },
  {
    id: 'emergency-kit',
    hotkey: '6',
    name: '家安防災｜家庭避難物資管家',
    shortName: '家庭防災物資',
    category: 'family',
    categoryLabel: '家庭 · 避難防災',
    accent: 'emergency',
    dotColor: '#d95d39',
    url: 'https://neilyokuo.github.io/family-emergency-kit/',
    displayUrl: 'neilyokuo.github.io/family-emergency-kit',
    description:
      '專為 2 大 1 小二女童台灣家庭設計的避難包與居家備災清單，支援動態人數份量試算、女童負重檢核、效期雷達滾動替換與可列印防災聯絡卡。',
    features: ['四層分袋與負重監控', '效期雷達滾動替換', '可列印防災聯絡卡'],
    embedHint: '盤點進度自動儲存於本機瀏覽器，並支援 JSON 匯出與家人同步',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`,
  },
];

const STORAGE_KEYS = {
  theme: 'portal_theme_v1',
  visits: 'portal_last_visits_v1',
};

const state = {
  mode: 'overview', // 'overview' | 'workspace'
  activeCategory: 'all',
  query: '',
  activeWorkspaceId: 'rsb',
};

// Elements
const overviewView = document.getElementById('overview-view');
const workspaceView = document.getElementById('workspace-view');
const systemsGrid = document.getElementById('systems-grid');
const emptyState = document.getElementById('empty-state');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-pill');
const modeButtons = document.querySelectorAll('.mode-btn');
const themeToggle = document.getElementById('theme-toggle');
const themeIconSun = document.getElementById('icon-sun');
const themeIconMoon = document.getElementById('icon-moon');
const greetingEl = document.getElementById('hero-greeting');
const clockTimeEl = document.getElementById('clock-time');
const clockDateEl = document.getElementById('clock-date');
const workspaceTabs = document.getElementById('workspace-tabs');
const workspaceFrame = document.getElementById('workspace-frame');
const workspaceNote = document.getElementById('workspace-note');
const workspaceExternalBtn = document.getElementById('workspace-external-btn');
const workspaceReloadBtn = document.getElementById('workspace-reload-btn');
const toastEl = document.getElementById('toast');

let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 2200);
}

// Theme
function getInitialTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEYS.theme, theme);
  const isDark = theme === 'dark';
  themeIconSun.style.display = isDark ? 'block' : 'none';
  themeIconMoon.style.display = isDark ? 'none' : 'block';
  themeToggle.setAttribute('aria-label', isDark ? '切換為淺色模式' : '切換為深色模式');
}

// Last Visits
function getVisits() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.visits) || '{}');
  } catch {
    return {};
  }
}

function recordVisit(id) {
  const visits = getVisits();
  visits[id] = Date.now();
  try {
    localStorage.setItem(STORAGE_KEYS.visits, JSON.stringify(visits));
  } catch {
    // Ignore storage quota errors
  }
  renderCards();
}

function formatLastVisit(timestamp) {
  if (!timestamp) return '尚未開啟';
  const diffMin = Math.floor((Date.now() - timestamp) / 60000);
  if (diffMin < 1) return '剛剛開啟';
  if (diffMin < 60) return `${diffMin} 分鐘前`;
  const date = new Date(timestamp);
  const now = new Date();
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  if (date.toDateString() === now.toDateString()) {
    return `今天 ${hh}:${mm}`;
  }
  return `${date.getMonth() + 1}/${date.getDate()} ${hh}:${mm}`;
}

// Clock & Greeting
function updateClock() {
  const now = new Date();
  const hour = now.getHours();
  let greeting = '晚安';
  if (hour >= 5 && hour < 12) greeting = '早安';
  else if (hour >= 12 && hour < 18) greeting = '午安';

  greetingEl.textContent = `${greeting}，歡迎回到整合工作入口`;
  clockTimeEl.textContent = now.toLocaleTimeString('zh-TW', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  clockDateEl.textContent = now.toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  });
}

// Render Cards
function getFilteredSystems() {
  const q = state.query.trim().toLowerCase();
  return SYSTEMS.filter((sys) => {
    const matchCategory = state.activeCategory === 'all' || sys.category === state.activeCategory;
    if (!matchCategory) return false;
    if (!q) return true;
    const haystack = [
      sys.name,
      sys.shortName,
      sys.categoryLabel,
      sys.description,
      sys.displayUrl,
      ...sys.features,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

function renderCards() {
  const visits = getVisits();
  const filtered = getFilteredSystems();

  if (filtered.length === 0) {
    systemsGrid.innerHTML = '';
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  systemsGrid.innerHTML = filtered
    .map(
      (sys) => `
      <article class="system-card" data-accent="${sys.accent}" data-id="${sys.id}">
        <div class="card-top">
          <div class="card-icon">${sys.icon}</div>
          <div class="card-meta-right">
            <span class="card-category">${sys.categoryLabel}</span>
            <span class="card-hotkey" title="按鍵盤 ${sys.hotkey} 快速開啟">${sys.hotkey}</span>
          </div>
        </div>
        <h2 class="card-title">${sys.name}</h2>
        <p class="card-subtitle">${sys.displayUrl}</p>
        <p class="card-desc">${sys.description}</p>
        <ul class="card-features">
          ${sys.features.map((f) => `<li>${f}</li>`).join('')}
        </ul>
        <div class="card-last-visit">
          <span>上次使用</span>
          <span>${formatLastVisit(visits[sys.id])}</span>
        </div>
        <div class="card-actions">
          <a
            class="btn-primary"
            href="${sys.url}"
            target="_blank"
            rel="noopener noreferrer"
            data-action="launch"
            data-id="${sys.id}"
          >
            <span>前往系統</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
          </a>
          <button
            type="button"
            class="btn-secondary"
            data-action="embed"
            data-id="${sys.id}"
            title="在整合工作台內嵌開啟"
          >
            內嵌
          </button>
          <button
            type="button"
            class="btn-copy"
            data-action="copy"
            data-url="${sys.url}"
            data-name="${sys.shortName}"
            aria-label="複製 ${sys.shortName} 連結"
            title="複製連結"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
          </button>
        </div>
      </article>
    `
    )
    .join('');
}

// Workspace Mode
function renderWorkspaceTabs() {
  workspaceTabs.innerHTML = SYSTEMS.map(
    (sys) => `
    <button
      type="button"
      class="workspace-tab ${sys.id === state.activeWorkspaceId ? 'is-active' : ''}"
      data-ws-id="${sys.id}"
    >
      <span class="workspace-dot" style="background-color: ${sys.dotColor}"></span>
      <span>${sys.shortName}</span>
    </button>
  `
  ).join('');
}

function loadWorkspaceSystem(id) {
  const sys = SYSTEMS.find((s) => s.id === id) || SYSTEMS[0];
  state.activeWorkspaceId = sys.id;
  renderWorkspaceTabs();
  if (workspaceFrame.src !== sys.url) {
    workspaceFrame.src = sys.url;
  }
  workspaceExternalBtn.href = sys.url;
  workspaceNote.textContent = sys.embedHint;
  recordVisit(sys.id);
}

function setMode(nextMode, targetSystemId) {
  state.mode = nextMode;
  modeButtons.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.mode === nextMode);
  });

  if (nextMode === 'workspace') {
    overviewView.hidden = true;
    workspaceView.hidden = false;
    loadWorkspaceSystem(targetSystemId || state.activeWorkspaceId);
  } else {
    workspaceView.hidden = true;
    overviewView.hidden = false;
  }
}

// Event Listeners
themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

modeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    setMode(btn.dataset.mode);
  });
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.activeCategory = btn.dataset.category;
    filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
    renderCards();
  });
});

searchInput.addEventListener('input', (e) => {
  state.query = e.target.value;
  renderCards();
});

systemsGrid.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;

  if (action === 'launch') {
    recordVisit(target.dataset.id);
  } else if (action === 'embed') {
    setMode('workspace', target.dataset.id);
  } else if (action === 'copy') {
    const url = target.dataset.url;
    const name = target.dataset.name;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        () => showToast(`已複製「${name}」連結`),
        () => showToast('無法複製，請手動複製網址')
      );
    } else {
      showToast('瀏覽器不支援自動複製');
    }
  }
});

workspaceTabs.addEventListener('click', (e) => {
  const tab = e.target.closest('[data-ws-id]');
  if (!tab) return;
  loadWorkspaceSystem(tab.dataset.wsId);
});

workspaceReloadBtn.addEventListener('click', () => {
  const sys = SYSTEMS.find((s) => s.id === state.activeWorkspaceId);
  if (sys) {
    workspaceFrame.src = sys.url;
    showToast(`重新載入「${sys.shortName}」`);
  }
});

document.addEventListener('keydown', (e) => {
  const activeTag = document.activeElement?.tagName;
  const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';

  if (e.key === '/' && !isTyping && state.mode === 'overview') {
    e.preventDefault();
    searchInput.focus();
    return;
  }

  if (e.key === 'Escape') {
    if (isTyping) {
      searchInput.value = '';
      state.query = '';
      searchInput.blur();
      renderCards();
    } else if (state.mode === 'workspace') {
      setMode('overview');
    }
    return;
  }

  if (!isTyping && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const sys = SYSTEMS.find((s) => s.hotkey === e.key);
    if (sys) {
      if (state.mode === 'workspace') {
        loadWorkspaceSystem(sys.id);
      } else {
        recordVisit(sys.id);
        window.open(sys.url, '_blank', 'noopener,noreferrer');
      }
    }
  }
});

// Init
applyTheme(getInitialTheme());
updateClock();
setInterval(updateClock, 30000);
renderCards();
renderWorkspaceTabs();
