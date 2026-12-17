/* 刷题训练场 + 限时模拟考试 */
(function () {
  'use strict';
  var A = window.App, V = window.Views;
  var ICON_PREV = '<svg class="q-nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
  var ICON_NEXT = '<svg class="q-nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

  function motionOff() { return !window.gsap || window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* 判定结果淡入；答错时题目卡片轻微抖动 */
  function pulseVerdict(ok) {
    if (motionOff()) return;
    var g = window.gsap;
    var v = document.querySelector('#pMain .verdict');
    if (v) g.fromTo(v, { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .34, ease: 'power2.out', clearProps: 'opacity,visibility,transform' });
    if (ok === false) {
      var card = document.querySelector('#pMain .q-card');
      if (card) g.fromTo(card, { x: 0 }, { keyframes: [{ x: -4, duration: .06 }, { x: 4, duration: .06 }, { x: -3, duration: .06 }, { x: 2, duration: .06 }, { x: 0, duration: .06 }], ease: 'none', clearProps: 'transform' });
    }
  }

  /* 成绩页分数滚动 */
  function scoreRoll() {
    if (motionOff()) return;
    var el = document.querySelector('.score-big');
    if (!el) return;
    var end = Number(el.textContent.trim());
    if (isNaN(end)) return;
    var obj = { v: 0 };
    window.gsap.to(obj, {
      v: end, duration: 1.05, ease: 'power3.out',
      onUpdate: function () { el.textContent = Math.round(obj.v); },
      onComplete: function () { el.textContent = end; }
    });
  }

  function settings() { return A.state.settings; }
  function validKey(key) { return A.QMAP.has(key); }
  function emptyAns(a) {
    return a == null || a === '' || (Array.isArray(a) && !a.some(function (x) { return String(x).trim(); }));
  }

  /* ================= 练习 ================= */
  var P = {
    cfg: { chs: new Set(A.CHAPTERS.map(function (c) { return c.id; })), n: 15, order: 'seq', only: 'all', type: 'all', minDiff: 0 },
    seed: 7, pool: [], full: 0, idx: 0, answers: {}, locked: {}, cleared: {}, optOrder: {}, elapsed: 0,
    fixed: null, mounted: false
  };
  var saveTimer = 0;

  function cleanOptOrder(raw) {
    var out = {};
    if (!raw || typeof raw !== 'object') return out;
    Object.keys(raw).forEach(function (k) {
      var e = A.QMAP.get(k);
      if (!e || !Array.isArray(raw[k])) return;
      var n = (e.q.opts || []).length;
      var arr = raw[k].filter(function (x) { return Number.isInteger(x) && x >= 0 && x < n; });
      if (arr.length === n) out[k] = arr;
    });
    return out;
  }

  function saveSession() {
    window.clearTimeout(saveTimer);
    A.state.lastPractice = {
      v: 1, at: Date.now(),
      cfg: {
        chs: Array.from(P.cfg.chs).map(Number), n: P.cfg.n, order: P.cfg.order, only: P.cfg.only,
        type: P.cfg.type, minDiff: P.cfg.minDiff || 0
      },
      fixed: P.fixed ? P.fixed.slice() : null,
      seed: P.seed,
      pool: P.pool.map(function (x) { return x.key; }),
      idx: P.idx,
      answers: JSON.parse(JSON.stringify(P.answers)),
      locked: Object.assign({}, P.locked),
      cleared: Object.assign({}, P.cleared),
      optOrder: P.optOrder,
      elapsed: P.elapsed
    };
    A.save();
  }
  function queueSave() {
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(saveSession, 300);
  }

  function applySaved(saved) {
    if (!saved || saved.v !== 1) return false;
    if (saved.cfg) {
      var ids = Array.isArray(saved.cfg.chs) ? saved.cfg.chs.map(Number).filter(function (id) {
        return A.CHAPTERS.some(function (c) { return c.id === id; });
      }) : [];
      P.cfg.chs = new Set(ids.length ? ids : A.CHAPTERS.map(function (c) { return c.id; }));
      P.cfg.n = Math.max(1, Math.min(999, Number(saved.cfg.n) || 15));
      P.cfg.order = ['seq', 'rand', 'rev'].indexOf(saved.cfg.order) >= 0 ? saved.cfg.order : 'seq';
      P.cfg.only = ['all', 'undone', 'wrong'].indexOf(saved.cfg.only) >= 0 ? saved.cfg.only : 'all';
      P.cfg.type = ['all', 'single', 'multi', 'blank', 'code'].indexOf(saved.cfg.type) >= 0 ? saved.cfg.type : 'all';
      P.cfg.minDiff = Math.max(0, Math.min(5, Number(saved.cfg.minDiff) || 0));
    }
    if (saved.seed) P.seed = saved.seed;
    P.elapsed = Math.max(0, Number(saved.elapsed) || 0);
    P.answers = {}; P.locked = {}; P.cleared = {}; P.optOrder = cleanOptOrder(saved.optOrder);
    if (saved.answers && typeof saved.answers === 'object') {
      Object.keys(saved.answers).forEach(function (k) {
        if (validKey(k)) P.answers[k] = saved.answers[k];
      });
    }
    if (saved.locked && typeof saved.locked === 'object') {
      Object.keys(saved.locked).forEach(function (k) { if (validKey(k) && saved.locked[k]) P.locked[k] = true; });
    }
    if (saved.cleared && typeof saved.cleared === 'object') {
      Object.keys(saved.cleared).forEach(function (k) { if (validKey(k) && saved.cleared[k]) P.cleared[k] = true; });
    }
    P.fixed = Array.isArray(saved.fixed) ? saved.fixed.filter(validKey) : null;
    return true;
  }

  function restorePool(saved) {
    if (!Array.isArray(saved.pool) || !saved.pool.length) return false;
    var items = saved.pool.map(function (k) { var e = A.QMAP.get(k); return e ? { key: k, q: e.q, ch: e.ch } : null; }).filter(Boolean);
    if (!items.length) return false;
    P.pool = items;
    P.idx = Math.max(0, Math.min(Number(saved.idx) || 0, items.length - 1));
    P.full = Math.max(items.length, countFull());
    return true;
  }

  function countFull() {
    var n = 0;
    A.CHAPTERS.forEach(function (ch) {
      if (!P.cfg.chs.has(ch.id)) return;
      (ch.questions || []).forEach(function (q) {
        if (P.cfg.type !== 'all' && q.type !== P.cfg.type) return;
        if ((Number(q.diff) || 3) < (P.cfg.minDiff || 0)) return;
        if (P.cfg.only === 'undone' && A.state.records[ch.id + '-' + q.n]) return;
        if (P.cfg.only === 'wrong' && !A.state.wrong[ch.id + '-' + q.n]) return;
        n++;
      });
    });
    return n;
  }

  function rebuild(keepIndex) {
    var items = [];
    A.CHAPTERS.forEach(function (ch) {
      if (!P.cfg.chs.has(ch.id)) return;
      (ch.questions || []).forEach(function (q) {
        var key = ch.id + '-' + q.n;
        if (P.cfg.type !== 'all' && q.type !== P.cfg.type) return;
        if ((Number(q.diff) || 3) < (P.cfg.minDiff || 0)) return;
        if (P.cfg.only === 'undone' && A.state.records[key]) return;
        if (P.cfg.only === 'wrong' && !A.state.wrong[key]) return;
        items.push({ key: key, q: q, ch: ch });
      });
    });
    P.full = items.length;
    if (P.cfg.order === 'rand') items = A.shuffle(items, P.seed);
    else if (P.cfg.order === 'rev') items.reverse();
    var limit = P.fixed ? P.fixed.length : Math.min(P.cfg.n, items.length);
    if (P.fixed) {
      items = P.fixed.map(function (k) { var e = A.QMAP.get(k); return e ? { key: k, q: e.q, ch: e.ch } : null; }).filter(Boolean);
    } else {
      items = items.slice(0, Math.max(1, limit));
    }
    P.pool = items;
    if (!keepIndex) P.idx = 0;
    P.idx = Math.max(0, Math.min(P.idx, Math.max(0, P.pool.length - 1)));
    if (!settings().shuffleOpts) {
      Object.keys(P.optOrder).forEach(function (k) {
        if (P.pool.every(function (x) { return x.key !== k; })) delete P.optOrder[k];
      });
    }
  }

  function practice(params, query) {
    query = query || {};
    var saved = A.state.lastPractice;
    var restored = false, keepPool = false;
    var fromQuery = !!(query.keys || query.ch || query.diff);
    if (saved && applySaved(saved)) {
      restored = true;
      keepPool = !fromQuery && restorePool(saved);
    }
    if (query.diff) P.cfg.minDiff = Math.max(0, Math.min(5, Number(query.diff) || 0));
    if (query.keys) {
      P.fixed = query.keys.split(',').map(function (s) { return s.trim(); }).filter(validKey);
      if (!P.fixed.length) P.fixed = null;
    } else {
      if (!keepPool) P.fixed = null;
      if (query.ch) {
        P.cfg.chs = new Set(query.ch.split(',').map(Number).filter(function (id) {
          return A.CHAPTERS.some(function (c) { return c.id === id; });
        }));
        if (!P.cfg.chs.size) P.cfg.chs = new Set(A.CHAPTERS.map(function (c) { return c.id; }));
        P.cfg.n = 999;
        P.cfg.only = 'all'; P.cfg.type = 'all';
      }
    }
    if (!keepPool) rebuild(false);
    P.mounted = true;
    var doneCount = P.pool.filter(function (x) { return P.locked[x.key]; }).length;
    var html = '<div class="shell page"><div class="page-head rv">' +
      '<div class="page-kicker">PRACTICE</div><h1 class="page-title">刷题<em>训练场</em></h1>' +
      '<p class="page-sub">右侧控制区随时可调，改动立刻生效；本组题目、作答与当前位置自动记在本机。键盘 1–8 或 A–H 选项，Enter 提交或下一题，左右方向键翻题，/ 搜索。</p></div>' +
      (P.fixed ? '<div class="notice">当前练习的是指定的 ' + P.fixed.length + ' 道题。<button class="btn btn--sm" type="button" id="pFree" style="margin-left:.6rem">返回自由组卷</button></div>' : '') +
      '<div class="practice-layout"><div id="pMain"></div><aside class="rail" id="pRail"></aside></div></div>';
    A.render(html);
    paintRail();
    paintQuestion();
    saveSession();
    if (restored && !fromQuery && (doneCount > 0 || P.idx > 0)) {
      A.toast('已恢复上次练习：第 ' + (P.idx + 1) + ' 题，已完成 ' + doneCount + ' / ' + P.pool.length);
    }
    var free = document.getElementById('pFree');
    if (free) free.addEventListener('click', function () {
      P.fixed = null;
      P.cfg.chs = new Set(A.CHAPTERS.map(function (c) { return c.id; }));
      P.cfg.n = 15; P.cfg.only = 'all'; P.cfg.type = 'all'; P.cfg.minDiff = 0;
      P.idx = 0;
      rebuild(false); saveSession(); A.nav('/practice');
    });
  }

  function seg(id, items, cur) {
    return '<div class="seg" id="' + id + '">' + items.map(function (x) {
      return '<button type="button" data-v="' + x[0] + '"' + (String(cur) === String(x[0]) ? ' class="is-on"' : '') + '>' + x[1] + '</button>';
    }).join('') + '</div>';
  }

  function railHtml() {
    var st = settings();
    var maxN = Math.max(1, P.full);
    var doneCount = P.pool.filter(function (x) { return P.locked[x.key]; }).length;
    var rightCount = P.pool.filter(function (x) { return P.locked[x.key] && A.state.records[x.key] && A.state.records[x.key].ok; }).length;
    return '<div class="rail-head"><h3>练习控制</h3><span class="rail-live"><i></i>LIVE</span></div>' +
      '<div class="ctrl"><div class="ctrl-label"><span>章节范围</span><span class="ctrl-val">' + P.cfg.chs.size + '/' + A.CHAPTERS.length + '</span></div>' +
      '<div class="chips" id="cCh">' + A.CHAPTERS.map(function (c) {
        return '<button class="chip' + (P.cfg.chs.has(c.id) ? ' is-on' : '') + '" type="button" data-ch="' + c.id + '" style="--hue:' + c.hue + '" title="' + A.esc(c.title) + '">' + c.id + '</button>';
      }).join('') + '<button class="chip' + (P.cfg.chs.size === A.CHAPTERS.length ? ' is-on' : '') + '" type="button" data-ch="all">全部</button></div></div>' +

      '<div class="ctrl"><div class="ctrl-label"><span>本组题量</span><span class="ctrl-val">' + P.pool.length + ' / ' + maxN + '</span></div>' +
      '<input type="range" id="cN" min="1" max="' + maxN + '" value="' + Math.min(P.cfg.n, maxN) + '"></div>' +

      '<div class="ctrl"><div class="ctrl-label"><span>出题顺序</span></div>' +
      seg('cOrder', [['seq', '顺序'], ['rand', '随机'], ['rev', '倒序']], P.cfg.order) + '</div>' +

      '<div class="ctrl"><div class="ctrl-label"><span>题目范围</span></div>' +
      seg('cOnly', [['all', '全部'], ['undone', '未做'], ['wrong', '错题']], P.cfg.only) + '</div>' +

      '<div class="ctrl"><div class="ctrl-label"><span>题型</span></div>' +
      seg('cType', [['all', '全部'], ['single', '单选'], ['multi', '多选'], ['blank', '填空'], ['code', '编程']], P.cfg.type) + '</div>' +

      '<div class="ctrl"><div class="ctrl-label"><span>难度下限</span><span class="ctrl-val">' + (P.cfg.minDiff ? '≥ ' + P.cfg.minDiff + '★' : '全部') + '</span></div>' +
      seg('cDiff', [[0, '全部'], [3, '≥3★'], [4, '≥4★'], [5, '5★']], P.cfg.minDiff) + '</div>' +

      '<div class="ctrl"><div class="ctrl-label"><span>正文字号</span><span class="ctrl-val">' + st.font + 'px</span></div>' +
      '<input type="range" id="cFont" min="14" max="24" step="1" value="' + st.font + '"></div>' +

      '<div class="ctrl"><div class="ctrl-label"><span>排版密度</span></div>' +
      seg('cDensity', [['cozy', '舒适'], ['compact', '紧凑']], st.density) + '</div>' +

      '<div class="ctrl"><label class="switch"><span>即时判定与解析</span><input type="checkbox" id="cInstant"' + (st.instant ? ' checked' : '') + '><span class="track"></span></label></div>' +
      '<div class="ctrl"><label class="switch"><span>打乱选项顺序</span><input type="checkbox" id="cShuffle"' + (st.shuffleOpts ? ' checked' : '') + '><span class="track"></span></label></div>' +
      '<div class="ctrl"><label class="switch"><span>答对自动下一题</span><input type="checkbox" id="cAuto"' + (st.autoNext ? ' checked' : '') + '><span class="track"></span></label></div>' +
      '<div class="ctrl"><label class="switch"><span>显示用时</span><input type="checkbox" id="cTimer"' + (st.showTimer ? ' checked' : '') + '><span class="track"></span></label></div>' +

      '<div class="ctrl"><div class="ctrl-label"><span>本组进度</span><span class="ctrl-val">' + doneCount + '/' + P.pool.length + '</span></div>' +
      '<div class="bar" style="--hue:var(--ok)"><i style="width:' + (P.pool.length ? doneCount / P.pool.length * 100 : 0) + '%"></i></div>' +
      '<div class="ch-foot"><span>答对 ' + rightCount + '</span><span data-clock="practice">' + (st.showTimer ? A.clock(P.elapsed) : '计时关闭') + '</span></div></div>' +

      '<div class="ctrl"><div class="ctrl-label"><span>答题卡</span></div><div class="sheet" id="pSheet">' +
      P.pool.map(function (x, i) {
        var r = A.state.records[x.key];
        var stateText = '未做';
        var cls = i === P.idx ? 'is-cur' : '';
        if (P.locked[x.key]) {
          stateText = r && r.ok ? '已答对' : '已答错';
          cls += r ? (r.ok ? ' is-right' : ' is-wrong') : ' is-done';
        } else if (!emptyAns(P.answers[x.key])) {
          stateText = '已填写未提交';
          cls += ' is-done';
        }
        return '<button type="button" class="' + cls + '" data-go="' + i + '" aria-label="第' + (i + 1) + '题，' + stateText + '">' + (i + 1) + '</button>';
      }).join('') + '</div></div>' +

      '<div class="rail-actions">' +
      '<button class="btn btn--sm" type="button" id="aReshuffle">重新组卷</button>' +
      '<button class="btn btn--sm" type="button" id="aRandom">随机一题</button>' +
      '<button class="btn btn--sm" type="button" id="aExport">导出本组</button>' +
      '<button class="btn btn--sm btn--danger" type="button" id="aClear">清空作答</button>' +
      '<a class="btn btn--sm btn--primary btn--wide" href="#/exam">进入模拟考试</a>' +
      '</div>';
  }

  function paintRail() {
    var host = document.getElementById('pRail');
    if (!host) return;
    host.innerHTML = railHtml();
    bindRail(host);
  }

  function bindRail(host) {
    var st = settings();
    host.querySelector('#cCh').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var v = b.getAttribute('data-ch');
      var jumpCh = 0;
      if (v === 'all') {
        P.cfg.chs = new Set(A.CHAPTERS.map(function (c) { return c.id; }));
      } else {
        var id = Number(v);
        if (P.cfg.chs.has(id)) {
          if (P.cfg.chs.size > 1) P.cfg.chs.delete(id);
          else { A.toast('至少保留一个章节'); return; }
        } else {
          P.cfg.chs.add(id);
          jumpCh = id;
        }
      }
      P.fixed = null;
      rebuild(false);
      if (jumpCh) {
        var pos = P.pool.findIndex(function (item) { return item.ch.id === jumpCh; });
        if (pos >= 0) P.idx = pos;
      }
      saveSession(); paintRail(); paintQuestion();
    });
    host.querySelector('#cN').addEventListener('input', function () {
      P.cfg.n = Number(this.value); P.fixed = null; rebuild(true);
      saveSession(); paintRail(); paintQuestion();
    });
    [['cOrder', 'order'], ['cOnly', 'only'], ['cType', 'type']].forEach(function (pair) {
      host.querySelector('#' + pair[0]).addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        P.cfg[pair[1]] = b.getAttribute('data-v'); P.fixed = null; rebuild(false);
        saveSession(); paintRail(); paintQuestion();
      });
    });
    host.querySelector('#cDiff').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      P.cfg.minDiff = Number(b.getAttribute('data-v')) || 0; P.fixed = null; rebuild(false);
      saveSession(); paintRail(); paintQuestion();
    });
    host.querySelector('#cDensity').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      st.density = b.getAttribute('data-v'); A.save();
      document.getElementById('view').setAttribute('data-density', st.density);
      this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('is-on', x === b); });
    });
    host.querySelector('#cFont').addEventListener('input', function () {
      st.font = Number(this.value);
      document.documentElement.style.setProperty('--read-size', st.font + 'px');
      this.previousElementSibling.querySelector('.ctrl-val').textContent = st.font + 'px';
      A.save();
    });
    [['cInstant', 'instant'], ['cShuffle', 'shuffleOpts'], ['cAuto', 'autoNext'], ['cTimer', 'showTimer']].forEach(function (pair) {
      host.querySelector('#' + pair[0]).addEventListener('change', function () {
        st[pair[1]] = this.checked; A.save();
        if (pair[1] === 'shuffleOpts') rebuild(true);
        saveSession(); paintRail(); paintQuestion();
      });
    });
    host.querySelector('#pSheet').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      P.idx = Number(b.getAttribute('data-go')); saveSession(); paintRail(); paintQuestion();
    });
    host.querySelector('#aReshuffle').addEventListener('click', function () {
      P.seed = Math.floor(Math.random() * 1e6) + 1;
      P.optOrder = {}; P.idx = 0; P.elapsed = 0; P.fixed = null;
      rebuild(false); saveSession(); paintRail(); paintQuestion();
      A.toast('已重新组卷，作答记录保留');
    });
    host.querySelector('#aRandom').addEventListener('click', function () {
      if (!P.pool.length) { A.toast('当前筛选没有题目'); return; }
      P.idx = Math.floor(Math.random() * P.pool.length); saveSession(); paintRail(); paintQuestion();
    });
    host.querySelector('#aExport').addEventListener('click', exportSet);
    host.querySelector('#aClear').addEventListener('click', function () {
      var backupA = JSON.parse(JSON.stringify(P.answers)), backupL = Object.assign({}, P.locked), backupC = Object.assign({}, P.cleared), backupE = P.elapsed;
      P.pool.forEach(function (x) {
        delete P.answers[x.key]; delete P.locked[x.key]; P.cleared[x.key] = true;
      });
      P.elapsed = 0;
      saveSession(); paintRail(); paintQuestion();
      A.toast('已清空本组作答', '撤销', function () {
        P.answers = backupA; P.locked = backupL; P.cleared = backupC; P.elapsed = backupE;
        saveSession(); paintRail(); paintQuestion();
      });
    });
  }

  function exportSet() {
    if (!P.pool.length) { A.toast('当前没有题目可导出'); return; }
    var CC = window.CCOURSE || {};
    var text = '# ' + (CC.examExportTitle || '练习卷') + ' · ' + A.dateText(Date.now()) + '\n\n' + P.pool.map(function (x, i) {
      var q = x.q;
      var body = '## ' + (i + 1) + '. （第 ' + x.ch.id + ' 章 第 ' + q.n + ' 题 · ' + A.typeName(q.type) + ' · 难度 ' + (q.diff || 3) + '★）\n\n' + q.stem + '\n\n';
      if (q.code) body += '```c\n' + q.code + '\n```\n\n';
      if (q.type === 'single' || q.type === 'multi') body += q.opts.map(function (o, j) { return A.LETTERS[j] + '. ' + o; }).join('\n') + '\n\n';
      body += '**答案：' + A.correctText(q) + '**\n\n' + String(q.why || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim() + '\n';
      if (q.type === 'code' && q.solution) body += '\n```c\n' + q.solution + '\n```\n';
      return body;
    }).join('\n---\n\n');
    A.download(CC.examExportFile || '练习卷.md', text, 'text/markdown');
    A.toast('已导出 ' + P.pool.length + ' 道题');
  }

  /* ---------- 题目渲染 ---------- */
  function choiceBody(q, order, picked, locked) {
    return '<div class="opts" id="qOpts">' + order.map(function (oi, pos) {
      var L = A.LETTERS[oi];
      var isPicked = q.type === 'multi' ? (Array.isArray(picked) && picked.indexOf(L) >= 0) : picked === L;
      var cls = 'opt';
      if (locked) {
        if (String(q.ans).indexOf(L) >= 0) cls += ' is-right';
        else if (isPicked) cls += ' is-wrong';
      } else if (isPicked) cls += ' is-picked';
      return '<button class="' + cls + '" type="button" data-l="' + L + '"' + (locked ? ' disabled' : '') + '>' +
        '<span class="opt-key">' + A.LETTERS[pos] + '</span><span>' + A.fmt(q.opts[oi]) +
        (locked && String(q.ans).indexOf(L) >= 0 ? '<span class="opt-flag good">正确答案</span>' : '') +
        (locked && isPicked && String(q.ans).indexOf(L) < 0 ? '<span class="opt-flag bad">你的选择</span>' : '') +
        '</span></button>';
    }).join('') + '</div>';
  }

  function blanksBody(q, locked, rec, picked) {
    var n = Math.max((q.accept && q.accept.length) || (q.ans && q.ans.length) || 1, 1);
    var arr = Array.isArray(picked) ? picked : (picked ? [picked] : []);
    var flags = locked && rec ? A.blankOk(q, arr) : [];
    var acc = q.accept || (q.ans || []).map(function (x) { return [x]; });
    var html = '<div class="blanks" id="qBlanks">';
    for (var i = 0; i < n; i++) {
      var val = arr[i] == null ? '' : String(arr[i]);
      var cls = 'blank-item';
      var flag = '';
      if (locked && rec) {
        var ok = flags[i];
        cls += ok ? ' is-right' : ' is-wrong';
        flag = ok ? '<span class="opt-flag good">✓</span>' :
          '<span class="blank-fix">→ ' + A.esc((acc[i] || [])[0] || '') + '</span>';
      }
      html += '<div class="' + cls + '"><span class="blank-tag">' + (n > 1 ? '空 ' + (i + 1) : '答案') + '</span>' +
        '<input class="blank-input" data-b="' + i + '" type="text" aria-label="第' + (i + 1) + '空" value="' + A.esc(val) + '"' +
        (locked ? ' disabled' : ' placeholder="' + (n > 1 ? '第 ' + (i + 1) + ' 空的答案，Enter 提交' : '输入答案，Enter 提交') + '"') + '>' + flag + '</div>';
    }
    return html + '</div>';
  }

  function codeBody(q, locked, rec, x) {
    var self = rec && rec.a;
    var html = '<div class="code-q">' +
      '<div class="code-q-bar">' +
      '<button class="btn btn--sm" type="button" id="qHint">思路提示</button>' +
      '<button class="btn btn--sm" type="button" id="qSol">查看参考实现</button>' +
      (locked ? '' :
        '<button class="btn btn--sm btn--primary" type="button" id="qSelfOk">我写对了</button>' +
        '<button class="btn btn--sm" type="button" id="qSelfNo">没写对</button>') +
      '</div>' +
      '<div class="code-q-tip" id="qHintBox" hidden><b>思路：</b>' + A.fmt(q.hint || '') + '</div>' +
      '<div class="sol-wrap" id="qSolBox" hidden>' + A.codeBlock(q.solution || '', '参考实现') +
      (q.keypoints && q.keypoints.length ? '<ul class="kp-list">' + q.keypoints.map(function (k) { return '<li>' + A.fmt(k) + '</li>'; }).join('') + '</ul>' : '') +
      '</div>' +
      (locked ? '<p class="code-q-tip" style="border-style:solid">' + (self === 'ok' ? '<b>自评：写对了。</b>对照参考实现检查边界条件与类型。' : '<b>自评：没写对。</b>看一遍参考实现，过几天再重做一次。') + '</p>' : '') +
      '</div>';
    return html;
  }

  function verdictHtml(q, ch, rec, x) {
    if (!rec) return '';
    var body = String(q.why || '');
    var selfNote = q.type === 'code' ? (rec.a === 'ok' ? '自评写对' : '自评没写对') : '';
    return '<div class="verdict ' + (rec.ok ? 'verdict--ok' : 'verdict--no') + '">' +
      '<div class="verdict-head"><span class="tag">' + (rec.ok ? '答对' : '答错') + '</span>' +
      '正确答案 ' + A.esc(A.correctText(q)) + ' · 你的答案 ' + A.esc(A.answerText(q, rec.a)) + (selfNote ? '' : '') + '</div>' +
      '<div class="verdict-body">' + body + '</div>' +
      '<div class="verdict-meta"><span class="pill pill--hue">' + A.esc(q.point || '') + '</span>' +
      A.diffHtml(q.diff) +
      '<span class="pill">' + A.typeName(q.type) + '</span>' +
      (q.output ? '<span class="pill">输出：' + A.esc(q.output) + '</span>' : '') + '</div></div>';
  }

  function questionBar(x, locked) {
    var q = x.q;
    var needSubmit = q.type === 'blank' || q.type === 'multi' || (q.type === 'single' && !settings().instant);
    return '<div class="q-bar"><div class="q-bar-main">' +
      (locked ? '<button class="btn btn--sm" type="button" id="qRetry">重做本题</button>' :
        (q.type === 'code' ? '' : (needSubmit ? '<button class="btn btn--sm btn--primary" type="button" id="qSubmit">提交答案</button>' : '') +
          '<button class="btn btn--sm" type="button" id="qReveal">显示答案</button>')) +
      '</div><div class="q-bar-nav">' +
      '<button class="btn btn--sm q-nav-btn" type="button" id="qPrev"' + (P.idx === 0 ? ' disabled' : '') + '>' + ICON_PREV + '<span>上一题</span></button>' +
      '<button class="btn btn--sm q-nav-btn" type="button" id="qNext"' + (P.idx >= P.pool.length - 1 ? ' disabled' : '') + '><span>下一题</span>' + ICON_NEXT + '</button>' +
      '<span class="q-progress">' + (P.idx + 1) + ' / ' + P.pool.length + '</span>' +
      '</div></div>';
  }

  function paintQuestion() {
    var host = document.getElementById('pMain');
    if (!host) return;
    if (!P.pool.length) {
      host.innerHTML = '<div class="empty"><h3>当前筛选没有题目</h3><p>放宽章节范围、难度下限或题型，再试一次。错题范围为空说明错题本里没有符合的题。</p>' +
        '<button class="btn btn--primary" type="button" id="pReset">恢复默认筛选</button></div>';
      host.querySelector('#pReset').addEventListener('click', function () {
        P.cfg.chs = new Set(A.CHAPTERS.map(function (c) { return c.id; }));
        P.cfg.type = 'all'; P.cfg.only = 'all'; P.cfg.order = 'seq'; P.cfg.minDiff = 0; P.cfg.n = 15; P.fixed = null;
        rebuild(false); saveSession(); paintRail(); paintQuestion();
      });
      return;
    }
    var x = P.pool[P.idx], q = x.q, ch = x.ch;
    var key = x.key;
    var locked = !!P.locked[key];
    var picked = P.answers[key];
    var rec = A.state.records[key];
    var order = P.optOrder[key] || (q.opts ? q.opts.map(function (_, i) { return i; }) : []);

    var body;
    if (q.type === 'blank') body = blanksBody(q, locked, rec, picked);
    else if (q.type === 'code') body = codeBody(q, locked, rec, x);
    else body = choiceBody(q, order, picked, locked);

    var allDone = P.pool.every(function (p) { return P.locked[p.key]; });
    var summary = '';
    if (allDone) {
      var right = P.pool.filter(function (p) { return A.state.records[p.key] && A.state.records[p.key].ok; }).length;
      summary = '<div class="verdict verdict--ok" style="margin-top:1rem"><div class="verdict-head"><span class="tag">本组完成</span>' +
        right + ' / ' + P.pool.length + ' 题答对，正确率 ' + Math.round(right / P.pool.length * 100) + '%</div>' +
        '<div class="q-actions"><button class="btn btn--sm btn--primary" type="button" id="qAgain">再来一组</button>' +
        '<a class="btn btn--sm" href="#/wrong">去看错题本</a><a class="btn btn--sm" href="#/exam">试试限时模考</a></div></div>';
    }

    host.innerHTML = '<article class="q-card" style="--hue:' + ch.hue + '">' +
      '<div class="q-head"><span class="q-no">' + String(P.idx + 1).padStart(2, '0') + '</span>' +
      '<span class="pill pill--hue">第 ' + ch.id + ' 章 ' + A.esc(ch.title) + '</span>' +
      '<span class="pill">原题 ' + ch.id + '-' + q.n + '</span>' +
      '<span class="pill">' + A.typeName(q.type) + '</span>' +
      A.diffHtml(q.diff) +
      (A.state.wrong[key] ? '<span class="pill pill--danger">错题本</span>' : '') +
      '<div class="q-tools">' +
      '<button class="q-tool" type="button" id="qNote">记笔记</button>' +
      '<a class="q-tool" href="#/chapter/' + ch.id + '">看考点</a>' +
      '</div></div>' +
      '<p class="q-stem">' + A.fmt(q.stem) + '</p>' +
      (q.code ? A.codeBlock(q.code, '第 ' + ch.id + ' 章 · 第 ' + q.n + ' 题') : '') +
      body + verdictHtml(q, ch, rec, x) + questionBar(x, locked) + summary + '</article>';

    bindQuestion(host, x, order);
    if (window.FX) window.FX.afterRender(host);
  }

  function bindQuestion(host, x, order) {
    var q = x.q, key = x.key;
    var opts = host.querySelector('#qOpts');
    if (opts) {
      opts.addEventListener('click', function (e) {
        var b = e.target.closest('.opt'); if (!b || b.disabled) return;
        pick(x, b.getAttribute('data-l'), order);
      });
    }
    var blanks = host.querySelector('#qBlanks');
    if (blanks) {
      var inputs = Array.prototype.slice.call(blanks.querySelectorAll('.blank-input'));
      function syncAns() {
        P.answers[key] = inputs.map(function (inp) { return inp.value; });
        delete P.cleared[key];
        queueSave();
      }
      inputs.forEach(function (inp, i) {
        inp.addEventListener('input', function () { syncAns(); });
        inp.addEventListener('keydown', function (e) {
          if (e.key !== 'Enter') return;
          e.preventDefault();
          if (i < inputs.length - 1) { inputs[i + 1].focus(); return; }
          commit(x);
        });
      });
      if (inputs.length && !P.locked[key]) {
        var cur = Array.isArray(P.answers[key]) ? P.answers[key] : [];
        if (inputs.every(function (inp) { return !inp.value; })) inputs[0].focus();
        void cur;
      }
    }
    var sub = host.querySelector('#qSubmit');
    if (sub) sub.addEventListener('click', function () { commit(x); });
    var reveal = host.querySelector('#qReveal');
    if (reveal) reveal.addEventListener('click', function () { revealAnswer(x); });
    var prev = host.querySelector('#qPrev');
    if (prev) prev.addEventListener('click', function () { go(-1); });
    var next = host.querySelector('#qNext');
    if (next) next.addEventListener('click', function () { go(1); });
    var retry = host.querySelector('#qRetry');
    if (retry) retry.addEventListener('click', function () {
      delete P.locked[key]; delete P.answers[key]; P.cleared[key] = true;
      saveSession(); paintRail(); paintQuestion();
    });
    var note = host.querySelector('#qNote');
    if (note) note.addEventListener('click', function () {
      V.noteEditor(null, {
        ch: x.ch.id,
        title: '第' + x.ch.id + '章 第' + q.n + '题 · ' + (q.point || ''),
        body: '题目：' + q.stem + '\n正确答案：' + A.correctText(q) + '\n我的理解：'
      });
    });
    /* 编程题 */
    var hintBtn = host.querySelector('#qHint');
    if (hintBtn) hintBtn.addEventListener('click', function () {
      var box = host.querySelector('#qHintBox');
      box.hidden = !box.hidden;
      hintBtn.textContent = box.hidden ? '思路提示' : '收起提示';
    });
    var solBtn = host.querySelector('#qSol');
    if (solBtn) solBtn.addEventListener('click', function () {
      var box = host.querySelector('#qSolBox');
      box.hidden = !box.hidden;
      solBtn.textContent = box.hidden ? '查看参考实现' : '收起参考实现';
    });
    var sok = host.querySelector('#qSelfOk');
    if (sok) sok.addEventListener('click', function () { P.answers[key] = 'ok'; commit(x); });
    var sno = host.querySelector('#qSelfNo');
    if (sno) sno.addEventListener('click', function () { P.answers[key] = 'no'; commit(x); });
    var again = host.querySelector('#qAgain');
    if (again) again.addEventListener('click', function () {
      P.seed = Math.floor(Math.random() * 1e6) + 1;
      P.pool.forEach(function (item) { delete P.answers[item.key]; delete P.locked[item.key]; P.cleared[item.key] = true; });
      P.elapsed = 0; P.idx = 0;
      rebuild(false); saveSession(); paintRail(); paintQuestion();
    });
  }

  function pick(x, letter, order) {
    var q = x.q, key = x.key;
    delete P.cleared[key];
    if (q.type === 'multi') {
      var cur = Array.isArray(P.answers[key]) ? P.answers[key].slice() : [];
      var i = cur.indexOf(letter);
      if (i >= 0) cur.splice(i, 1); else cur.push(letter);
      P.answers[key] = cur;
      queueSave(); paintQuestion(); paintRail();
      return;
    }
    P.answers[key] = letter;
    if (settings().instant) commit(x);
    else { queueSave(); paintQuestion(); paintRail(); }
  }

  function commit(x) {
    var q = x.q, key = x.key;
    var a = P.answers[key];
    if (emptyAns(a)) {
      A.toast(q.type === 'blank' ? '先填写答案' : q.type === 'code' ? '先自评是否写对' : '先选择答案');
      return;
    }
    var ok = A.judge(q, a);
    P.locked[key] = true;
    delete P.cleared[key];
    var prev = A.state.records[key];
    A.state.records[key] = { a: a, ok: ok, at: Date.now(), tries: (prev ? prev.tries : 0) + 1 };
    var removedWrong = false;
    if (!ok) {
      var w = A.state.wrong[key];
      A.state.wrong[key] = { times: (w ? w.times : 0) + 1, last: Date.now() };
    } else if (A.state.wrong[key]) {
      removedWrong = true;
      delete A.state.wrong[key];
    }
    saveSession();
    V.syncBadge();
    paintRail(); paintQuestion();
    pulseVerdict(ok);
    if (removedWrong) A.toast('答对了，已从错题本移出');
    if (ok && settings().autoNext && P.idx < P.pool.length - 1) {
      window.setTimeout(function () { if (P.mounted) go(1); }, 700);
    }
  }

  function revealAnswer(x) {
    var key = x.key;
    if (P.locked[key]) return;
    var prev = {
      a: P.answers[key], locked: !!P.locked[key], cleared: !!P.cleared[key],
      rec: A.state.records[key], wrong: A.state.wrong[key]
    };
    P.answers[key] = '';
    P.locked[key] = true;
    delete P.cleared[key];
    var r = A.state.records[key];
    A.state.records[key] = { a: '', ok: false, at: Date.now(), tries: (r ? r.tries : 0) + 1 };
    var w = A.state.wrong[key];
    A.state.wrong[key] = { times: (w ? w.times : 0) + 1, last: Date.now() };
    saveSession();
    V.syncBadge();
    paintRail(); paintQuestion();
    pulseVerdict(null);
    A.toast('已显示本题答案，并记入错题本', '撤销', function () {
      if (prev.rec) A.state.records[key] = prev.rec; else delete A.state.records[key];
      if (prev.wrong) A.state.wrong[key] = prev.wrong; else delete A.state.wrong[key];
      if (prev.a === undefined) delete P.answers[key]; else P.answers[key] = prev.a;
      if (prev.locked) P.locked[key] = true; else delete P.locked[key];
      if (prev.cleared) P.cleared[key] = true; else delete P.cleared[key];
      saveSession(); V.syncBadge(); paintRail(); paintQuestion();
    });
  }

  function go(d) {
    var n = P.idx + d;
    if (n < 0 || n >= P.pool.length) return;
    P.idx = n; saveSession(); paintRail(); paintQuestion();
    var card = document.querySelector('.q-card');
    if (card) {
      var top = card.getBoundingClientRect().top + window.scrollY - 84;
      if (window.scrollY > top + 40 || window.scrollY < top - 200) window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  function keyHandler(e) {
    if (!P.mounted) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    var se = document.getElementById('search'), dr = document.getElementById('drawer');
    if ((se && se.classList.contains('is-on')) || (dr && dr.classList.contains('is-on'))) return;
    if (!P.pool.length) return;
    var x = P.pool[P.idx];
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); return; }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (P.locked[x.key]) go(1); else commit(x);
      return;
    }
    if (x.q.type === 'blank' || x.q.type === 'code' || P.locked[x.key]) return;
    var order = P.optOrder[x.key] || x.q.opts.map(function (_, i) { return i; });
    var pos = -1;
    if (/^[1-8]$/.test(e.key)) pos = Number(e.key) - 1;
    else if (/^[a-hA-H]$/.test(e.key)) pos = A.LETTERS.indexOf(e.key.toUpperCase());
    if (pos >= 0 && pos < order.length) { e.preventDefault(); pick(x, A.LETTERS[order[pos]], order); }
  }

  /* ================= 模拟考试 ================= */
  var E = {
    cfg: { chs: new Set(A.CHAPTERS.map(function (c) { return c.id; })), n: 30, min: 120, pass: 60, shuffleOpts: false, review: true },
    active: null, remain: 0, phase: 'config', result: null, seed: 7
  };
  var examSaveTimer = 0;

  function examCfgSnapshot() {
    return {
      chs: Array.from(E.cfg.chs).map(Number).sort(function (a, b) { return a - b; }),
      n: E.cfg.n, min: E.cfg.min, pass: E.cfg.pass,
      shuffleOpts: !!E.cfg.shuffleOpts, review: !!E.cfg.review
    };
  }
  function applyExamCfg(raw) {
    if (!raw || typeof raw !== 'object') return;
    var ids = Array.isArray(raw.chs) ? raw.chs.map(Number).filter(function (id) {
      return A.CHAPTERS.some(function (c) { return c.id === id; });
    }) : [];
    if (ids.length) E.cfg.chs = new Set(ids);
    E.cfg.n = Math.max(1, Math.min(999, Number(raw.n) || E.cfg.n));
    E.cfg.min = Math.max(5, Math.min(180, Number(raw.min) || E.cfg.min));
    E.cfg.pass = Math.max(50, Math.min(95, Number(raw.pass) || E.cfg.pass));
    E.cfg.shuffleOpts = !!raw.shuffleOpts;
    E.cfg.review = raw.review !== false;
  }

  function saveExam() {
    window.clearTimeout(examSaveTimer);
    var s = E.active;
    var active = null;
    if (s) {
      active = {
        id: s.id, at: s.at, scope: s.scope.slice(),
        items: s.items.map(function (it) {
          return { key: it.key, a: Array.isArray(it.a) ? it.a.slice() : it.a, mark: !!it.mark, code: it.code || '' };
        }),
        idx: s.idx, pass: s.pass, shuffleOpts: s.shuffleOpts, review: s.review,
        dur: s.dur, optOrder: cleanOptOrder(s.optOrder)
      };
    }
    A.state.lastExam = { v: 1, cfg: examCfgSnapshot(), active: active, remain: E.remain, at: Date.now() };
    A.save();
  }
  function queueExamSave() {
    window.clearTimeout(examSaveTimer);
    examSaveTimer = window.setTimeout(saveExam, 300);
  }
  function applyExamSaved(saved) {
    if (!saved || saved.v !== 1) return false;
    applyExamCfg(saved.cfg);
    var a = saved.active;
    if (!a || !Array.isArray(a.items)) { E.phase = 'config'; return false; }
    var items = a.items.map(function (it) {
      if (!it || !validKey(it.key)) return null;
      return { key: it.key, a: Array.isArray(it.a) ? it.a.slice() : it.a, mark: !!it.mark, code: it.code || '' };
    }).filter(Boolean);
    if (!items.length) { E.phase = 'config'; return false; }
    var scope = (Array.isArray(a.scope) ? a.scope : []).map(Number).filter(function (id) {
      return A.CHAPTERS.some(function (c) { return c.id === id; });
    });
    if (!scope.length) {
      var set = {};
      items.forEach(function (it) { set[A.QMAP.get(it.key).ch.id] = 1; });
      scope = Object.keys(set).map(Number);
    }
    var dur = Math.max(60, Number(a.dur) || 7200);
    E.active = {
      id: a.id || ('x' + Date.now()), at: Number(a.at) || Date.now(),
      scope: scope, items: items,
      idx: Math.max(0, Math.min(Number(a.idx) || 0, items.length - 1)),
      pass: Math.max(50, Math.min(95, Number(a.pass) || 60)),
      shuffleOpts: !!a.shuffleOpts, review: a.review !== false,
      dur: dur, optOrder: cleanOptOrder(a.optOrder)
    };
    E.phase = 'running';
    E.remain = Math.max(0, Math.min(dur, Number(saved.remain) || 0));
    return true;
  }

  function exam(params, query) {
    P.mounted = false;
    if (!E.active && E.phase !== 'running') {
      var saved = A.state.lastExam;
      if (saved) applyExamSaved(saved);
    }
    if (E.phase === 'running' && E.active) {
      if (E.remain <= 0) { submitExam(true); return; }
      paintExamRunning(); return;
    }
    if (query.ch) {
      E.cfg.chs = new Set(query.ch.split(',').map(Number).filter(function (id) {
        return A.CHAPTERS.some(function (c) { return c.id === id; });
      }));
      if (!E.cfg.chs.size) E.cfg.chs = new Set(A.CHAPTERS.map(function (c) { return c.id; }));
    }
    if (E.phase === 'result' && E.result) { paintResult(); return; }
    paintExamConfig();
  }

  function examPool() {
    var items = [];
    A.CHAPTERS.forEach(function (ch) {
      if (!E.cfg.chs.has(ch.id)) return;
      (ch.questions || []).forEach(function (q) { items.push({ q: q, ch: ch, key: ch.id + '-' + q.n }); });
    });
    return items;
  }

  function paintExamConfig(keepScroll) {
    E.phase = 'config';
    var pool = examPool();
    var maxN = Math.max(1, pool.length);
    var hist = (A.state.exams || []).slice().sort(function (a, b) { return b.at - a.at; });
    var html = '<div class="shell page"><div class="page-head rv">' +
      '<div class="page-kicker">MOCK EXAM · 120 MIN</div><h1 class="page-title">限时<em>模拟考试</em></h1>' +
      '<p class="page-sub">按正式笔试规格组卷：120 分钟、满分 100 分、及格线 60。交卷后自动判分，错题自动进错题本；编程题对照参考实现自评。</p></div>' +
      '<div class="practice-layout"><div>' +
      '<div class="q-card rv" style="--hue:#3d5afe"><h3 style="margin-bottom:.6rem">这一场考什么</h3>' +
      '<div class="prose"><p>从所选章节随机抽题，覆盖单选、多选、填空与编程。每题分值相同（100 ÷ 题量）；多选必须全对才得分；填空题逐空判定，等价写法均算对。编程题在答题区写下代码，交卷后对照参考实现按 <b>满分 / 半分 / 零分</b> 自评。</p></div>' +
      '<div class="tbl"><table><thead><tr><th>章节</th><th>题量</th><th>难度均值</th><th>编程题</th></tr></thead><tbody>' +
      A.CHAPTERS.filter(function (c) { return E.cfg.chs.has(c.id); }).map(function (c) {
        var avg = c.questions.reduce(function (s, q) { return s + (Number(q.diff) || 3); }, 0) / Math.max(1, c.questions.length);
        var codeN = c.questions.filter(function (q) { return q.type === 'code'; }).length;
        return '<tr style="--hue:' + c.hue + '"><td>' + c.id + ' · ' + A.esc(c.title) + '</td><td class="num">' + c.questions.length + '</td><td class="num">' + avg.toFixed(1) + '★</td><td class="num">' + codeN + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<div class="q-actions"><button class="btn btn--primary" type="button" id="eStart">开始考试</button>' +
      '<button class="btn" type="button" id="eRandom">随机配置</button></div></div>' +

      '<div class="sec-head rv"><div><h2>成绩记录</h2><p>共 ' + hist.length + ' 场</p></div>' +
      (hist.length ? '<button class="btn btn--sm btn--danger" type="button" id="eClearHist">清空记录</button>' : '') + '</div>' +
      (hist.length ? '<div class="row-list">' + hist.map(function (h) {
        return '<div class="row" style="--hue:' + (h.pct >= h.pass ? '#16c784' : '#ff3b5c') + '">' +
          '<span class="ch-glyph">' + h.pct + '</span><div class="row-main">' +
          '<div class="row-title">' + (h.pct >= h.pass ? '通过' : '未通过') + ' · ' + A.fmtScore(h.got) + ' / ' + A.fmtScore(h.full) + ' 分</div>' +
          '<div class="row-meta"><span class="pill">' + A.esc(A.dateText(h.at)) + '</span><span class="pill">' + h.items.length + ' 题</span>' +
          '<span class="pill">用时 ' + A.clock(h.used) + '</span><span class="pill pill--hue">范围 ' + A.esc(h.scope.join('、')) + ' 章</span></div></div>' +
          '<div class="row-acts"><button class="btn btn--sm" type="button" data-hview="' + h.id + '">查看</button>' +
          '<button class="btn btn--sm btn--danger" type="button" data-hdel="' + h.id + '">删除</button></div></div>';
      }).join('') + '</div>' : '<div class="empty"><h3>还没有考试记录</h3><p>完成一场模拟考试后，成绩、用时与逐题作答都会保存在这里。</p></div>') +
      '</div><aside class="rail" id="eRail">' + examRailHtml(maxN) + '</aside></div></div>';
    A.render(html, keepScroll ? { keepScroll: true } : undefined);
    bindExamRail(maxN);
    document.getElementById('eStart').addEventListener('click', startExam);
    document.getElementById('eRandom').addEventListener('click', function () {
      E.cfg.n = Math.max(5, Math.min(maxN, 15 + Math.floor(Math.random() * 25)));
      E.cfg.min = [60, 90, 120][Math.floor(Math.random() * 3)];
      E.cfg.pass = [60, 70, 80][Math.floor(Math.random() * 3)];
      E.cfg.shuffleOpts = Math.random() > .5;
      E.seed = Math.floor(Math.random() * 1e6) + 1;
      paintExamConfig(true); A.toast('已随机生成考试配置');
    });
    var ch = document.getElementById('eClearHist');
    if (ch) ch.addEventListener('click', function () {
      var backup = A.state.exams.slice();
      A.state.exams = []; A.save(); paintExamConfig(true);
      A.toast('已清空 ' + backup.length + ' 条成绩记录', '撤销', function () {
        A.state.exams = backup; A.save(); paintExamConfig(true);
      });
    });
    document.querySelectorAll('[data-hview]').forEach(function (b) {
      b.addEventListener('click', function () {
        var h = A.state.exams.filter(function (x) { return x.id === b.getAttribute('data-hview'); })[0];
        if (h) historyDrawer(h);
      });
    });
    document.querySelectorAll('[data-hdel]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-hdel');
        var backup = A.state.exams.filter(function (x) { return x.id === id; })[0];
        A.state.exams = A.state.exams.filter(function (x) { return x.id !== id; });
        A.save(); paintExamConfig(true);
        A.toast('已删除这条成绩', '撤销', function () { if (backup) A.state.exams.push(backup); A.save(); paintExamConfig(true); });
      });
    });
    saveExam();
  }

  function examRailHtml(maxN) {
    return '<div class="rail-head"><h3>考试设置</h3><span class="rail-live"><i></i>LIVE</span></div>' +
      '<div class="ctrl"><div class="ctrl-label"><span>命题章节</span><span class="ctrl-val">' + E.cfg.chs.size + '/' + A.CHAPTERS.length + '</span></div>' +
      '<div class="chips" id="eCh">' + A.CHAPTERS.map(function (c) {
        return '<button class="chip' + (E.cfg.chs.has(c.id) ? ' is-on' : '') + '" type="button" data-ch="' + c.id + '" style="--hue:' + c.hue + '" title="' + A.esc(c.title) + '">' + c.id + '</button>';
      }).join('') + '<button class="chip" type="button" data-ch="all">全选</button></div></div>' +
      '<div class="ctrl"><div class="ctrl-label"><span>题量</span><span class="ctrl-val">' + Math.min(E.cfg.n, maxN) + ' / ' + maxN + '</span></div>' +
      '<input type="range" id="eN" min="1" max="' + maxN + '" value="' + Math.min(E.cfg.n, maxN) + '"></div>' +
      '<div class="ctrl"><div class="ctrl-label"><span>考试时长</span><span class="ctrl-val">' + E.cfg.min + ' 分钟</span></div>' +
      '<input type="range" id="eMin" min="5" max="180" step="5" value="' + E.cfg.min + '"></div>' +
      '<div class="ctrl"><div class="ctrl-label"><span>及格线</span><span class="ctrl-val">' + E.cfg.pass + ' 分</span></div>' +
      '<input type="range" id="ePass" min="50" max="95" step="5" value="' + E.cfg.pass + '"></div>' +
      '<div class="ctrl"><div class="ctrl-label"><span>正文字号</span><span class="ctrl-val">' + settings().font + 'px</span></div>' +
      '<input type="range" id="eFont" min="14" max="24" step="1" value="' + settings().font + '"></div>' +
      '<div class="ctrl"><label class="switch"><span>打乱选项顺序</span><input type="checkbox" id="eShuf"' + (E.cfg.shuffleOpts ? ' checked' : '') + '><span class="track"></span></label></div>' +
      '<div class="ctrl"><label class="switch"><span>回顾全部题目</span><input type="checkbox" id="eRev"' + (E.cfg.review ? ' checked' : '') + '><span class="track"></span></label></div>' +
      '<div class="rail-actions"><button class="btn btn--sm btn--primary btn--wide" type="button" id="eStart2">开始考试</button></div>';
  }

  function bindExamRail(maxN) {
    var host = document.getElementById('eRail');
    host.querySelector('#eCh').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var v = b.getAttribute('data-ch');
      if (v === 'all') E.cfg.chs = new Set(A.CHAPTERS.map(function (c) { return c.id; }));
      else {
        var id = Number(v);
        if (E.cfg.chs.has(id)) E.cfg.chs.delete(id); else E.cfg.chs.add(id);
      }
      if (!E.cfg.chs.size) E.cfg.chs.add(1);
      paintExamConfig(true);
    });
    [['eN', 'n'], ['eMin', 'min'], ['ePass', 'pass']].forEach(function (pair) {
      host.querySelector('#' + pair[0]).addEventListener('input', function () {
        E.cfg[pair[1]] = Number(this.value);
        this.previousElementSibling.querySelector('.ctrl-val').textContent =
          pair[1] === 'min' ? E.cfg.min + ' 分钟' : pair[1] === 'pass' ? E.cfg.pass + ' 分' : Math.min(E.cfg.n, maxN) + ' / ' + maxN;
        queueExamSave();
      });
    });
    host.querySelector('#eFont').addEventListener('input', function () {
      settings().font = Number(this.value);
      document.documentElement.style.setProperty('--read-size', settings().font + 'px');
      this.previousElementSibling.querySelector('.ctrl-val').textContent = settings().font + 'px';
      A.save();
    });
    host.querySelector('#eShuf').addEventListener('change', function () { E.cfg.shuffleOpts = this.checked; queueExamSave(); });
    host.querySelector('#eRev').addEventListener('change', function () { E.cfg.review = this.checked; queueExamSave(); });
    host.querySelector('#eStart2').addEventListener('click', startExam);
  }

  function startExam() {
    var pool = examPool();
    if (!pool.length) { A.toast('请至少选择一个章节'); return; }
    var picked = A.shuffle(pool, E.seed).slice(0, Math.min(E.cfg.n, pool.length));
    E.active = {
      id: 'x' + Date.now(), at: Date.now(), scope: Array.from(E.cfg.chs).sort(function (a, b) { return a - b; }),
      items: picked.map(function (x) { return { key: x.key, a: null, mark: false, code: '' }; }),
      idx: 0, pass: E.cfg.pass, shuffleOpts: E.cfg.shuffleOpts, review: E.cfg.review,
      dur: E.cfg.min * 60, optOrder: {}
    };
    if (E.cfg.shuffleOpts) {
      picked.forEach(function (x) {
        if (x.q.type === 'single' || x.q.type === 'multi') {
          E.active.optOrder[x.key] = A.shuffle(x.q.opts.map(function (_, i) { return i; }), E.seed + x.q.n * 17 + x.ch.id);
        }
      });
    }
    E.remain = E.active.dur;
    E.phase = 'running';
    E.result = null;
    saveExam();
    paintExamRunning();
    A.toast('考试开始，共 ' + picked.length + ' 题，限时 ' + E.cfg.min + ' 分钟');
  }

  function paintExamRunning() {
    var html = '<div class="shell page"><div class="practice-layout"><div id="xMain"></div>' +
      '<aside class="rail" id="xRail"></aside></div></div>';
    A.render(html);
    paintExamRail();
    paintExamQuestion();
  }

  function itemDone(it) {
    var e = A.QMAP.get(it.key);
    if (!e) return false;
    if (e.q.type === 'code') return !!String(it.code || '').trim();
    return !emptyAns(it.a);
  }

  function paintExamRail() {
    var s = E.active;
    var host = document.getElementById('xRail');
    if (!host) return;
    var answered = s.items.filter(itemDone).length;
    host.innerHTML = '<div class="rail-head"><h3>考试进行中</h3><span class="rail-live"><i></i>LIVE</span></div>' +
      '<div class="exam-clock' + (E.remain < 60 ? ' is-low' : '') + '" id="examClock" data-clock="exam">' + A.clock(E.remain) + '</div>' +
      '<div class="exam-clock-sub">剩余时间 · 共 ' + A.clock(s.dur) + '</div>' +
      '<div class="ctrl"><div class="ctrl-label"><span>已作答</span><span class="ctrl-val">' + answered + '/' + s.items.length + '</span></div>' +
      '<div class="bar" style="--hue:var(--indigo)"><i style="width:' + (answered / s.items.length * 100) + '%"></i></div></div>' +
      '<div class="ctrl"><div class="ctrl-label"><span>答题卡</span><span class="ctrl-val">第 ' + (s.idx + 1) + ' 题</span></div>' +
      '<div class="sheet" id="xSheet">' + s.items.map(function (it, i) {
        var done = itemDone(it);
        var cls = i === s.idx ? 'is-cur' : done ? 'is-done' : '';
        if (it.mark) cls += ' is-mark';
        var stateText = done ? '已作答' : '未作答';
        if (it.mark) stateText += '，已标记';
        return '<button type="button" class="' + cls + '" data-go="' + i + '" aria-label="第' + (i + 1) + '题，' + stateText + '">' + (i + 1) + '</button>';
      }).join('') + '</div></div>' +
      '<div class="ctrl"><div class="ctrl-label"><span>正文字号</span><span class="ctrl-val">' + settings().font + 'px</span></div>' +
      '<input type="range" id="xFont" min="14" max="24" step="1" value="' + settings().font + '"></div>' +
      '<div class="ctrl"><label class="switch"><span>标记本题待检查</span><input type="checkbox" id="xMark"' + (s.items[s.idx].mark ? ' checked' : '') + '><span class="track"></span></label></div>' +
      '<div class="ctrl"><div class="ctrl-label"><span>及格线</span><span class="ctrl-val">' + s.pass + ' 分</span></div>' +
      '<input type="range" id="xPass" min="50" max="95" step="5" value="' + s.pass + '"></div>' +
      '<div class="rail-actions">' +
      '<button class="btn btn--sm q-nav-btn" type="button" id="xPrev"' + (s.idx === 0 ? ' disabled' : '') + '>' + ICON_PREV + '<span>上一题</span></button>' +
      '<button class="btn btn--sm q-nav-btn" type="button" id="xNext"' + (s.idx >= s.items.length - 1 ? ' disabled' : '') + '><span>下一题</span>' + ICON_NEXT + '</button>' +
      '<button class="btn btn--sm btn--primary btn--wide" type="button" id="xSubmit">交卷判分</button>' +
      '<button class="btn btn--sm btn--danger btn--wide" type="button" id="xQuit">放弃本场</button>' +
      '</div>';
    host.querySelector('#xSheet').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      s.idx = Number(b.getAttribute('data-go')); saveExam(); paintExamRail(); paintExamQuestion();
    });
    host.querySelector('#xFont').addEventListener('input', function () {
      settings().font = Number(this.value);
      document.documentElement.style.setProperty('--read-size', settings().font + 'px');
      this.previousElementSibling.querySelector('.ctrl-val').textContent = settings().font + 'px';
      A.save();
    });
    host.querySelector('#xMark').addEventListener('change', function () {
      s.items[s.idx].mark = this.checked; saveExam(); paintExamRail();
    });
    host.querySelector('#xPass').addEventListener('input', function () {
      s.pass = Number(this.value);
      this.previousElementSibling.querySelector('.ctrl-val').textContent = s.pass + ' 分';
      queueExamSave();
    });
    host.querySelector('#xPrev').addEventListener('click', function () { examGo(-1); });
    host.querySelector('#xNext').addEventListener('click', function () { examGo(1); });
    host.querySelector('#xSubmit').addEventListener('click', function () {
      var un = s.items.filter(function (it) { return !itemDone(it); }).length;
      if (un > 0 && !window.confirm('还有 ' + un + ' 题未作答，确定交卷吗？')) return;
      submitExam(false);
    });
    host.querySelector('#xQuit').addEventListener('click', function () {
      if (!window.confirm('确定放弃本场考试吗？本场作答不会保存为成绩。')) return;
      E.active = null; E.phase = 'config'; E.remain = 0; saveExam();
      paintExamConfig();
      A.toast('已放弃本场考试');
    });
  }

  function examGo(d) {
    var s = E.active;
    var n = s.idx + d;
    if (n < 0 || n >= s.items.length) return;
    s.idx = n; saveExam(); paintExamRail(); paintExamQuestion();
  }

  function paintExamQuestion() {
    var s = E.active;
    var host = document.getElementById('xMain');
    if (!host) return;
    var it = s.items[s.idx];
    var e = A.QMAP.get(it.key), q = e.q, ch = e.ch;
    var order = s.optOrder[it.key] || (q.opts ? q.opts.map(function (_, i) { return i; }) : []);
    var body = '';
    if (q.type === 'blank') {
      var n = Math.max((q.accept && q.accept.length) || (q.ans && q.ans.length) || 1, 1);
      var arr = Array.isArray(it.a) ? it.a : [];
      body = '<div class="blanks" id="xBlanks">';
      for (var i = 0; i < n; i++) {
        body += '<div class="blank-item"><span class="blank-tag">' + (n > 1 ? '空 ' + (i + 1) : '答案') + '</span>' +
          '<input class="blank-input" data-b="' + i + '" type="text" aria-label="第' + (i + 1) + '空" value="' + A.esc(arr[i] == null ? '' : arr[i]) + '" placeholder="输入第 ' + (i + 1) + ' 空答案">' +
          '</div>';
      }
      body += '</div>';
    } else if (q.type === 'code') {
      body = '<div class="code-q"><p class="page-sub" style="font-size:.82rem;margin:0 0 .5rem">在下方写下你的 C 代码（只写核心函数即可）。交卷后对照参考实现自评得分。</p>' +
        '<textarea class="code-area" id="xCode" spellcheck="false" placeholder="// 在这里写 C 代码…">' + A.esc(it.code || '') + '</textarea></div>';
    } else {
      body = '<div class="opts" id="xOpts">' + order.map(function (oi, pos) {
        var L = A.LETTERS[oi];
        var picked = q.type === 'multi' ? (Array.isArray(it.a) && it.a.indexOf(L) >= 0) : it.a === L;
        return '<button class="opt' + (picked ? ' is-picked' : '') + '" type="button" data-l="' + L + '">' +
          '<span class="opt-key">' + A.LETTERS[pos] + '</span><span>' + A.fmt(q.opts[oi]) + '</span></button>';
      }).join('') + '</div>';
    }
    host.innerHTML = '<article class="q-card" style="--hue:' + ch.hue + '">' +
      '<div class="q-head"><span class="q-no">' + String(s.idx + 1).padStart(2, '0') + '</span>' +
      '<span class="pill pill--hue">第 ' + ch.id + ' 章 ' + A.esc(ch.title) + '</span>' +
      '<span class="pill">' + A.typeName(q.type) + '</span>' + A.diffHtml(q.diff) +
      (it.mark ? '<span class="pill pill--warn">已标记</span>' : '') +
      '<div class="q-tools"><span class="q-tool">本题 ' + (100 / s.items.length).toFixed(1) + ' 分</span></div></div>' +
      '<p class="q-stem">' + A.fmt(q.stem) + '</p>' +
      (q.code ? A.codeBlock(q.code, '第 ' + ch.id + ' 章 · 第 ' + q.n + ' 题') : '') + body +
      '<div class="q-bar"><div class="q-bar-main">' +
      (q.type === 'multi' ? '<span class="pill">多选：选完所有项后无需提交，直接翻页</span>' : '') +
      '</div><div class="q-bar-nav">' +
      '<button class="btn btn--sm q-nav-btn" type="button" id="xPrev2"' + (s.idx === 0 ? ' disabled' : '') + '>' + ICON_PREV + '<span>上一题</span></button>' +
      '<button class="btn btn--sm q-nav-btn" type="button" id="xNext2"' + (s.idx >= s.items.length - 1 ? ' disabled' : '') + '><span>下一题</span>' + ICON_NEXT + '</button>' +
      '<span class="q-progress">' + (s.idx + 1) + ' / ' + s.items.length + '</span></div></div></article>';

    var opts = host.querySelector('#xOpts');
    if (opts) opts.addEventListener('click', function (ev) {
      var b = ev.target.closest('.opt'); if (!b) return;
      var L = b.getAttribute('data-l');
      if (q.type === 'multi') {
        var cur = Array.isArray(it.a) ? it.a.slice() : [];
        var i = cur.indexOf(L);
        if (i >= 0) cur.splice(i, 1); else cur.push(L);
        it.a = cur;
      } else {
        it.a = L;
      }
      queueExamSave(); paintExamRail(); paintExamQuestion();
    });
    var blanks = host.querySelector('#xBlanks');
    if (blanks) {
      var inputs = Array.prototype.slice.call(blanks.querySelectorAll('.blank-input'));
      inputs.forEach(function (inp, i) {
        inp.addEventListener('input', function () {
          var cur = Array.isArray(it.a) ? it.a.slice() : [];
          cur[i] = inp.value;
          it.a = cur;
          queueExamSave(); paintExamRail();
        });
      });
      if (inputs.length) inputs[0].focus();
    }
    var code = host.querySelector('#xCode');
    if (code) code.addEventListener('input', function () {
      it.code = code.value; queueExamSave(); paintExamRail();
    });
    host.querySelector('#xPrev2').addEventListener('click', function () { examGo(-1); });
    host.querySelector('#xNext2').addEventListener('click', function () { examGo(1); });
  }

  function submitExam(auto) {
    var s = E.active;
    if (!s) return;
    var n = s.items.length;
    var per = 100 / n;
    var items = s.items.map(function (it) {
      var e = A.QMAP.get(it.key);
      var q = e.q;
      var rec = { key: it.key, a: it.a, code: it.code || '', mark: !!it.mark, ok: false, got: 0, self: null };
      if (q.type === 'code') {
        rec.ok = false; rec.got = 0; rec.self = null; // 交卷后自评
      } else {
        rec.ok = A.judge(q, it.a);
        rec.got = rec.ok ? per : 0;
      }
      return rec;
    });
    var used = Math.max(0, s.dur - Math.max(0, E.remain));
    var got = items.reduce(function (sum, it) { return sum + it.got; }, 0);
    var result = {
      id: s.id, at: s.at, scope: s.scope.slice(), items: items, used: used, dur: s.dur,
      full: 100, got: got, pct: Math.round(got), pass: s.pass, review: s.review, auto: !!auto,
      pending: items.some(function (it) { var e = A.QMAP.get(it.key); return e.q.type === 'code' && it.code.trim() && it.self == null; })
    };
    // 客观题错题自动入错题本；编程题等自评后再决定
    items.forEach(function (it) {
      var e = A.QMAP.get(it.key);
      if (e.q.type === 'code') return;
      if (!it.ok) {
        var w = A.state.wrong[it.key];
        A.state.wrong[it.key] = { times: (w ? w.times : 0) + 1, last: Date.now() };
      } else if (A.state.wrong[it.key]) {
        delete A.state.wrong[it.key];
      }
    });
    E.result = result;
    E.phase = 'result';
    E.active = null;
    E.remain = 0;
    A.state.exams.push(JSON.parse(JSON.stringify(result)));
    A.save();
    V.syncBadge();
    saveExam();
    paintResult();
    if (auto) A.toast('考试时间到，已自动交卷');
  }

  function recalcResult(result) {
    var per = result.full / result.items.length;
    result.got = result.items.reduce(function (s, it) { return s + (it.got || 0); }, 0);
    result.pct = Math.round(result.got);
    result.pending = result.items.some(function (it) { var e = A.QMAP.get(it.key); return e.q.type === 'code' && it.code.trim() && it.self == null; });
    // 同步到历史记录
    var h = A.state.exams.filter(function (x) { return x.id === result.id; })[0];
    if (h) { h.items = JSON.parse(JSON.stringify(result.items)); h.got = result.got; h.pct = result.pct; }
    A.save();
    void per;
  }

  function paintResult() {
    var r = E.result;
    if (!r) { paintExamConfig(); return; }
    var right = r.items.filter(function (it) { return it.ok; }).length;
    var autoItems = r.items.filter(function (it) { return A.QMAP.get(it.key).q.type !== 'code'; });
    var autoRight = autoItems.filter(function (it) { return it.ok; }).length;
    var pending = r.items.filter(function (it) { var e = A.QMAP.get(it.key); return e.q.type === 'code' && it.code.trim() && it.self == null; }).length;
    var pass = r.pct >= r.pass;

    var review = r.items.map(function (it, i) {
      var e = A.QMAP.get(it.key), q = e.q, ch = e.ch;
      var body = '';
      if (q.type === 'single' || q.type === 'multi') {
        body = '<div class="opts" style="margin-top:.5rem">' + q.opts.map(function (o, j) {
          var L = A.LETTERS[j];
          var isRight = String(q.ans).indexOf(L) >= 0;
          var isPick = q.type === 'multi' ? (Array.isArray(it.a) && it.a.indexOf(L) >= 0) : it.a === L;
          var cls = 'opt opt--show' + (isRight ? ' is-right' : (isPick ? ' is-wrong' : ''));
          return '<div class="' + cls + '"><span class="opt-key">' + L + '</span><span>' + A.fmt(o) +
            (isRight ? '<span class="opt-flag good">正确答案</span>' : '') + (isPick && !isRight ? '<span class="opt-flag bad">你的选择</span>' : '') + '</span></div>';
        }).join('') + '</div>';
      }
      if (q.type === 'blank') {
        var n = Math.max((q.accept && q.accept.length) || 1, 1);
        var arr = Array.isArray(it.a) ? it.a : [];
        var flags = A.blankOk(q, arr);
        var acc = q.accept || (q.ans || []).map(function (x) { return [x]; });
        body = '<div class="blanks" style="margin-top:.5rem">';
        for (var k = 0; k < n; k++) {
          body += '<div class="blank-item ' + (flags[k] ? 'is-right' : 'is-wrong') + '"><span class="blank-tag">' + (n > 1 ? '空 ' + (k + 1) : '答案') + '</span>' +
            '<span class="mono" style="flex:1">' + A.esc(arr[k] == null || arr[k] === '' ? '（未作答）' : arr[k]) + '</span>' +
            (flags[k] ? '<span class="opt-flag good">✓</span>' : '<span class="blank-fix">→ ' + A.esc((acc[k] || [])[0] || '') + '</span>') + '</div>';
        }
        body += '</div>';
      }
      if (q.type === 'code') {
        var self = it.self;
        var selfHtml = '';
        if (it.code.trim()) {
          selfHtml = '<div class="self-grade" data-self="' + it.key + '"><span class="sg-label">对照参考实现自评：</span>' +
            '<button class="btn btn--sm' + (self === 'full' ? ' is-ok' : '') + '" type="button" data-sv="full">写对了（满分）</button>' +
            '<button class="btn btn--sm' + (self === 'half' ? ' is-picked' : '') + '" type="button" data-sv="half">写了一半（半分）</button>' +
            '<button class="btn btn--sm' + (self === 'zero' ? ' is-no' : '') + '" type="button" data-sv="zero">没写对（0 分）</button></div>';
        } else {
          selfHtml = '<p class="code-q-tip" style="border-style:solid">本题未作答，记 0 分。参考实现如下：</p>';
        }
        body = '<div class="sol-wrap"><div class="code-q-tip"><b>思路：</b>' + A.fmt(q.hint || '') + '</div>' +
          A.codeBlock(q.solution || '', '参考实现') +
          (q.keypoints && q.keypoints.length ? '<ul class="kp-list">' + q.keypoints.map(function (x) { return '<li>' + A.fmt(x) + '</li>'; }).join('') + '</ul>' : '') +
          selfHtml + '</div>';
      }
      var statusCls = q.type === 'code' ? (it.self === 'full' || it.self === 'half' ? 'is-right' : (it.self === 'zero' ? 'is-wrong' : '')) : (it.ok ? 'is-right' : 'is-wrong');
      return '<div class="review-item ' + statusCls + '" style="--hue:' + ch.hue + '">' +
        '<div class="q-head" style="margin-bottom:.5rem"><span class="q-no">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<span class="pill pill--hue">' + ch.id + ' · ' + A.esc(ch.title) + '</span><span class="pill">' + A.typeName(q.type) + '</span>' +
        A.diffHtml(q.diff) +
        '<span class="pill ' + (it.got > 0 ? 'pill--ok' : 'pill--danger') + '">' + A.fmtScore(it.got) + ' / ' + A.fmtScore(r.full / r.items.length) + ' 分</span>' +
        (it.mark ? '<span class="pill pill--warn">曾标记</span>' : '') + '</div>' +
        '<p class="q-stem" style="font-size:1rem">' + A.fmt(q.stem) + '</p>' +
        (q.code ? A.codeBlock(q.code, '第 ' + ch.id + ' 章 · 第 ' + q.n + ' 题') : '') + body +
        (q.type === 'code' && it.code.trim() ? '<details style="margin-top:.6rem"><summary class="q-tool" style="cursor:pointer;display:inline-block">查看我写的代码</summary>' + A.codeBlock(it.code, '我的作答') + '</details>' : '') +
        '<div class="verdict ' + (it.ok || it.self === 'full' ? 'verdict--ok' : 'verdict--no') + '"><div class="verdict-head"><span class="tag">' +
        (q.type === 'code' ? (it.self === 'full' ? '自评满分' : it.self === 'half' ? '自评半分' : it.self === 'zero' ? '自评零分' : '待自评') : (it.ok ? '答对' : '答错')) + '</span>' +
        (q.type === 'code' ? '' : '正确答案 ' + A.esc(A.correctText(q)) + ' · 你的答案 ' + A.esc(A.answerText(q, it.a))) + '</div>' +
        '<div class="verdict-body">' + q.why + '</div>' +
        '<div class="verdict-meta"><span class="pill pill--hue">' + A.esc(q.point || '') + '</span></div></div></div>';
    }).join('');

    var html = '<div class="shell page"><div class="result-hero rv" style="--hue:' + (pass ? '#16c784' : '#ff3b5c') + '">' +
      '<div class="page-kicker">' + (r.auto ? '时间到 · 自动交卷' : '交卷完成') + '</div>' +
      '<div class="score-big ' + (pass ? 'pass' : 'fail') + '">' + r.pct + '</div>' +
      '<div class="score-sub">' + (pass ? '通过' : '未通过') + ' · 满分 100 · 及格线 ' + r.pass + ' 分 · ' + A.esc(A.dateText(r.at)) + '</div>' +
      '<div class="result-stats">' +
      '<div><b>' + right + '</b><span>答对题数（含自评满分）</span></div>' +
      '<div><b>' + autoRight + '/' + autoItems.length + '</b><span>客观与填空题</span></div>' +
      '<div><b>' + A.clock(r.used) + '</b><span>用时</span></div>' +
      '<div><b>' + pending + '</b><span>待自评编程题</span></div>' +
      '</div>' +
      '<div class="q-actions" style="justify-content:center">' +
      '<a class="btn btn--primary" href="#/exam">再来一场</a>' +
      '<a class="btn" href="#/wrong">去错题本</a>' +
      '<a class="btn btn--ghost" href="#/stats">看统计</a></div></div>' +
      (pending ? '<div class="notice">还有 ' + pending + ' 道编程题写有代码但未自评，在下面每题底部选择自评档位后，总分与成绩记录会自动更新。</div>' : '') +
      '<div class="sec-head rv"><div><h2>逐题回顾</h2><p>' + (r.review ? '共 ' + r.items.length + ' 题，含解析与参考实现' : '本场未开启逐题回顾') + '</p></div></div>' +
      (r.review ? review : '<div class="empty"><h3>逐题回顾已关闭</h3><p>下一场可以在右侧设置里打开「回顾全部题目」。</p></div>') +
      '</div>';
    A.render(html);
    if (!r._rolled) { r._rolled = true; scoreRoll(); }

    document.querySelectorAll('[data-self]').forEach(function (box) {
      var key = box.getAttribute('data-self');
      box.addEventListener('click', function (ev) {
        var b = ev.target.closest('button[data-sv]'); if (!b) return;
        var sv = b.getAttribute('data-sv');
        var it = r.items.filter(function (x) { return x.key === key; })[0];
        if (!it) return;
        var per = r.full / r.items.length;
        it.self = sv;
        it.got = sv === 'full' ? per : sv === 'half' ? per / 2 : 0;
        it.ok = sv === 'full';
        var e = A.QMAP.get(key);
        var prevRec = A.state.records[key];
        A.state.records[key] = { a: sv === 'full' ? 'ok' : 'no', ok: sv === 'full', at: Date.now(), tries: (prevRec ? prevRec.tries : 0) + 1 };
        if (sv !== 'full') {
          var w = A.state.wrong[key];
          A.state.wrong[key] = { times: (w ? w.times : 0) + 1, last: Date.now() };
        } else if (A.state.wrong[key]) {
          delete A.state.wrong[key];
        }
        recalcResult(r);
        V.syncBadge();
        paintResult();
        A.toast('已记录自评，总分更新为 ' + Math.round(r.got) + ' 分');
        void e;
      });
    });
  }

  function historyDrawer(h) {
    if (!h) return;
    var rows = h.items.map(function (it, i) {
      var e = A.QMAP.get(it.key); if (!e) return '';
      var q = e.q;
      var ok = q.type === 'code' ? it.self === 'full' : it.ok;
      return '<div class="review-item ' + (ok ? 'is-right' : 'is-wrong') + '" style="--hue:' + e.ch.hue + '">' +
        '<div class="q-head" style="margin-bottom:.4rem"><span class="q-no">' + (i + 1) + '</span>' +
        '<span class="pill pill--hue">' + e.ch.id + ' · ' + A.esc(e.ch.title) + '</span><span class="pill">' + A.typeName(q.type) + '</span>' +
        '<span class="pill ' + (it.got > 0 ? 'pill--ok' : 'pill--danger') + '">' + A.fmtScore(it.got) + ' 分</span></div>' +
        '<div class="row-body">' + A.esc(q.stem) + '</div>' +
        '<div class="row-meta" style="margin-top:.4rem"><span class="pill">你的答案 ' + A.esc(A.answerText(q, q.type === 'code' ? (it.self === 'full' ? 'ok' : 'no') : it.a)) + '</span>' +
        '<span class="pill">正确答案 ' + A.esc(A.correctText(q)) + '</span></div></div>';
    }).join('');
    A.drawer('成绩详情 · ' + A.dateText(h.at), '<div class="result-stats" style="margin-top:0">' +
      '<div><b>' + h.pct + '</b><span>得分</span></div><div><b>' + A.clock(h.used) + '</b><span>用时</span></div>' +
      '<div><b>' + h.items.length + '</b><span>题量</span></div><div><b>' + h.pass + '</b><span>及格线</span></div></div>' +
      '<div style="margin-top:1rem">' + rows + '</div>');
  }

  /* 定时器：练习计时 + 模考倒计时 */
  window.setInterval(function () {
    if (P.mounted) {
      P.elapsed++;
      var el = document.querySelector('[data-clock="practice"]');
      if (el) el.textContent = settings().showTimer ? A.clock(P.elapsed) : '计时关闭';
    }
    if (E.phase === 'running' && E.active) {
      E.remain--;
      var cl = document.querySelector('[data-clock="exam"]');
      if (cl) {
        cl.textContent = A.clock(E.remain);
        cl.classList.toggle('is-low', E.remain < 60);
      }
      if (E.remain <= 0) { submitExam(true); return; }
      if (E.remain % 15 === 0) saveExam();
    }
  }, 1000);

  document.addEventListener('keydown', keyHandler);

  window.Quiz = { P: P, E: E, practice: practice, exam: exam };

  A.addRoute('/practice', practice);
  A.addRoute('/exam', exam);
})();
