/* ============================================================
   CONSTANTS, ICONS & HELPERS
   ============================================================ */
const STORAGE_KEY = 'dayflow_pop_v1';
const DEFAULT_NAME = 'Bishmoy';
const HABIT_COLORS = ['#2b8bff', '#ffa8d5', '#5ee6f5', '#ffe94e', '#ff5c35', '#7ddb6e', '#0a0a0a'];
const PRIO_RANK = { high: 0, medium: 1, low: 2 };

const ICONS = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/></svg>',
  repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5Z"/></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  timer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="10" y1="2" x2="14" y2="2"/><line x1="12" y1="14" x2="15" y2="11"/><circle cx="12" cy="14" r="8"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>'
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const pad = n => String(n).padStart(2, '0');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const dateToKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayKey = () => dateToKey(new Date());
const keyToDate = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function lockScroll(lock) {
  document.documentElement.style.overflow = lock ? 'hidden' : '';
}

/* ============================================================
   STATE & STORAGE
   ============================================================ */
function defaultState() {
  return {
    habits: [],
    tasks: [],
    focusSessions: [],
    exams: [],
    settings: { theme: 'pop', name: DEFAULT_NAME, skipTokens: 2, skipWeekKey: '' }
  };
}

let state = loadState();
let saveTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      habits: Array.isArray(parsed.habits) ? parsed.habits : [],
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      focusSessions: Array.isArray(parsed.focusSessions) ? parsed.focusSessions : [],
      exams: Array.isArray(parsed.exams) ? parsed.exams : [],
      settings: Object.assign(
        { theme: 'pop', name: DEFAULT_NAME, skipTokens: 2, skipWeekKey: '' },
        parsed.settings || {}
      )
    };
  } catch { return defaultState(); }
}

function saveState() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }, 120);
}

/* ============================================================
   CALCULATIONS
   ============================================================ */
const habitsDoneOn = k => state.habits.filter(h => h.history && h.history[k] === true).length;
const tasksCompletedOn = k => state.tasks.filter(t => t.completed && t.completedAt === k).length;
const focusSessionsOn = k => state.focusSessions.filter(s => s.date === k).length;
const activityCount = k => habitsDoneOn(k) + tasksCompletedOn(k) + focusSessionsOn(k);
const heatLevel = c => c <= 0 ? 0 : c === 1 ? 1 : c <= 3 ? 2 : c <= 5 ? 3 : 4;

function todayStats() {
  const k = todayKey();
  const totalHabits = state.habits.length;
  const doneHabits = habitsDoneOn(k);
  const completedTasksToday = tasksCompletedOn(k);
  const dueTodayPending = state.tasks.filter(t => !t.completed && t.deadline && t.deadline <= k).length;
  const totalTasksToday = completedTasksToday + dueTodayPending;
  const itemsTotal = totalHabits + totalTasksToday;
  const itemsDone = doneHabits + completedTasksToday;
  const progress = itemsTotal ? Math.round((itemsDone / itemsTotal) * 100) : 0;
  return {
    key: k, totalHabits, doneHabits, completedTasksToday, dueTodayPending,
    totalTasksToday, itemsTotal, itemsDone, progress,
    score: progress,
    pendingTasks: state.tasks.filter(t => !t.completed).length
  };
}

function habitCurrentStreak(h) {
  let streak = 0;
  let d = new Date();
  if (!h.history || !h.history[todayKey()]) d = addDays(d, -1);
  while (true) {
    const k = dateToKey(d);
    if (h.history && h.history[k]) { streak++; d = addDays(d, -1); } else break;
  }
  return streak;
}

function habitLongestStreak(h) {
  if (!h.history) return 0;
  const keys = Object.keys(h.history).filter(k => h.history[k]).sort();
  let max = 0, cur = 0, prev = null;
  for (const k of keys) {
    const d = keyToDate(k);
    cur = prev && Math.round((d - prev) / 86400000) === 1 ? cur + 1 : 1;
    if (cur > max) max = cur;
    prev = d;
  }
  return max;
}

function habitCompletion30(h) {
  const end = new Date();
  let start = addDays(end, -29);
  if (h.createdAt) {
    const created = keyToDate(h.createdAt);
    if (created > start) start = created;
  }
  let days = 0, done = 0;
  let d = new Date(start);
  while (d <= end) {
    days++;
    if (h.history && h.history[dateToKey(d)] === true) done++;
    d = addDays(d, 1);
  }
  return days ? Math.round((done / days) * 100) : 0;
}

function consistency30() {
  let active = 0;
  for (let i = 0; i < 30; i++) {
    if (activityCount(dateToKey(addDays(new Date(), -i))) > 0) active++;
  }
  return Math.round((active / 30) * 100);
}

function formatDeadline(dl) {
  if (!dl) return 'No deadline';
  const fmt = keyToDate(dl).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const k = todayKey();
  if (dl === k) return 'Today';
  if (dl < k) return 'Overdue · ' + fmt;
  return fmt;
}

/* ============================================================
   NAVIGATION
   ============================================================ */
let activeView = 'dashboard';

function setView(name) {
  activeView = name;
  $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
  $$('.nav-tab').forEach(n => n.classList.toggle('active', n.dataset.view === name));
  renderActiveView();
  window.scrollTo(0, 0);
}

function renderActiveView() {
  ensureExams();
  ensureSkipTokens();
  updateHeroMeta();

  if (activeView === 'dashboard') { renderDashboard(); renderDashExams(); }
  else if (activeView === 'habits') renderHabits();
  else if (activeView === 'tasks') renderTasks();
  else if (activeView === 'analytics') renderAnalytics();
  else if (activeView === 'focus') renderFocusStats();

  updatePhoneMockup();
  updateExamChip();
  updateTokenBadge();
}

function updateHeroMeta() {
  const now = new Date();
  const hour = now.getHours();
  const greet = hour < 12 ? 'Morning' : hour < 17 ? 'Afternoon' : 'Evening';
  const name = state.settings.name || DEFAULT_NAME;
  const s = todayStats();

  const dateEl = $('#heroDateText');
  const scoreEl = $('#heroScoreText');
  const actEl = $('#heroActionsText');
  const greetEl = $('#heroGreeting');

  if (dateEl) dateEl.textContent = `${greet}, ${name} · ${now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}`;
  if (scoreEl) scoreEl.textContent = `${s.score} / 100`;
  if (actEl) actEl.textContent = activityCount(todayKey());
  if (greetEl) greetEl.textContent = s.score >= 80 ? 'Winning Semester' : 'Build Your Flow';
}

function updatePhoneMockup() {
  const s = todayStats();
  const maxStreak = state.habits.reduce((m, h) => Math.max(m, habitCurrentStreak(h)), 0);
  const pctEl = $('#phonePct'), barEl = $('#phoneBarFill'), habEl = $('#phoneHabits'), strEl = $('#phoneStreak'), bigEl = $('#phoneBigWord');
  if (pctEl) pctEl.textContent = s.progress + '%';
  if (barEl) barEl.style.width = s.progress + '%';
  if (habEl) habEl.textContent = `${s.doneHabits}/${s.totalHabits}`;
  if (strEl) strEl.textContent = `${maxStreak}🔥`;
  if (bigEl) bigEl.textContent = { dashboard: 'FLOW', habits: 'HABITS', tasks: 'TASKS', analytics: 'STATS', focus: 'FOCUS' }[activeView] || 'FLOW';
}

/* ============================================================
   DASHBOARD
   ============================================================ */
function renderDashboard() {
  const s = todayStats();

  $('#dashStats').innerHTML = `
    <div class="stat-card"><div class="stat-top"><span class="stat-label">Productivity</span><span class="stat-icon">${ICONS.trend}</span></div><div class="stat-value">${s.score}<small style="font-size:0.9rem">/100</small></div><div class="stat-sub">Today's momentum score</div></div>
    <div class="stat-card"><div class="stat-top"><span class="stat-label">Daily Progress</span><span class="stat-icon">${ICONS.check}</span></div><div class="stat-value">${s.progress}%</div><div class="mini-progress"><div class="mini-progress-fill" style="width:${s.progress}%"></div></div></div>
    <div class="stat-card"><div class="stat-top"><span class="stat-label">Habits Done</span><span class="stat-icon">${ICONS.repeat}</span></div><div class="stat-value">${s.doneHabits}<small style="font-size:0.9rem">/${s.totalHabits}</small></div><div class="stat-sub">Daily routine</div></div>
    <div class="stat-card"><div class="stat-top"><span class="stat-label">Pending Tasks</span><span class="stat-icon">${ICONS.list}</span></div><div class="stat-value">${s.pendingTasks}</div><div class="stat-sub">${s.completedTasksToday} done today</div></div>
  `;

  const habitsEl = $('#dashHabits');
  if (!state.habits.length) {
    habitsEl.innerHTML = `<div class="empty"><p>No habits yet. Start your first streak!</p><button class="btn-black-brutal" data-empty-action="add-habit">+ New Habit</button></div>`;
  } else {
    const tk = todayKey();
    habitsEl.innerHTML = state.habits.map(h => {
      const done = !!(h.history && h.history[tk] === true);
      const skipped = !!(h.history && h.history[tk] === 'skip');
      const streak = habitCurrentStreak(h);
      return `<div class="habit-row"><button class="check ${done ? 'checked' : ''}" data-habit-toggle="${h.id}">${ICONS.check}</button><div class="habit-dot" style="background:${h.color}"></div><div style="flex:1"><div class="habit-name">${escapeHtml(h.name)}</div><div class="habit-meta">${skipped ? '🛡️ Skipped today' : streak > 0 ? '🔥 ' + streak + ' day streak' : 'Start today'}</div></div></div>`;
    }).join('');
  }

  const tasksEl = $('#dashTasks');
  const pending = state.tasks.filter(t => !t.completed).sort((a, b) => {
    const ad = a.deadline || '9999-12-31', bd = b.deadline || '9999-12-31';
    if (ad !== bd) return ad < bd ? -1 : 1;
    return PRIO_RANK[a.priority] - PRIO_RANK[b.priority];
  }).slice(0, 5);

  if (!pending.length) {
    tasksEl.innerHTML = `<div class="empty"><p>All caught up!</p><button class="btn-black-brutal" data-empty-action="add-task">+ New Task</button></div>`;
  } else {
    const tk = todayKey();
    tasksEl.innerHTML = pending.map(t => {
      const overdue = t.deadline && t.deadline < tk;
      return `<div class="habit-row"><button class="check" data-task-toggle="${t.id}">${ICONS.check}</button><div style="flex:1"><div class="habit-name">${escapeHtml(t.title)}</div><div class="habit-meta"><span class="badge prio-${t.priority}">${t.priority}</span> ${t.deadline ? `<span class="${overdue ? 'overdue' : ''}">${formatDeadline(t.deadline)}</span>` : ''}</div></div></div>`;
    }).join('');
  }
}

/* ============================================================
   HABITS
   ============================================================ */
function renderHabits() {
  const list = $('#habitList');
  if (!state.habits.length) {
    list.innerHTML = `<div class="empty"><p>No habits tracked yet.</p><button class="btn-black-brutal" data-empty-action="add-habit">+ Create Habit</button></div>`;
    return;
  }
  const tk = todayKey();
  list.innerHTML = state.habits.map(h => {
    const done = !!(h.history && h.history[tk] === true);
    const skipped = !!(h.history && h.history[tk] === 'skip');
    const streak = habitCurrentStreak(h);
    const longest = habitLongestStreak(h);
    const comp = habitCompletion30(h);
    let week = '';
    for (let i = 6; i >= 0; i--) {
      const kk = dateToKey(addDays(new Date(), -i));
      week += `<span class="week-cell ${h.history && h.history[kk] ? 'done' : ''}" title="${kk}"></span>`;
    }
    let skipBtn = '';
    if (!done && !skipped && (state.settings.skipTokens || 0) > 0) {
      skipBtn = `<button class="skip-btn" data-habit-skip="${h.id}" title="Use 1 skip token">🛡️ Skip</button>`;
    }
    const skipBadge = skipped ? ' · 🛡️ Skipped' : '';
    return `<div class="habit-item ${skipped ? 'habit-skipped' : ''}"><button class="check ${done ? 'checked' : ''}" data-habit-toggle="${h.id}">${ICONS.check}</button><div style="flex:1;min-width:0"><div class="habit-name"><span class="habit-dot" style="display:inline-block;background:${h.color};margin-right:6px"></span>${escapeHtml(h.name)}</div><div class="habit-meta">🔥 ${streak}d streak · Best ${longest}d · ${comp}%${skipBadge}</div></div><div class="habit-week">${week}</div>${skipBtn}<button class="icon-btn" data-habit-cal="${h.id}">${ICONS.calendar}</button><button class="icon-btn" data-habit-edit="${h.id}">${ICONS.edit}</button><button class="icon-btn" data-habit-delete="${h.id}">${ICONS.trash}</button></div>`;
  }).join('');
}

/* ============================================================
   TASKS
   ============================================================ */
let taskFilter = 'all';

function getFilteredTasks() {
  const k = todayKey();
  let list = state.tasks.slice();
  if (taskFilter === 'pending') list = list.filter(t => !t.completed);
  else if (taskFilter === 'completed') list = list.filter(t => t.completed);
  else if (taskFilter === 'overdue') list = list.filter(t => !t.completed && t.deadline && t.deadline < k);
  list.sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    const ad = a.deadline || '9999-12-31', bd = b.deadline || '9999-12-31';
    if (ad !== bd) return ad < bd ? -1 : 1;
    return PRIO_RANK[a.priority] - PRIO_RANK[b.priority];
  });
  return list;
}

function renderTasks() {
  $$('#taskFilters .chip').forEach(c => c.classList.toggle('active', c.dataset.filter === taskFilter));
  const listEl = $('#taskList');
  if (!state.tasks.length) {
    listEl.innerHTML = `<div class="pop-card white-card"><div class="empty"><p>No tasks yet.</p><button class="btn-black-brutal" data-empty-action="add-task">+ Add Task</button></div></div>`;
    return;
  }
  const list = getFilteredTasks();
  if (!list.length) {
    listEl.innerHTML = `<div class="pop-card white-card"><div class="empty"><p>No ${taskFilter} tasks.</p></div></div>`;
    return;
  }
  const k = todayKey();
  listEl.innerHTML = list.map(t => {
    const overdue = !t.completed && t.deadline && t.deadline < k;
    return `<div class="task-row ${t.completed ? 'done' : ''}"><button class="check ${t.completed ? 'checked' : ''}" data-task-toggle="${t.id}">${ICONS.check}</button><div style="flex:1;min-width:0"><div class="task-title">${escapeHtml(t.title)}</div><div class="task-meta"><span class="badge prio-${t.priority}">${t.priority}</span><span class="${overdue ? 'overdue' : ''}">${formatDeadline(t.deadline)}</span></div></div><button class="icon-btn" data-task-delete="${t.id}">${ICONS.trash}</button></div>`;
  }).join('');
}

/* ============================================================
   ANALYTICS
   ============================================================ */
let charts = {};

function destroyCharts() {
  Object.keys(charts).forEach(k => { try { charts[k].destroy(); } catch {} delete charts[k]; });
}

function buildHeatmap() {
  const wrap = $('#heatmapGrid');
  if (!wrap) return;
  const frag = document.createDocumentFragment();
  const totalDays = 26 * 7;
  const today = new Date();
  let start = addDays(today, -(totalDays - 1));
  start = addDays(start, -start.getDay());
  let d = new Date(start);
  while (d <= today) {
    const key = dateToKey(d);
    const count = activityCount(key);
    const cell = document.createElement('div');
    cell.className = 'heat-cell level-' + heatLevel(count);
    cell.title = `${key} · ${count} completed`;
    frag.appendChild(cell);
    d = addDays(d, 1);
  }
  wrap.innerHTML = '';
  wrap.appendChild(frag);
  const scroller = wrap.parentElement;
  if (scroller) scroller.scrollLeft = scroller.scrollWidth;
}

function buildCharts() {
  destroyCharts();
  const Chart = window.Chart;
  if (!Chart) { setTimeout(buildCharts, 200); return; }
  Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
  Chart.defaults.color = '#0a0a0a';

  const wLabels = [], wData = [];
  for (let i = 6; i >= 0; i--) {
    const d = addDays(new Date(), -i);
    wLabels.push(d.toLocaleDateString('en-US', { weekday: 'short' }));
    wData.push(activityCount(dateToKey(d)));
  }
  const wCanvas = $('#weeklyChart');
  if (wCanvas) {
    charts.weekly = new Chart(wCanvas, {
      type: 'bar',
      data: { labels: wLabels, datasets: [{ data: wData, backgroundColor: '#2b8bff', borderColor: '#0a0a0a', borderWidth: 2.5, borderRadius: 8 }] },
      options: { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: 'rgba(10,10,10,0.08)' } }, x: { grid: { display: false } } } }
    });
  }

  const mLabels = [], mData = [];
  for (let i = 29; i >= 0; i--) {
    const d = addDays(new Date(), -i);
    mLabels.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    mData.push(activityCount(dateToKey(d)));
  }
  const mCanvas = $('#monthlyChart');
  if (mCanvas) {
    charts.monthly = new Chart(mCanvas, {
      type: 'line',
      data: { labels: mLabels, datasets: [{ data: mData, borderColor: '#0a0a0a', backgroundColor: 'rgba(255,255,255,0.65)', fill: true, tension: 0.35, pointRadius: 0, borderWidth: 3 }] },
      options: { responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: 'rgba(10,10,10,0.1)' } }, x: { grid: { display: false }, ticks: { maxTicksLimit: 7 } } } }
    });
  }

  const habitWrap = $('#habitChartWrap');
  if (!state.habits.length) {
    habitWrap.innerHTML = '<div class="empty"><p>Add habits to see consistency.</p></div>';
    return;
  }
  const chartHeight = Math.max(160, state.habits.length * 46);
  habitWrap.innerHTML = `<div class="chart-card" style="height:${chartHeight}px"><canvas id="habitChart"></canvas></div>`;
  charts.habit = new Chart($('#habitChart'), {
    type: 'bar',
    data: { labels: state.habits.map(h => h.name), datasets: [{ data: state.habits.map(h => habitCompletion30(h)), backgroundColor: '#ffa8d5', borderColor: '#0a0a0a', borderWidth: 2.5, borderRadius: 8 }] },
    options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, animation: false, plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true, max: 100, grid: { color: 'rgba(10,10,10,0.08)' } }, y: { grid: { display: false } } } }
  });
}

function renderAnalytics() {
  const bestCurrent = state.habits.reduce((m, h) => Math.max(m, habitCurrentStreak(h)), 0);
  const bestEver = state.habits.reduce((m, h) => Math.max(m, habitLongestStreak(h)), 0);
  const cons = consistency30();
  const totalFocus = state.focusSessions.length;
  const todayFocus = state.focusSessions.filter(s => s.date === todayKey()).length;

  $('#analyticsStats').innerHTML = `
    <div class="stat-card"><div class="stat-top"><span class="stat-label">Current Streak</span><span class="stat-icon">${ICONS.flame}</span></div><div class="stat-value">${bestCurrent}<small style="font-size:0.9rem"> d</small></div><div class="stat-sub">Best active streak</div></div>
    <div class="stat-card"><div class="stat-top"><span class="stat-label">Longest Streak</span><span class="stat-icon">${ICONS.award}</span></div><div class="stat-value">${bestEver}<small style="font-size:0.9rem"> d</small></div><div class="stat-sub">All-time record</div></div>
    <div class="stat-card"><div class="stat-top"><span class="stat-label">Consistency</span><span class="stat-icon">${ICONS.target}</span></div><div class="stat-value">${cons}%</div><div class="stat-sub">Last 30 days</div></div>
    <div class="stat-card"><div class="stat-top"><span class="stat-label">Focus Sessions</span><span class="stat-icon">${ICONS.timer}</span></div><div class="stat-value">${totalFocus}</div><div class="stat-sub">${todayFocus} today</div></div>
  `;

  buildHeatmap();
  buildCharts();
}

/* ============================================================
   POMODORO FOCUS MODE (Timestamp-based, no drift)
   ============================================================ */
const MODES = {
  focus: { label: 'Focus', minutes: 25 },
  short: { label: 'Short Break', minutes: 5 },
  long:  { label: 'Long Break', minutes: 15 }
};

const timer = {
  mode: 'focus',
  total: MODES.focus.minutes * 60,
  remaining: MODES.focus.minutes * 60,
  running: false,
  intervalId: null,
  endAt: 0
};

function renderTimer() {
  const timeEl = $('#timerTime'), ring = $('#timerProgress'), startBtn = $('#timerStartBtn');
  if (!timeEl) return;
  const m = Math.floor(timer.remaining / 60), s = timer.remaining % 60;
  timeEl.textContent = `${pad(m)}:${pad(s)}`;
  const circ = 2 * Math.PI * 96;
  const progress = timer.total ? timer.remaining / timer.total : 0;
  if (ring) ring.style.strokeDashoffset = (circ * (1 - progress)).toFixed(2);
  if (startBtn) startBtn.textContent = timer.running ? 'Pause' : 'Start';
  $$('.mode-tab').forEach(t => t.classList.toggle('active', t.dataset.mode === timer.mode));
}

function startTimer() {
  if (timer.running) return;
  timer.running = true;
  timer.endAt = Date.now() + timer.remaining * 1000;
  renderTimer();
  timer.intervalId = setInterval(() => {
    timer.remaining = Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
    renderTimer();
    if (timer.remaining <= 0) completeTimer();
  }, 250);
}

function stopTimer() {
  if (timer.intervalId) { clearInterval(timer.intervalId); timer.intervalId = null; }
  timer.running = false;
  renderTimer();
}

function resetTimer() {
  stopTimer();
  timer.remaining = timer.total;
  renderTimer();
}

function switchMode(mode) {
  if (!MODES[mode]) return;
  stopTimer();
  timer.mode = mode;
  timer.total = MODES[mode].minutes * 60;
  timer.remaining = timer.total;
  renderTimer();
}

function completeTimer() {
  stopTimer();
  if (timer.mode === 'focus') {
    state.focusSessions.push({ id: uid(), mode: 'focus', date: todayKey(), duration: MODES.focus.minutes, ts: Date.now() });
    saveState();
    showToast('Focus session complete! 🎉');
  } else {
    showToast('Break over! Ready to flow?');
  }
  beep();
  timer.remaining = timer.total;
  renderTimer();
  renderActiveView();
}

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = 'sine'; osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc.start(); osc.stop(ctx.currentTime + 0.5);
  } catch {}
}

function renderFocusStats() {
  const today = state.focusSessions.filter(s => s.date === todayKey());
  const total = state.focusSessions;
  const totalMin = total.reduce((a, s) => a + (s.duration || 25), 0);

  const statsEl = $('#focusStats');
  if (statsEl) {
    statsEl.innerHTML = `
      <div class="stat-card"><div class="stat-top"><span class="stat-label">Today</span><span class="stat-icon">${ICONS.timer}</span></div><div class="stat-value">${today.length}</div><div class="stat-sub">Sessions</div></div>
      <div class="stat-card"><div class="stat-top"><span class="stat-label">Total</span><span class="stat-icon">${ICONS.check}</span></div><div class="stat-value">${total.length}</div><div class="stat-sub">${totalMin} min</div></div>
    `;
  }

  const listEl = $('#focusList');
  if (!listEl) return;
  const recent = total.slice(-5).reverse();
  if (!recent.length) { listEl.innerHTML = '<div class="empty"><p>No sessions yet. Hit Start!</p></div>'; return; }
  listEl.innerHTML = recent.map(s => `<div class="habit-row"><span class="habit-dot" style="background:var(--blue)"></span><div style="flex:1"><div class="habit-name">Focus · ${s.duration} min</div><div class="habit-meta">${s.date}</div></div></div>`).join('');
}

/* ============================================================
   MODALS
   ============================================================ */
const modalOverlay = $('#modalOverlay');

function openModal(title, bodyHtml) {
  $('#modalTitle').textContent = title;
  $('#modalBody').innerHTML = bodyHtml;
  modalOverlay.classList.add('open');
  lockScroll(true);
}

function closeModal() {
  modalOverlay.classList.remove('open');
  lockScroll(false);
}

$('#modalClose').addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

let selectedColor = HABIT_COLORS[0];

function openHabitModal(editId) {
  const existing = editId ? state.habits.find(h => h.id === editId) : null;
  selectedColor = existing ? existing.color : HABIT_COLORS[state.habits.length % HABIT_COLORS.length];

  openModal(existing ? 'Edit Habit' : 'New Habit', `
    <form id="habitForm">
      <label class="field-label">Habit Name</label>
      <input class="input" id="habitNameInput" maxlength="40" required placeholder="e.g. Read 20 pages" value="${existing ? escapeHtml(existing.name) : ''}">
      <label class="field-label">Badge Color</label>
      <div class="color-row" id="colorRow">
        ${HABIT_COLORS.map(c => `<button type="button" class="color-swatch ${c === selectedColor ? 'selected' : ''}" data-color="${c}" style="background:${c}"></button>`).join('')}
      </div>
      <div class="modal-foot">
        <button type="button" class="btn-pink-brutal" id="cancelModalBtn">Cancel</button>
        <button type="submit" class="btn-black-brutal">${existing ? 'Save' : 'Create'}</button>
      </div>
    </form>
  `);
  $('#habitNameInput').focus();

  $('#colorRow').addEventListener('click', e => {
    const sw = e.target.closest('.color-swatch'); if (!sw) return;
    selectedColor = sw.dataset.color;
    $$('#colorRow .color-swatch').forEach(s => s.classList.toggle('selected', s.dataset.color === selectedColor));
  });
  $('#cancelModalBtn').addEventListener('click', closeModal);

  $('#habitForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#habitNameInput').value.trim(); if (!name) return;
    if (existing) {
      existing.name = name; existing.color = selectedColor;
      showToast('Habit updated');
    } else {
      state.habits.push({ id: uid(), name, color: selectedColor, createdAt: todayKey(), history: {} });
      showToast('Habit created ✨');
    }
    saveState(); closeModal(); renderActiveView();
  });
}

let selectedPriority = 'medium';

function openTaskModal() {
  selectedPriority = 'medium';
  openModal('New Task', `
    <form id="taskForm">
      <label class="field-label">Task Title</label>
      <input class="input" id="taskTitleInput" maxlength="80" required placeholder="e.g. Finish DBMS assignment">
      <label class="field-label">Priority</label>
      <div class="filters" id="prioRow">
        <button type="button" class="chip" data-prio="high">High</button>
        <button type="button" class="chip active" data-prio="medium">Medium</button>
        <button type="button" class="chip" data-prio="low">Low</button>
      </div>
      <label class="field-label">Deadline (optional)</label>
      <input type="date" class="input" id="taskDeadlineInput">
      <div class="modal-foot">
        <button type="button" class="btn-pink-brutal" id="cancelModalBtn">Cancel</button>
        <button type="submit" class="btn-black-brutal">Add Task</button>
      </div>
    </form>
  `);
  $('#taskTitleInput').focus();

  $('#prioRow').addEventListener('click', e => {
    const btn = e.target.closest('[data-prio]'); if (!btn) return;
    selectedPriority = btn.dataset.prio;
    $$('#prioRow .chip').forEach(c => c.classList.toggle('active', c.dataset.prio === selectedPriority));
  });
  $('#cancelModalBtn').addEventListener('click', closeModal);

  $('#taskForm').addEventListener('submit', e => {
    e.preventDefault();
    const title = $('#taskTitleInput').value.trim(); if (!title) return;
    state.tasks.push({
      id: uid(), title, priority: selectedPriority,
      deadline: $('#taskDeadlineInput').value || '',
      completed: false, completedAt: '', createdAt: Date.now()
    });
    saveState(); closeModal(); renderActiveView(); showToast('Task added ⚡');
  });
}

let calState = { habitId: null, year: 0, month: 0 };

function openHabitCalendar(habitId) {
  const h = state.habits.find(x => x.id === habitId); if (!h) return;
  const now = new Date();
  calState = { habitId, year: now.getFullYear(), month: now.getMonth() };
  openModal(h.name + ' · History', '<div id="calWrap"></div>');
  renderCalendarModal();
}

function renderCalendarModal() {
  const h = state.habits.find(x => x.id === calState.habitId); if (!h) return;
  const { year, month } = calState;
  const first = new Date(year, month, 1);
  const startDow = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const todayK = todayKey();

  let cells = '';
  for (let i = 0; i < startDow; i++) cells += '<div class="cal-day empty"></div>';
  for (let day = 1; day <= daysInMonth; day++) {
    const k = `${year}-${pad(month + 1)}-${pad(day)}`;
    const val = h.history && h.history[k];
    cells += `<div class="cal-day ${val === true ? 'done' : ''} ${k === todayK ? 'today' : ''}" title="${val === 'skip' ? 'Skipped' : ''}">${day}</div>`;
  }
  const dows = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(x => `<div class="cal-dow">${x}</div>`).join('');

  $('#calWrap').innerHTML = `
    <div class="cal-head">
      <button class="icon-btn" id="calPrev">‹</button>
      <span class="cal-title">${monthName}</span>
      <button class="icon-btn" id="calNext">›</button>
    </div>
    <div class="cal-grid">${dows}${cells}</div>
  `;
  $('#calPrev').addEventListener('click', () => {
    calState.month--;
    if (calState.month < 0) { calState.month = 11; calState.year--; }
    renderCalendarModal();
  });
  $('#calNext').addEventListener('click', () => {
    calState.month++;
    if (calState.month > 11) { calState.month = 0; calState.year++; }
    renderCalendarModal();
  });
}

function openDataModal() {
  openModal('Data & Backup', `
    <div style="display:flex;flex-direction:column;gap:10px">
      <button class="btn-black-brutal" id="exportJsonBtn">${ICONS.download} Download JSON Backup</button>
      <button class="btn-black-brutal" id="exportCsvBtn">${ICONS.download} Download Progress CSV</button>
      <button class="btn-pink-brutal" id="importBtn">${ICONS.upload} Import JSON Backup</button>
      <input type="file" id="importFile" accept=".json,application/json" hidden>
      <button class="btn-pink-brutal" style="background:#ff5c35;color:#fff" id="resetDataBtn">${ICONS.trash} Clear All Data</button>
    </div>
    <p style="font-size:12px;font-weight:600;opacity:0.7;margin-top:14px">DayFlow stores everything locally in your browser. Export a backup before switching devices.</p>
  `);
  $('#exportJsonBtn').addEventListener('click', exportJSON);
  $('#exportCsvBtn').addEventListener('click', exportCSV);
  $('#importBtn').addEventListener('click', () => $('#importFile').click());
  $('#importFile').addEventListener('change', handleImport);
  $('#resetDataBtn').addEventListener('click', () => {
    if (!confirm('Delete all habits, tasks and sessions?')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    saveState(); closeModal(); renderActiveView(); showToast('All data cleared');
  });
}

/* ============================================================
   EXPORT / IMPORT
   ============================================================ */
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

function exportJSON() {
  downloadBlob(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }), `dayflow-backup-${todayKey()}.json`);
  showToast('JSON backup downloaded');
}

function exportCSV() {
  const rows = ['Date,Habits Completed,Tasks Completed,Focus Sessions,Activity Score'];
  for (let i = 29; i >= 0; i--) {
    const k = dateToKey(addDays(new Date(), -i));
    rows.push([k, habitsDoneOn(k), tasksCompletedOn(k), focusSessionsOn(k), activityCount(k)].join(','));
  }
  downloadBlob(new Blob([rows.join('\n')], { type: 'text/csv' }), `dayflow-progress-${todayKey()}.csv`);
  showToast('CSV downloaded');
}

function handleImport(e) {
  const file = e.target.files && e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!parsed || !Array.isArray(parsed.habits) || !Array.isArray(parsed.tasks)) throw new Error('Invalid backup');
      state = {
        habits: parsed.habits,
        tasks: parsed.tasks,
        focusSessions: Array.isArray(parsed.focusSessions) ? parsed.focusSessions : [],
        exams: Array.isArray(parsed.exams) ? parsed.exams : [],
        settings: Object.assign(
          { theme: 'pop', name: DEFAULT_NAME, skipTokens: 2, skipWeekKey: '' },
          parsed.settings || {}
        )
      };
      saveState(); closeModal(); renderActiveView(); showToast('Backup imported ✨');
    } catch (err) {
      alert('Import failed: ' + err.message);
    }
  };
  reader.readAsText(file);
}

/* ============================================================
   CRUD ACTIONS
   ============================================================ */
function toggleHabit(id) {
  const h = state.habits.find(x => x.id === id); if (!h) return;
  const k = todayKey(); if (!h.history) h.history = {};
  if (h.history[k] === true) delete h.history[k]; else h.history[k] = true;
  saveState(); renderActiveView();
}

function deleteHabit(id) {
  if (!confirm('Delete this habit?')) return;
  state.habits = state.habits.filter(h => h.id !== id);
  saveState(); renderActiveView(); showToast('Habit deleted');
}

function toggleTask(id) {
  const t = state.tasks.find(x => x.id === id); if (!t) return;
  if (t.completed) { t.completed = false; t.completedAt = ''; }
  else { t.completed = true; t.completedAt = todayKey(); }
  saveState(); renderActiveView();
}

function deleteTask(id) {
  if (!confirm('Delete this task?')) return;
  state.tasks = state.tasks.filter(t => t.id !== id);
  saveState(); renderActiveView(); showToast('Task deleted');
}

/* ============================================================
   TOAST
   ============================================================ */
let toastTimer = null;
function showToast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ============================================================
   RETENTION FEATURES
   ============================================================ */

/* ---------- ISO Week + Skip Tokens ---------- */
function isoWeekKey(d = new Date()) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
  return `${date.getUTCFullYear()}-W${pad(weekNo)}`;
}

function ensureSkipTokens() {
  const wk = isoWeekKey();
  if (state.settings.skipWeekKey !== wk) {
    state.settings.skipWeekKey = wk;
    state.settings.skipTokens = 2;
    saveState();
  }
}

function updateTokenBadge() {
  ensureSkipTokens();
  const el = $('#tokenBadge');
  if (el) el.textContent = `🛡️ ${state.settings.skipTokens} skips left this week`;
}

function skipHabit(id) {
  ensureSkipTokens();
  if (state.settings.skipTokens <= 0) { showToast('No skip tokens left this week'); return; }
  const h = state.habits.find(x => x.id === id); if (!h) return;
  const k = todayKey();
  if (h.history && h.history[k] === true) return;
  if (!h.history) h.history = {};
  h.history[k] = 'skip';
  state.settings.skipTokens--;
  saveState(); renderActiveView();
  showToast('🛡️ Streak protected with a skip token!');
}

/* ---------- Exams ---------- */
function ensureExams() { if (!Array.isArray(state.exams)) state.exams = []; }

function daysUntil(dateKey) {
  const now = new Date(); now.setHours(0, 0, 0, 0);
  return Math.ceil((keyToDate(dateKey) - now) / 86400000);
}

function updateExamChip() {
  ensureExams();
  const chip = $('#examChip'), text = $('#examChipText');
  if (!chip || !text) return;
  chip.classList.remove('urgent', 'warn', 'safe');
  const upcoming = state.exams
    .map(e => ({ ...e, days: daysUntil(e.date) }))
    .filter(e => e.days >= 0)
    .sort((a, b) => a.days - b.days);

  if (!upcoming.length) { text.textContent = 'No exams'; return; }
  const next = upcoming[0];
  text.textContent = `${next.title} · ${next.days === 0 ? 'Today' : next.days + 'd'}`;
  if (next.days <= 3) chip.classList.add('urgent');
  else if (next.days <= 7) chip.classList.add('warn');
  else chip.classList.add('safe');
}

function renderDashExams() {
  ensureExams();
  const el = $('#dashExams'); if (!el) return;
  const upcoming = state.exams
    .map(e => ({ ...e, days: daysUntil(e.date) }))
    .filter(e => e.days >= 0)
    .sort((a, b) => a.days - b.days);

  if (!upcoming.length) {
    el.innerHTML = `<div class="empty"><p>No upcoming exams. Add your first!</p><button class="btn-black-brutal" id="addExamEmptyBtn">+ Add Exam</button></div>`;
    const btn = $('#addExamEmptyBtn');
    if (btn) btn.addEventListener('click', openExamModal);
    return;
  }

  el.innerHTML = upcoming.map(e => {
    const cls = e.days <= 3 ? 'urgent' : e.days <= 7 ? 'warn' : 'safe';
    return `<div class="exam-row">
      <div class="exam-days ${cls}">${e.days === 0 ? 'NOW' : e.days + 'd'}</div>
      <div style="flex:1">
        <div class="exam-title">${escapeHtml(e.title)}</div>
        <div class="exam-meta">${e.date}${e.days === 0 ? ' · Today!' : ''}</div>
      </div>
      <button class="icon-btn" data-exam-delete="${e.id}">${ICONS.trash}</button>
    </div>`;
  }).join('');
}

function openExamModal() {
  ensureExams();
  const list = state.exams.length
    ? state.exams.map(e => `
        <div class="exam-row">
          <div style="flex:1"><strong>${escapeHtml(e.title)}</strong> · ${e.date}</div>
          <button class="icon-btn" data-exam-del-modal="${e.id}">✕</button>
        </div>`).join('')
    : '<div class="empty"><p>No exams yet.</p></div>';

  openModal('Exams', `
    <form id="examForm">
      <label class="field-label">Exam Title</label>
      <input class="input" id="examTitleInput" required maxlength="40" placeholder="e.g. Physics Midterm">
      <label class="field-label">Date</label>
      <input type="date" class="input" id="examDateInput" required>
      <div class="modal-foot">
        <button type="button" class="btn-pink-brutal" id="cancelModalBtn">Close</button>
        <button type="submit" class="btn-black-brutal">Add Exam</button>
      </div>
    </form>
    <div style="margin-top:18px">${list}</div>
  `);

  $('#cancelModalBtn').addEventListener('click', closeModal);
  $('#examForm').addEventListener('submit', e => {
    e.preventDefault();
    const title = $('#examTitleInput').value.trim();
    const date = $('#examDateInput').value;
    if (!title || !date) return;
    state.exams.push({ id: uid(), title, date });
    saveState(); closeModal();
    updateExamChip(); renderActiveView();
    showToast('Exam added 📅');
  });

  $$('[data-exam-del-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.exams = state.exams.filter(x => x.id !== btn.dataset.examDelModal);
      saveState(); closeModal();
      openExamModal(); updateExamChip(); renderActiveView();
    });
  });
}

/* ---------- Quick Capture + Templates ---------- */
function parseQuickInput(str) {
  let text = str.trim(); if (!text) return null;
  let isHabit = false, priority = 'medium', deadline = '';

  if (/#habit\b/i.test(text)) { isHabit = true; text = text.replace(/#habit\b/gi, '').trim(); }
  if (/!high\b/i.test(text)) { priority = 'high'; text = text.replace(/!high\b/gi, '').trim(); }
  else if (/!low\b/i.test(text)) { priority = 'low'; text = text.replace(/!low\b/gi, '').trim(); }
  else if (/!medium\b/i.test(text)) { priority = 'medium'; text = text.replace(/!medium\b/gi, '').trim(); }

  if (/\btomorrow\b/i.test(text)) { deadline = dateToKey(addDays(new Date(), 1)); text = text.replace(/\btomorrow\b/gi, '').trim(); }
  else if (/\btoday\b/i.test(text)) { deadline = todayKey(); text = text.replace(/\btoday\b/gi, '').trim(); }

  if (!text) return null;
  return { title: text, isHabit, priority, deadline };
}

function handleQuickAdd() {
  const input = $('#quickInput'); if (!input) return;
  const parsed = parseQuickInput(input.value);
  if (!parsed) { showToast('Type something first'); return; }

  if (parsed.isHabit) {
    state.habits.push({
      id: uid(), name: parsed.title,
      color: HABIT_COLORS[state.habits.length % HABIT_COLORS.length],
      createdAt: todayKey(), history: {}
    });
    showToast('Habit added ✨');
  } else {
    state.tasks.push({
      id: uid(), title: parsed.title, priority: parsed.priority,
      deadline: parsed.deadline, completed: false, completedAt: '', createdAt: Date.now()
    });
    showToast('Task added ⚡');
  }
  saveState(); input.value = ''; renderActiveView();
}

const TEMPLATES = {
  exam: [
    { type: 'habit', name: 'Revise 1 chapter' },
    { type: 'habit', name: 'Solve 10 PYQs' },
    { type: 'task', title: 'Make formula sheet', priority: 'high' },
    { type: 'task', title: 'Revise weak topics', priority: 'medium' }
  ],
  morning: [
    { type: 'habit', name: 'Wake up early' },
    { type: 'habit', name: 'Drink water' },
    { type: 'habit', name: '10 min stretch' },
    { type: 'task', title: 'Plan the day', priority: 'medium' }
  ],
  coding: [
    { type: 'habit', name: 'Code 1 hour' },
    { type: 'habit', name: 'Read docs' },
    { type: 'task', title: 'Solve 2 LeetCode problems', priority: 'high' },
    { type: 'task', title: 'Push to GitHub', priority: 'medium' }
  ],
  fitness: [
    { type: 'habit', name: 'Workout 30 min' },
    { type: 'habit', name: '10k steps' },
    { type: 'task', title: 'Meal prep', priority: 'low' }
  ]
};

function applyTemplate(key) {
  const items = TEMPLATES[key]; if (!items) return;
  let addedH = 0, addedT = 0;
  items.forEach(item => {
    if (item.type === 'habit') {
      if (!state.habits.some(h => h.name.toLowerCase() === item.name.toLowerCase())) {
        state.habits.push({
          id: uid(), name: item.name,
          color: HABIT_COLORS[state.habits.length % HABIT_COLORS.length],
          createdAt: todayKey(), history: {}
        });
        addedH++;
      }
    } else {
      state.tasks.push({
        id: uid(), title: item.title, priority: item.priority || 'medium',
        deadline: '', completed: false, completedAt: '', createdAt: Date.now()
      });
      addedT++;
    }
  });
  saveState(); renderActiveView();
  showToast(`Template added: ${addedH} habits, ${addedT} tasks`);
}

/* ---------- Share Streak Card (Canvas 2D) ---------- */
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function generateStreakCard() {
  const s = todayStats();
  const bestStreak = state.habits.reduce((m, h) => Math.max(m, habitCurrentStreak(h)), 0);
  const name = state.settings.name || DEFAULT_NAME;
  const W = 600, H = 800;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#2b8bff'; ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#ffe94e'; ctx.strokeStyle = '#0a0a0a'; ctx.lineWidth = 6;
  roundRect(ctx, 40, 40, W - 80, H - 80, 36); ctx.fill(); ctx.stroke();

  ctx.fillStyle = '#0a0a0a'; ctx.textAlign = 'center';
  ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('DAYFLOW · DAILY PROGRESS', W / 2, 100);

  ctx.font = '400 54px "Instrument Serif", Georgia, serif';
  ctx.fillText(name, W / 2, 190);

  const cx = W / 2, cy = 340, r = 110;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#ffa8d5'; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = '#0a0a0a'; ctx.stroke();

  ctx.fillStyle = '#0a0a0a';
  ctx.font = '800 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('STREAK', cx, cy - 30);
  ctx.font = '400 86px "Instrument Serif", Georgia, serif';
  ctx.fillText(bestStreak + '🔥', cx, cy + 52);

  ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`SCORE ${s.score}/100`, W / 2, 520);
  ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Habits ${s.doneHabits}/${s.totalHabits}  ·  Actions ${activityCount(todayKey())}`, W / 2, 554);

  ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(10,10,10,0.7)';
  ctx.fillText(new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }), W / 2, 610);

  ctx.font = '800 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#0a0a0a';
  ctx.fillText('bishmoy.site/DayFlow', W / 2, H - 70);
  return canvas;
}

async function shareStreak() {
  try { await document.fonts.ready; } catch {}
  const canvas = generateStreakCard();
  canvas.toBlob(async blob => {
    const file = new File([blob], 'dayflow-streak.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: 'My DayFlow Streak', text: 'Check my daily streak on DayFlow!' });
        return;
      } catch {}
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `dayflow-streak-${todayKey()}.png`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Streak card downloaded 📸');
  }, 'image/png');
}

/* ---------- Lo-Fi Study Sound Engine (Web Audio API) ---------- */
const soundEngine = {
  ctx: null,
  nodes: [],
  current: null,
  _lofiBeatId: null,

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },

  stop() {
    if (this._lofiBeatId) { clearInterval(this._lofiBeatId); this._lofiBeatId = null; }
    this.nodes.forEach(n => {
      try { n.stop && n.stop(); n.disconnect && n.disconnect(); } catch {}
    });
    this.nodes = [];
    this.current = null;
    $$('.sound-btn').forEach(b => b.classList.remove('active'));
  },

  makeNoise(ctx, type = 'white') {
    const len = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      if (type === 'brown') {
        data[i] = (last + 0.02 * white) / 1.02;
        last = data[i];
        data[i] *= 3.5;
      } else {
        data[i] = white;
      }
    }
    return buf;
  },

  toggle(name) {
    if (this.current === name) { this.stop(); return; }
    this.stop();
    const ctx = this.ensureCtx();
    if (!ctx) { showToast('Audio not supported'); return; }

    if (name === 'rain') this.playRain(ctx);
    else if (name === 'brown') this.playBrown(ctx);
    else if (name === 'lofi') this.playLofi(ctx);

    this.current = name;
    const btn = $(`.sound-btn[data-sound="${name}"]`);
    if (btn) btn.classList.add('active');
  },

  playRain(ctx) {
    const src = ctx.createBufferSource();
    src.buffer = this.makeNoise(ctx, 'white'); src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1400; bp.Q.value = 0.7;
    const g = ctx.createGain(); g.gain.value = 0.15;
    src.connect(bp).connect(g).connect(ctx.destination);
    src.start();
    this.nodes.push(src, bp, g);
  },

  playBrown(ctx) {
    const src = ctx.createBufferSource();
    src.buffer = this.makeNoise(ctx, 'brown'); src.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500;
    const g = ctx.createGain(); g.gain.value = 0.4;
    src.connect(lp).connect(g).connect(ctx.destination);
    src.start();
    this.nodes.push(src, lp, g);
  },

  playLofi(ctx) {
    const p1 = ctx.createOscillator(); p1.type = 'sine'; p1.frequency.value = 220;
    const g1 = ctx.createGain(); g1.gain.value = 0.04;
    p1.connect(g1).connect(ctx.destination); p1.start();

    const p2 = ctx.createOscillator(); p2.type = 'sine'; p2.frequency.value = 330;
    const g2 = ctx.createGain(); g2.gain.value = 0.03;
    p2.connect(g2).connect(ctx.destination); p2.start();

    let step = 0;
    this._lofiBeatId = setInterval(() => {
      if (this.current !== 'lofi') return;
      const now = ctx.currentTime;
      if (step % 4 === 0) {
        const k = ctx.createOscillator(); const kg = ctx.createGain();
        k.frequency.setValueAtTime(150, now);
        k.frequency.exponentialRampToValueAtTime(50, now + 0.15);
        kg.gain.setValueAtTime(0.4, now);
        kg.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        k.connect(kg).connect(ctx.destination);
        k.start(now); k.stop(now + 0.2);
      }
      if (step % 4 === 2) {
        const h = ctx.createBufferSource();
        h.buffer = this.makeNoise(ctx, 'white');
        const hg = ctx.createGain();
        hg.gain.setValueAtTime(0.08, now);
        hg.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 6000;
        h.connect(hp).connect(hg).connect(ctx.destination);
        h.start(now); h.stop(now + 0.05);
      }
      step++;
    }, 375);

    this.nodes.push(p1, g1, p2, g2);
  }
};

/* ============================================================
   EVENTS
   ============================================================ */
document.addEventListener('click', e => {
  const tab = e.target.closest('.nav-tab[data-view]');
  if (tab) { setView(tab.dataset.view); return; }

  const goto = e.target.closest('[data-goto]');
  if (goto) { setView(goto.dataset.goto); return; }

  const emptyAct = e.target.closest('[data-empty-action]');
  if (emptyAct) {
    if (emptyAct.dataset.emptyAction === 'add-habit') openHabitModal();
    if (emptyAct.dataset.emptyAction === 'add-task') openTaskModal();
    return;
  }

  const hToggle = e.target.closest('[data-habit-toggle]');
  if (hToggle) { toggleHabit(hToggle.dataset.habitToggle); return; }

  const hEdit = e.target.closest('[data-habit-edit]');
  if (hEdit) { openHabitModal(hEdit.dataset.habitEdit); return; }

  const hDel = e.target.closest('[data-habit-delete]');
  if (hDel) { deleteHabit(hDel.dataset.habitDelete); return; }

  const hCal = e.target.closest('[data-habit-cal]');
  if (hCal) { openHabitCalendar(hCal.dataset.habitCal); return; }

  const tToggle = e.target.closest('[data-task-toggle]');
  if (tToggle) { toggleTask(tToggle.dataset.taskToggle); return; }

  const tDel = e.target.closest('[data-task-delete]');
  if (tDel) { deleteTask(tDel.dataset.taskDelete); return; }

  const chip = e.target.closest('.template-chip');
  if (chip) { applyTemplate(chip.dataset.template); return; }

  const examDel = e.target.closest('[data-exam-delete]');
  if (examDel) {
    state.exams = state.exams.filter(x => x.id !== examDel.dataset.examDelete);
    saveState(); renderActiveView(); showToast('Exam removed');
    return;
  }

  const skip = e.target.closest('[data-habit-skip]');
  if (skip) { skipHabit(skip.dataset.habitSkip); return; }

  const snd = e.target.closest('.sound-btn');
  if (snd) { soundEngine.toggle(snd.dataset.sound); return; }
});

/* Static buttons */
$('#quickAddBtn').addEventListener('click', () => openTaskModal());
$('#heroActionBtn').addEventListener('click', () => openHabitModal());
$('#phoneQuickHabit').addEventListener('click', () => openHabitModal());
$('#addHabitBtn').addEventListener('click', () => openHabitModal());
$('#addTaskBtn').addEventListener('click', () => openTaskModal());
$('#dataBtn').addEventListener('click', openDataModal);

$('#examChip').addEventListener('click', openExamModal);
$('#manageExamsBtn').addEventListener('click', openExamModal);
$('#shareStreakBtn').addEventListener('click', shareStreak);
$('#quickAddConfirm').addEventListener('click', handleQuickAdd);
$('#quickInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); handleQuickAdd(); }
});

$('#googlyBadge').addEventListener('click', () => {
  const html = document.documentElement;
  if (html.dataset.mode === 'dark') html.removeAttribute('data-mode');
  else html.dataset.mode = 'dark';
  if (activeView === 'analytics') renderAnalytics();
});

$('#editNameBtn').addEventListener('click', () => {
  const next = prompt('What should DayFlow call you?', state.settings.name || DEFAULT_NAME);
  if (next === null) return;
  state.settings.name = next.trim().slice(0, 24) || DEFAULT_NAME;
  saveState(); updateHeroMeta(); updatePhoneMockup();
});

$$('#taskFilters .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    taskFilter = chip.dataset.filter;
    renderTasks();
  });
});

$('#timerStartBtn').addEventListener('click', () => {
  if (timer.running) stopTimer(); else startTimer();
});
$('#timerResetBtn').addEventListener('click', resetTimer);
$$('.mode-tab').forEach(tab => {
  tab.addEventListener('click', () => switchMode(tab.dataset.mode));
});

/* Visibility change sync */
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    if (timer.running) {
      timer.remaining = Math.max(0, Math.ceil((timer.endAt - Date.now()) / 1000));
      renderTimer();
    }
    renderActiveView();
  }
});

/* ============================================================
   BOOT
   ============================================================ */
function boot() {
  ensureExams();
  ensureSkipTokens();
  renderTimer();
  setView('dashboard');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}