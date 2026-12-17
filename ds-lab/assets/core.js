/* 刷题台 · 核心：状态、路由、判定、渲染工具（课程差异由 window.CCOURSE 提供） */
window.App = (function () {
  'use strict';

  var C = window.CCOURSE || {};
  var D = window.CDATA || { chapters: [], cheats: [] };
  var LETTERS = 'ABCDEFGH';
  var KEY = C.key || 'c-arena-study-v1';

  var CHAPTERS = (D.chapters || []).slice().sort(function (a, b) { return a.id - b.id; });
  var QMAP = new Map();
  CHAPTERS.forEach(function (ch) {
    (ch.questions || []).forEach(function (q) {
      if (QMAP.has(ch.id + '-' + q.n)) console.warn('重复题号', ch.id + '-' + q.n);
      QMAP.set(ch.id + '-' + q.n, { q: q, ch: ch });
    });
  });

  var TOTAL = CHAPTERS.reduce(function (s, c) { return s + (c.questions || []).length; }, 0);

  /* ---------- 配套 LeetCode 题单 ---------- */
  var LC = (D.leetcode && D.leetcode.chapters) || [];
  var LC_TOTAL = LC.reduce(function (s, g) { return s + (g.items || []).length; }, 0);

  /* ---------- 存储 ---------- */
  var memoryOnly = false;
  (function probe() {
    var k = KEY + '-probe';
    try { window.localStorage.setItem(k, '1'); window.localStorage.removeItem(k); }
    catch (err) { memoryOnly = true; }
  })();

  function defaults() {
    return {
      theme: 'dark',
      records: {},
      wrong: {},
      notes: [],
      exams: [],
      marks: {},
      leetcode: {},
      settings: {
        font: 17,
        instant: true,
        shuffleOpts: false,
        autoNext: false,
        showTimer: true,
        density: 'cozy',
        minDiff: 0
      },
      lastPractice: null,
      lastExam: null
    };
  }

  var state = defaults();
  if (!memoryOnly) {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        Object.keys(state).forEach(function (k) { if (parsed[k] !== undefined) state[k] = parsed[k]; });
        var d = defaults();
        Object.keys(d.settings).forEach(function (k) { if (state.settings[k] === undefined) state.settings[k] = d.settings[k]; });
      }
    } catch (err) { /* 忽略损坏的本地数据 */ }
  }

  function save() {
    if (memoryOnly) return;
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (err) { /* 配额溢出时静默 */ }
  }

  /* ---------- 文本工具 ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* 归一化：全角转半角、去所有空白、小写；保留标点（C 表达式里逗号、括号有意义） */
  function norm(s) {
    return String(s == null ? '' : s)
      .replace(/[！-～]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); })
      .replace(/[\s\u3000]/g, '')
      .toLowerCase();
  }

  /* ---------- 判定 ---------- */
  function blankOk(q, a) {
    var arr = Array.isArray(a) ? a : [a];
    var acc = q.accept || (q.ans ? q.ans.map(function (x) { return [x]; }) : []);
    return acc.map(function (list, i) {
      var v = norm(arr[i]);
      if (!v) return false;
      return list.some(function (x) { return norm(x) === v; });
    });
  }

  function judge(q, a) {
    if (a == null || a === '' || (Array.isArray(a) && !a.some(function (x) { return String(x).trim(); }))) return false;
    if (q.type === 'code') return a === 'ok' || a === true;
    if (q.type === 'blank') {
      var res = blankOk(q, a);
      return res.length > 0 && res.every(Boolean);
    }
    if (q.type === 'multi') {
      if (!Array.isArray(a)) return false;
      return a.slice().sort().join('') === String(q.ans).split('').sort().join('');
    }
    return a === q.ans;
  }

  function answerText(q, a) {
    if (a == null || a === '' || (Array.isArray(a) && !a.some(function (x) { return String(x).trim(); }))) return '未作答';
    if (q.type === 'blank') return (Array.isArray(a) ? a : [a]).map(function (x, i) { return String(x == null ? '' : x).trim() || '（空）'; }).join(' ｜ ');
    if (q.type === 'code') return a === 'ok' ? '自评：写对了' : a === 'half' ? '自评：写了一半' : '自评：没写对';
    if (Array.isArray(a)) return a.slice().sort().join('');
    return String(a);
  }

  function correctText(q) {
    if (q.type === 'blank') return (q.ans || []).join(' ｜ ');
    if (q.type === 'code') return '参考实现';
    return q.ans;
  }

  function typeName(t) {
    return t === 'multi' ? '多选' : t === 'blank' ? '填空' : t === 'code' ? '编程' : '单选';
  }

  function diffHtml(d) {
    d = Number(d) || 1;
    var cls = d <= 2 ? 'diff--easy' : d === 3 ? 'diff--mid' : d === 4 ? 'diff--hard' : 'diff--hell';
    var s = '<span class="diff ' + cls + '" title="难度 ' + d + ' / 5" aria-label="难度 ' + d + ' / 5">';
    for (var i = 1; i <= 5; i++) s += '<i' + (i <= d ? ' class="on"' : '') + '>★</i>';
    return s + '</span>';
  }

  function shuffle(arr, seed) {
    var a = arr.slice();
    var s = seed == null ? Math.random() * 1e9 : seed;
    function rnd() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function fmtScore(v) { return (Math.round(v * 100) / 100).toString(); }

  function clock(sec) {
    sec = Math.max(0, Math.floor(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (h ? h + ':' : '') + pad(m) + ':' + pad(s);
  }

  function dateText(ts) {
    var d = new Date(ts);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  /* ---------- 统计 ---------- */
  function chapterStats(ch) {
    var qs = ch.questions || [];
    var done = 0, right = 0;
    qs.forEach(function (q) {
      var r = state.records[ch.id + '-' + q.n];
      if (r) { done++; if (r.ok) right++; }
    });
    return {
      total: qs.length, done: done, right: right,
      pct: qs.length ? Math.round(done / qs.length * 100) : 0,
      acc: done ? Math.round(right / done * 100) : 0
    };
  }

  function overall() {
    var done = 0, right = 0;
    CHAPTERS.forEach(function (ch) {
      var s = chapterStats(ch);
      done += s.done; right += s.right;
    });
    var lc = lcStats();
    return {
      total: TOTAL, done: done, right: right,
      pct: TOTAL ? Math.round(done / TOTAL * 100) : 0,
      acc: done ? Math.round(right / done * 100) : 0,
      wrong: Object.keys(state.wrong).length,
      notes: state.notes.length,
      exams: state.exams.length,
      lcDone: lc.done, lcTotal: lc.total
    };
  }

  /* LeetCode 题单统计：总数、已 AC、按难度、按章 */
  function lcStats() {
    var out = {
      total: LC_TOTAL, done: 0,
      byDiff: { 1: { total: 0, done: 0 }, 2: { total: 0, done: 0 }, 3: { total: 0, done: 0 } },
      byCh: {}
    };
    LC.forEach(function (g) {
      var d = 0;
      (g.items || []).forEach(function (it) {
        var k = String(it.slug);
        var b = out.byDiff[it.diff] || out.byDiff[1];
        b.total++;
        if (state.leetcode && state.leetcode[k]) { b.done++; d++; out.done++; }
      });
      out.byCh[g.ch] = { total: (g.items || []).length, done: d };
    });
    return out;
  }

  function lcDone(slug) {
    return !!(state.leetcode && state.leetcode[String(slug)]);
  }

  function lcToggle(slug) {
    slug = String(slug);
    if (!state.leetcode) state.leetcode = {};
    var on = !state.leetcode[slug];
    if (on) state.leetcode[slug] = { at: Date.now() };
    else delete state.leetcode[slug];
    save();
    return on;
  }

  /* 按难度统计：{ 1: {total, done, right}, ... } */
  function diffStats() {
    var out = {};
    for (var d = 1; d <= 5; d++) out[d] = { total: 0, done: 0, right: 0 };
    CHAPTERS.forEach(function (ch) {
      (ch.questions || []).forEach(function (q) {
        var d = Math.min(5, Math.max(1, Number(q.diff) || 1));
        out[d].total++;
        var r = state.records[ch.id + '-' + q.n];
        if (r) { out[d].done++; if (r.ok) out[d].right++; }
      });
    });
    return out;
  }

  /* ---------- 提示条 ---------- */
  var toastTimer = null;
  function toast(msg, actionLabel, actionFn) {
    var host = document.getElementById('toast');
    if (!host) return;
    host.innerHTML = '<span class="toast-msg">' + esc(msg) + '</span>' +
      (actionLabel ? '<button class="toast-act" type="button">' + esc(actionLabel) + '</button>' : '');
    host.classList.add('is-on');
    if (actionLabel) {
      host.querySelector('.toast-act').addEventListener('click', function () { actionFn(); hideToast(); });
    }
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(hideToast, actionLabel ? 7000 : 2600);
  }
  function hideToast() {
    var host = document.getElementById('toast');
    if (!host) return;
    host.classList.remove('is-on');
    window.clearTimeout(toastTimer);
  }

  /* ---------- 抽屉 ---------- */
  function drawer(title, html, onMount) {
    var host = document.getElementById('drawer');
    host.innerHTML =
      '<div class="drawer-scrim" data-close></div>' +
      '<aside class="drawer-panel" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
      '<header class="drawer-head"><h3>' + esc(title) + '</h3>' +
      '<button class="icon-btn" type="button" data-close aria-label="关闭">✕</button></header>' +
      '<div class="drawer-body">' + html + '</div></aside>';
    host.classList.add('is-on');
    document.body.classList.add('no-scroll');
    host.querySelectorAll('[data-close]').forEach(function (el) { el.addEventListener('click', closeDrawer); });
    if (onMount) onMount(host);
  }
  function closeDrawer() {
    var host = document.getElementById('drawer');
    host.classList.remove('is-on');
    host.innerHTML = '';
    document.body.classList.remove('no-scroll');
  }

  /* ---------- 路由 ---------- */
  var routes = [];
  var current = { path: '', parts: [], query: {} };

  function addRoute(pattern, handler) { routes.push({ pattern: pattern, handler: handler }); }

  function parseHash() {
    var h = window.location.hash.replace(/^#/, '') || '/';
    var qi = h.indexOf('?');
    var path = qi >= 0 ? h.slice(0, qi) : h;
    var query = {};
    if (qi >= 0) {
      h.slice(qi + 1).split('&').forEach(function (kv) {
        if (!kv) return;
        var p = kv.split('=');
        query[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '');
      });
    }
    if (path.length > 1 && path.slice(-1) === '/') path = path.slice(0, -1);
    return { path: path, parts: path.split('/').filter(Boolean), query: query };
  }

  function nav(to, replace) {
    if (replace) window.location.replace('#' + to);
    else window.location.hash = to;
  }

  function resolve() {
    current = parseHash();
    for (var i = 0; i < routes.length; i++) {
      var segs = routes[i].pattern.split('/').filter(Boolean);
      if (segs.length !== current.parts.length) continue;
      var params = {};
      var ok = true;
      for (var j = 0; j < segs.length; j++) {
        if (segs[j][0] === ':') params[segs[j].slice(1)] = current.parts[j];
        else if (segs[j] !== current.parts[j]) { ok = false; break; }
      }
      if (!ok) continue;
      routes[i].handler(params, current.query);
      return;
    }
    if (current.path !== '/') { nav('/', true); return; }
    document.getElementById('view').innerHTML = '<div class="shell page"><div class="empty"><h2>页面不存在</h2><p><a href="#/">回到总览</a></p></div></div>';
  }

  /* 把页面里的 <script type="text/c"> 代码片段替换为高亮代码块 */
  function enhanceCode(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('script[type="text/c"]').forEach(function (s) {
      var code = s.textContent.replace(/^\n+/, '').replace(/\s+$/, '');
      var title = s.getAttribute('data-title') || '';
      var box = document.createElement('div');
      box.innerHTML = codeBlock(code, title);
      if (box.firstChild) s.parentNode.replaceChild(box.firstChild, s);
    });
  }

  function render(html, opts) {
    var view = document.getElementById('view');
    view.innerHTML = html;
    enhanceCode(view);
    document.documentElement.style.setProperty('--read-size', state.settings.font + 'px');
    view.setAttribute('data-density', state.settings.density);
    if (!opts || !opts.keepScroll) window.scrollTo({ top: 0, behavior: 'instant' });
    if (window.FX) window.FX.afterRender(view);
    syncNav();
  }

  function syncNav() {
    var top = current.parts[0] || 'home';
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-nav') === top);
    });
  }

  /* ---------- 主题 ---------- */
  function applyTheme() {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
    document.documentElement.setAttribute('data-theme', state.theme);
    var btn = document.getElementById('themeBtn');
    if (btn) {
      btn.setAttribute('aria-pressed', state.theme === 'dark' ? 'true' : 'false');
      var lab = btn.querySelector('.theme-label');
      if (lab) lab.textContent = state.theme === 'dark' ? '夜航' : '纸页';
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#0a0b0f' : '#f5f1e8');
  }
  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    save();
    applyTheme();
    if (window.FX) window.FX.themeChanged();
  }

  function download(name, text, mime) {
    var blob = new Blob([text], { type: (mime || 'text/plain') + ';charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* ---------- 行内格式 ---------- */
  function fmt(text) {
    return window.CHL ? window.CHL.fmt(text) : esc(text);
  }
  function codeBlock(code, title) {
    return window.CHL ? window.CHL.block(code, title) : '<pre>' + esc(code) + '</pre>';
  }

  return {
    D: D, CHAPTERS: CHAPTERS, QMAP: QMAP, TOTAL: TOTAL, LETTERS: LETTERS, KEY: KEY,
    state: state, save: save, memoryOnly: memoryOnly,
    esc: esc, norm: norm, judge: judge, blankOk: blankOk,
    answerText: answerText, correctText: correctText, typeName: typeName, diffHtml: diffHtml,
    shuffle: shuffle, clock: clock, pad: pad, fmtScore: fmtScore, dateText: dateText,
    chapterStats: chapterStats, overall: overall, diffStats: diffStats,
    LC: LC, LC_TOTAL: LC_TOTAL, lcStats: lcStats, lcDone: lcDone, lcToggle: lcToggle,
    toast: toast, hideToast: hideToast, drawer: drawer, closeDrawer: closeDrawer,
    addRoute: addRoute, nav: nav, resolve: resolve, render: render, current: function () { return current; },
    applyTheme: applyTheme, toggleTheme: toggleTheme, download: download,
    fmt: fmt, codeBlock: codeBlock, enhanceCode: enhanceCode
  };
})();
