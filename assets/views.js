/* 视图：总览、章节、错题本、笔记、速查、统计、搜索 */
(function () {
  'use strict';
  var A = window.App, esc = A.esc;

  function chById(id) {
    return A.CHAPTERS.filter(function (c) { return c.id === Number(id); })[0];
  }
  function hueStyle(ch) { return ' style="--hue:' + ch.hue + '"'; }

  function avgDiff(ch) {
    var qs = ch.questions || [];
    if (!qs.length) return 3;
    return qs.reduce(function (s, q) { return s + (Number(q.diff) || 3); }, 0) / qs.length;
  }

  /* ============ 配套 LeetCode 题单工具 ============ */
  function lcDiffName(d) { return d === 3 ? '困难' : d === 2 ? '中等' : '简单'; }
  function lcDiffPill(d) { return '<span class="lc-diff lc-diff--' + d + '">' + lcDiffName(d) + '</span>'; }

  function lcRow(it, ch, done) {
    var url = 'https://leetcode.cn/problems/' + it.slug + '/';
    return '<tr class="' + (done ? 'is-done' : '') + '">' +
      '<td class="num lc-no">' + esc(String(it.id)) + '</td>' +
      '<td class="lc-title"><a href="' + url + '" target="_blank" rel="noopener">' + esc(it.title) + '</a></td>' +
      '<td class="num">' + lcDiffPill(it.diff) + '</td>' +
      '<td class="lc-point">' + esc(it.point) + '</td>' +
      '<td class="lc-hint">' + A.fmt(it.hint) + '</td>' +
      '<td class="num"><button class="lc-check' + (done ? ' is-on' : '') + '" type="button" data-lc="' + esc(it.slug) + '" aria-pressed="' + (done ? 'true' : 'false') + '">' + (done ? '已 AC' : '未刷') + '</button></td>' +
      '</tr>';
  }

  function lcSummaryHtml() {
    var s = A.lcStats();
    function cell(label, done, total, hue) {
      var pct = total ? Math.round(done / total * 100) : 0;
      return '<div class="lc-sum-cell" style="--hue:' + hue + '">' +
        '<div class="lc-sum-top"><span>' + label + '</span><b>' + done + ' / ' + total + '</b></div>' +
        '<div class="bar" style="--hue:' + hue + '"><i style="width:' + pct + '%"></i></div>' +
        '<div class="lc-sum-foot">完成度 ' + pct + '%</div></div>';
    }
    return cell('全部', s.done, s.total, '#3d5afe') +
      cell('简单', s.byDiff[1].done, s.byDiff[1].total, '#16c784') +
      cell('中等', s.byDiff[2].done, s.byDiff[2].total, '#ffb020') +
      cell('困难', s.byDiff[3].done, s.byDiff[3].total, '#ff3b5c');
  }

  function refreshLcProgress() {
    var s = A.lcStats();
    document.querySelectorAll('[data-lc-progress]').forEach(function (el) {
      var ch = el.getAttribute('data-lc-progress');
      if (ch === 'all') { el.textContent = '已 AC ' + s.done + ' / ' + s.total; return; }
      var x = s.byCh[Number(ch)] || { done: 0, total: 0 };
      el.textContent = '已 AC ' + x.done + ' / ' + x.total;
    });
  }

  function lcBind(root) {
    if (!root) return;
    root.querySelectorAll('button[data-lc]').forEach(function (btn) {
      if (btn.__lcBound) return;
      btn.__lcBound = true;
      btn.addEventListener('click', function () {
        var slug = btn.getAttribute('data-lc');
        var on = A.lcToggle(slug);
        btn.classList.toggle('is-on', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.textContent = on ? '已 AC' : '未刷';
        var tr = btn.closest('tr');
        if (tr) tr.classList.toggle('is-done', on);
        refreshLcProgress();
        var sum = document.getElementById('lcSummary');
        if (sum) sum.innerHTML = lcSummaryHtml();
        if (on) A.toast('已标记为 AC');
      });
    });
  }

  var lcUI = { q: '', ch: 'all', diff: 'all', status: 'all' };

  function lcFiltered() {
    var q = A.norm(lcUI.q);
    var out = [];
    (A.LC || []).forEach(function (g) {
      if (lcUI.ch !== 'all' && String(g.ch) !== lcUI.ch) return;
      var items = g.items.filter(function (it) {
        if (lcUI.diff !== 'all' && String(it.diff) !== lcUI.diff) return false;
        var done = A.lcDone(it.slug);
        if (lcUI.status === 'done' && !done) return false;
        if (lcUI.status === 'todo' && done) return false;
        if (q && A.norm(String(it.id) + ' ' + it.title + ' ' + it.point + ' ' + it.hint + ' ' + it.slug).indexOf(q) < 0) return false;
        return true;
      });
      if (items.length) out.push({ ch: g.ch, note: g.note, items: items });
    });
    return out;
  }

  function paintLc() {
    var host = document.getElementById('lcList');
    if (!host) return;
    var groups = lcFiltered();
    if (!groups.length) {
      host.innerHTML = '<div class="empty"><h3>没有匹配的题目</h3><p>换个关键词，或放宽章节 / 难度 / 状态筛选。</p></div>';
      return;
    }
    var stAll = A.lcStats();
    host.innerHTML = groups.map(function (g) {
      var ch = chById(g.ch);
      var st = stAll.byCh[g.ch] || { done: 0, total: 0 };
      return '<section class="lc-group" style="--hue:' + ch.hue + '">' +
        '<div class="lc-head"><span class="ch-glyph">' + esc(ch.glyph) + '</span>' +
        '<div class="lc-head-txt"><h2>' + esc(ch.title) + '</h2><p>' + A.fmt(g.note) + '</p></div>' +
        '<span class="pill pill--hue lc-progress" data-lc-progress="' + g.ch + '">已 AC ' + st.done + ' / ' + st.total + '</span></div>' +
        '<div class="tbl"><table class="lc-table"><thead><tr><th>题号</th><th>题目</th><th>难度</th><th>对应考点</th><th>提示</th><th>状态</th></tr></thead><tbody>' +
        g.items.map(function (it) { return lcRow(it, ch, A.lcDone(it.slug)); }).join('') +
        '</tbody></table></div></section>';
    }).join('');
    lcBind(host);
  }

  function leetcode(params, query) {
    query = query || {};
    if (query.q !== undefined) lcUI.q = query.q;
    if (query.ch) lcUI.ch = String(query.ch);
    var s = A.lcStats();
    var html = '<div class="shell page"><div class="page-head rv">' +
      '<div class="page-kicker">LEETCODE · 配套题单</div><h1 class="page-title">配套 <em>LeetCode 题单</em></h1>' +
      '<p class="page-sub">按本站十一章分组，共 ' + s.total + ' 题（简单 ' + s.byDiff[1].total + ' · 中等 ' + s.byDiff[2].total + ' · 困难 ' + s.byDiff[3].total + '）。每题标注对应考点与一句提示，点击题目直达 leetcode.cn，C 语言可直接提交。刷完点「未刷」标记为已 AC，进度保存在本机。</p></div>' +
      '<div class="lc-summary rv" id="lcSummary">' + lcSummaryHtml() + '</div>' +
      '<div class="toolbar rv">' +
      '<input class="inp grow" id="lcQ" type="search" placeholder="搜索题号、标题、考点或提示（如 链表、位运算、二分）" value="' + esc(lcUI.q) + '">' +
      '<select class="inp" id="lcCh"><option value="all">全部章节</option>' +
      A.CHAPTERS.map(function (c) { return '<option value="' + c.id + '"' + (lcUI.ch === String(c.id) ? ' selected' : '') + '>' + c.id + ' · ' + esc(c.title) + '</option>'; }).join('') +
      '</select>' +
      '<div class="seg" id="lcDiff">' + [['all', '全部'], ['1', '简单'], ['2', '中等'], ['3', '困难']].map(function (x) {
        return '<button type="button" data-v="' + x[0] + '"' + (lcUI.diff === x[0] ? ' class="is-on"' : '') + '>' + x[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="seg" id="lcStatus">' + [['all', '全部'], ['todo', '未刷'], ['done', '已 AC']].map(function (x) {
        return '<button type="button" data-v="' + x[0] + '"' + (lcUI.status === x[0] ? ' class="is-on"' : '') + '>' + x[1] + '</button>';
      }).join('') + '</div>' +
      '</div><div id="lcList"></div></div>';
    A.render(html);
    paintLc();
    document.getElementById('lcQ').addEventListener('input', function () { lcUI.q = this.value; paintLc(); });
    document.getElementById('lcCh').addEventListener('change', function () { lcUI.ch = this.value; paintLc(); });
    [['lcDiff', 'diff'], ['lcStatus', 'status']].forEach(function (pair) {
      document.getElementById(pair[0]).addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        lcUI[pair[1]] = b.getAttribute('data-v');
        this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('is-on', x === b); });
        paintLc();
      });
    });
  }

  /* ============ 总览 ============ */
  function home() {
    var o = A.overall();
    var ds = A.diffStats();
    var lcs = A.lcStats();
    var hardTotal = 0, hardDone = 0;
    for (var d = 4; d <= 5; d++) { hardTotal += ds[d].total; hardDone += ds[d].done; }

    var recent = Object.keys(A.state.wrong).map(function (k) {
      return { k: k, w: A.state.wrong[k], e: A.QMAP.get(k) };
    }).filter(function (x) { return x.e; }).sort(function (a, b) { return b.w.last - a.w.last; }).slice(0, 4);

    var recentHtml = recent.length ? '<div class="row-list">' + recent.map(function (x) {
      return '<div class="row"' + hueStyle(x.e.ch) + '><span class="ch-glyph">' + esc(x.e.ch.glyph) + '</span>' +
        '<div class="row-main"><div class="row-title"><a href="#/practice?keys=' + encodeURIComponent(x.k) + '">第' + x.e.ch.id + '章 第' + x.e.q.n + '题 · ' + esc(x.e.q.point || '') + '</a></div>' +
        '<div class="row-meta"><span class="pill">错 ' + x.w.times + ' 次</span><span>' + esc(A.dateText(x.w.last)) + '</span>' + A.diffHtml(x.e.q.diff) + '</div></div>' +
        '<div class="row-acts"><a class="btn btn--sm" href="#/chapter/' + x.e.ch.id + '">看考点</a></div></div>';
    }).join('') + '</div>' : '<div class="empty"><h3>错题本是空的</h3><p>做错的题会自动收进来，重练答对后自动移出。先去刷一组题。</p><a class="btn btn--primary" href="#/practice">开始刷题</a></div>';

    var archive =
      '<div class="due-row" style="--hue:#3d5afe"><span class="due-dot"></span><span class="due-name">考试方式<small>线下笔试 · 计信学院转专业</small></span><span class="due-time">闭卷</span></div>' +
      '<div class="due-row" style="--hue:#00c2a8"><span class="due-dot"></span><span class="due-name">考试时长<small>满分 100 分</small></span><span class="due-time">120 分钟</span></div>' +
      '<div class="due-row" style="--hue:#ffb020"><span class="due-dot"></span><span class="due-name">题型<small>编程题或填空题</small></span><span class="due-time">100 分</span></div>' +
      '<div class="due-row" style="--hue:#ff2d78"><span class="due-dot"></span><span class="due-name">大纲范围<small>十章 + 文件操作（原大纲编号「十二」）</small></span><span class="due-time">' + A.CHAPTERS.length + ' 章</span></div>' +
      '<div class="due-row" style="--hue:var(--cyan)"><span class="due-dot"></span><span class="due-name">题库总量<small>其中难度 ★★★★ 及以上 ' + hardTotal + ' 题</small></span><span class="due-time">' + A.TOTAL + ' 题</span></div>';

    var html =
      '<section class="hero"><canvas id="heroCanvas" aria-hidden="true"></canvas><div class="shell">' +
      '<div class="hero-grid"><div>' +
      '<span class="hero-eyebrow"><i></i>南京工业大学 · 转专业笔试 · 程序设计语言（C）</span>' +
      '<h1 class="hero-title"><span class="g1">把指针走通</span><br><span class="g2">把陷阱踩平</span><br><span class="g3">把每一分拿稳</span></h1>' +
      '<p class="hero-desc">按 2027 年转专业笔试大纲整理的十一章高难题库：读程序写输出、未定义行为、求值顺序、内存布局与手写编程题。这里不考背诵——考的是把每一行代码在脑子里跑一遍的硬功夫。</p>' +
      '<div class="hero-cta"><a class="btn btn--primary" href="#/practice">开始刷题</a>' +
      '<a class="btn" href="#/chapters">浏览十一章考点</a>' +
      '<a class="btn btn--ghost" href="#/exam">120 分钟模考</a></div>' +
      '</div><div class="hero-panel"><h3>考试档案</h3>' + archive + '</div></div>' +
      '<div class="stat-strip">' +
      '<div class="stat" style="--hue:#3d5afe"><b>' + A.TOTAL + '</b><span>题库总量</span></div>' +
      '<div class="stat" style="--hue:#00c2a8"><b>' + o.done + '</b><span>已练习</span></div>' +
      '<div class="stat" style="--hue:#ffb020"><b>' + (o.done ? o.acc + '%' : '—') + '</b><span>练习正确率</span></div>' +
      '<div class="stat" style="--hue:#ff2d78"><b>' + o.wrong + '</b><span>待攻克错题</span></div>' +
      '</div></div></section>' +

      '<div class="shell page">' +
      (A.memoryOnly ? '<div class="notice">当前浏览器禁止本地存储，本次练习进度只保留在内存中，关闭页面后不会保存。学习内容本身不受影响。</div>' : '') +
      '<div class="sec-head rv"><div><h2>十一章进度</h2><p>编号与考试大纲一一对应，点进任意一章先看考点再刷题</p></div><a class="btn btn--sm" href="#/chapters">全部章节</a></div>' +
      '<div class="grid grid--4">' + A.CHAPTERS.map(chapterCard).join('') + '</div>' +

      '<div class="sec-head rv"><div><h2>最近错的题</h2><p>错题本自动记录，重练答对后自动移出</p></div><a class="btn btn--sm" href="#/wrong">打开错题本</a></div>' +
      recentHtml +

      '<a class="lc-entry rv" href="#/leetcode">' +
      '<span class="lc-entry-mark" aria-hidden="true">LC</span>' +
      '<span class="lc-entry-body"><span class="lc-entry-kicker">LEETCODE · 配套题单</span>' +
      '<strong>按十一章分组的 ' + lcs.total + ' 道 LeetCode 题</strong>' +
      '<span>简单 ' + lcs.byDiff[1].total + ' · 中等 ' + lcs.byDiff[2].total + ' · 困难 ' + lcs.byDiff[3].total + ' · 已 AC ' + lcs.done + ' 题 · 点击直达 leetcode.cn</span></span>' +
      '<span class="lc-entry-arrow" aria-hidden="true">→</span></a>' +

      '<div class="sec-head rv"><div><h2>怎么用这个刷题台</h2><p>四步走完一轮复习</p></div></div>' +
      '<div class="grid grid--4">' +
      stepCard(1, '#f5a524', '读考点', '每章先列大纲原文要求，再把易错点、求值规则和代码示例讲透。', '#/chapter/1') +
      stepCard(2, '#3d5afe', '刷题', '右侧随时调章节、难度下限、题型、顺序。答完立刻判定并给逐项解析。', '#/practice') +
      stepCard(3, '#ff2d78', '错题攻坚', '错题自动归集，可按章筛选、批量重练、查看完整解析与参考实现。', '#/wrong') +
      stepCard(4, '#06b6d4', '模考与速查', '120 分钟限时组卷、答题卡、自动判分；考前扫一遍优先级表与陷阱清单。', '#/exam') +
      '</div></div>';

    A.render(html);
    if (window.FX) window.FX.hero();
  }

  function stepCard(n, hue, title, body, href) {
    return '<a class="ch-card rv" style="--hue:' + hue + '" href="' + href + '">' +
      '<div class="ch-top"><span class="ch-glyph">0' + n + '</span><span class="ch-title">' + esc(title) + '</span></div>' +
      '<p class="ch-tag">' + esc(body) + '</p><span class="pill pill--hue">进入</span></a>';
  }

  function chapterCard(ch) {
    var s = A.chapterStats(ch);
    return '<a class="ch-card rv"' + hueStyle(ch) + ' href="#/chapter/' + ch.id + '">' +
      '<div class="ch-top"><span class="ch-glyph">' + esc(ch.glyph) + '</span>' +
      '<span><span class="ch-title">' + esc(ch.title) + '</span><br><span class="ch-sub">' + esc(ch.subtitle) + '</span></span></div>' +
      '<p class="ch-tag">' + esc(ch.tagline) + '</p>' +
      '<div class="ch-meta"><span class="pill pill--hue">' + ch.questions.length + ' 题</span>' +
      '<span class="pill">难度 ' + avgDiff(ch).toFixed(1) + '</span>' +
      '<span class="pill">' + ch.sections.length + ' 个考点</span></div>' +
      '<div class="bar"><i style="width:' + s.pct + '%"></i></div>' +
      '<div class="ch-foot"><span>已练 ' + s.done + '/' + s.total + '</span><span>' + (s.done ? '正确率 ' + s.acc + '%' : '未开始') + '</span></div></a>';
  }

  /* ============ 章节列表 ============ */
  var chSort = 'id';
  function chapters() {
    var html = '<div class="shell page"><div class="page-head rv">' +
      '<div class="page-kicker">CHAPTERS · 大纲对照</div><h1 class="page-title">十一章<em>考点地图</em></h1>' +
      '<p class="page-sub">章节顺序与考试大纲完全一致：程序结构 → 数据类型与运算 → 基本语句 → 选择 → 循环 → 数组 → 函数 → 编译预处理 → 指针 → 结构体与共同体 → 文件操作。大纲原编号在「十」之后直接跳到「十二」，本站保留原编号便于对照。</p></div>' +
      '<div class="toolbar rv"><span class="ctrl-label" style="margin:0">排序</span>' +
      '<div class="seg" id="chSort">' +
      [['id', '大纲顺序'], ['count', '题量'], ['diff', '难度'], ['progress', '练习进度']].map(function (x) {
        return '<button type="button" data-v="' + x[0] + '"' + (chSort === x[0] ? ' class="is-on"' : '') + '>' + x[1] + '</button>';
      }).join('') + '</div>' +
      '<span class="spacer"></span><a class="btn btn--sm btn--primary" href="#/practice">全部题目开始练习</a></div>' +
      '<div class="grid grid--3" id="chGrid"></div></div>';
    A.render(html);
    paintChapters();
    document.getElementById('chSort').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      chSort = b.getAttribute('data-v');
      this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('is-on', x === b); });
      paintChapters();
    });
  }
  function paintChapters() {
    var list = A.CHAPTERS.slice();
    if (chSort === 'count') list.sort(function (a, b) { return b.questions.length - a.questions.length; });
    if (chSort === 'diff') list.sort(function (a, b) { return avgDiff(b) - avgDiff(a); });
    if (chSort === 'progress') list.sort(function (a, b) { return A.chapterStats(b).pct - A.chapterStats(a).pct; });
    var host = document.getElementById('chGrid');
    host.innerHTML = list.map(chapterCard).join('');
    if (window.FX) window.FX.afterRender(host);
  }

  /* ============ 章节详情 ============ */
  function chapter(params) {
    var ch = chById(params.id);
    if (!ch) { A.nav('/chapters', true); return; }
    var s = A.chapterStats(ch);

    var toc = '<div class="toc-title">本章目录</div>' +
      '<a href="#/chapter/' + ch.id + '/outline" data-sec="outline">大纲要求</a>' +
      ch.sections.map(function (sec) {
        return '<a href="#/chapter/' + ch.id + '/' + sec.id + '" data-sec="' + sec.id + '">' + esc(sec.title) + '</a>';
      }).join('') +
      '<a href="#/chapter/' + ch.id + '/exam" data-sec="exam">题目清单</a>' +
      ((A.LC || []).some(function (g) { return g.ch === ch.id; }) ? '<a href="#/chapter/' + ch.id + '/lc" data-sec="lc">配套 LeetCode</a>' : '') +
      '<div class="toc-cta"><a class="btn btn--primary btn--sm" href="#/practice?ch=' + ch.id + '">刷本章 ' + ch.questions.length + ' 题</a>' +
      '<a class="btn btn--sm" href="#/exam?ch=' + ch.id + '">用本章组卷</a>' +
      '<a class="btn btn--sm btn--ghost" href="#/notes?ch=' + ch.id + '">本章笔记</a></div>';

    var outline = (ch.outline || []).map(function (o, i) {
      return '<li><span class="ol-no">' + (i + 1) + '</span><span>' + A.fmt(o) + '</span></li>';
    }).join('');

    var secs = ch.sections.map(function (sec) {
      return '<section class="study-sec rv" id="sec-' + sec.id + '" data-sec="' + sec.id + '">' +
        '<h2><span class="kicker">' + esc(sec.kicker) + '</span>' + esc(sec.title) + '</h2>' +
        '<div class="prose">' + sec.html + '</div></section>';
    }).join('');

    var keyRows = ch.questions.map(function (q) {
      return '<tr><td class="num">' + q.n + '</td><td>' + A.typeName(q.type) + '</td>' +
        '<td class="num">' + A.diffHtml(q.diff) + '</td>' +
        '<td class="k">' + esc(A.correctText(q)) + '</td><td>' + esc(q.point || '') + '</td>' +
        '<td><a href="#/practice?keys=' + ch.id + '-' + q.n + '">练习</a></td></tr>';
    }).join('');

    var lcGroup = (A.LC || []).filter(function (g) { return g.ch === ch.id; })[0];
    var lcSec = '';
    if (lcGroup) {
      var lst = A.lcStats().byCh[ch.id] || { done: 0, total: 0 };
      lcSec = '<section class="study-sec rv" id="sec-lc" data-sec="lc"><h2><span class="kicker">配套 LeetCode</span>本章题单</h2>' +
        '<div class="prose"><p>' + A.fmt(lcGroup.note) + ' 点题目直达 leetcode.cn；刷完点右侧按钮标记已 AC，进度记在本机。</p></div>' +
        '<div class="tbl"><table class="lc-table"><thead><tr><th>题号</th><th>题目</th><th>难度</th><th>对应考点</th><th>提示</th><th>状态</th></tr></thead><tbody>' +
        lcGroup.items.map(function (it) { return lcRow(it, ch, A.lcDone(it.slug)); }).join('') +
        '</tbody></table></div>' +
        '<div class="q-actions"><a class="btn btn--sm btn--primary" href="#/leetcode?ch=' + ch.id + '">在题单页查看本章</a>' +
        '<span class="pill" data-lc-progress="' + ch.id + '">已 AC ' + lst.done + ' / ' + lst.total + '</span></div></section>';
    }

    var html = '<div class="shell page"' + hueStyle(ch) + '><div class="study-layout">' +
      '<aside class="toc" id="toc">' + toc + '</aside><div>' +
      '<div class="ch-hero rv"><span class="ch-glyph">' + esc(ch.glyph) + '</span>' +
      '<h1>' + esc(ch.title) + '</h1><div class="ch-sub">' + esc(ch.subtitle) + '</div>' +
      '<p class="lead">' + A.fmt(ch.lead) + '</p>' +
      '<div class="ch-hero-meta"><span class="pill pill--hue">大纲 ' + esc(ch.outlineNo || '') + '</span>' +
      '<span class="pill">' + ch.questions.length + ' 题</span>' +
      '<span class="pill">平均难度 ' + avgDiff(ch).toFixed(1) + '</span>' +
      '<span class="pill pill--ok">已练 ' + s.done + '/' + s.total + '</span></div>' +
      (ch.exam && ch.exam.note ? '<div class="note note--warn" style="margin:.9rem 0 0">' + A.fmt(ch.exam.note) + '</div>' : '') +
      '</div>' +

      '<section class="study-sec rv" id="sec-outline" data-sec="outline"><h2><span class="kicker">大纲原文</span>考试大纲要求</h2>' +
      '<div class="prose"><ul class="outline-list">' + outline + '</ul></div></section>' +

      secs +

      '<section class="study-sec rv" id="sec-exam" data-sec="exam"><h2><span class="kicker">题库</span>本章题目清单</h2>' +
      '<div class="prose"><p>共 ' + ch.questions.length + ' 题，其中编程题 ' + ch.questions.filter(function (q) { return q.type === 'code'; }).length + ' 道。点右侧「练习」进入单题训练。</p></div>' +
      '<div class="tbl"><table class="key-table"><thead><tr><th>题号</th><th>题型</th><th>难度</th><th>答案</th><th>考点</th><th>练习</th></tr></thead><tbody>' + keyRows + '</tbody></table></div>' +
      '<div class="q-actions"><a class="btn btn--primary" href="#/practice?ch=' + ch.id + '">刷本章全部题目</a>' +
      '<a class="btn" href="#/exam?ch=' + ch.id + '">用本章组卷模考</a>' +
      (ch.id < A.CHAPTERS.length ? '<a class="btn btn--ghost" href="#/chapter/' + A.CHAPTERS[A.CHAPTERS.indexOf(ch) + 1].id + '">下一章：' + esc(A.CHAPTERS[A.CHAPTERS.indexOf(ch) + 1].title) + '</a>' : '<a class="btn btn--ghost" href="#/cheats">去速查手册</a>') +
      '</div></section>' + lcSec + '</div></div></div>';

    A.render(html);
    lcBind(document.getElementById('view'));
    bindToc(ch);
    var target = params.sec;
    if (target) {
      var el = document.getElementById('sec-' + target);
      if (el) window.setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
    }
  }

  function bindToc(ch) {
    var links = Array.prototype.slice.call(document.querySelectorAll('#toc a[data-sec]'));
    var secs = Array.prototype.slice.call(document.querySelectorAll('.study-sec[data-sec]'));
    function mark(id) {
      links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-sec') === id); });
    }
    if ('IntersectionObserver' in window && secs.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) mark(en.target.getAttribute('data-sec'));
        });
      }, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });
      secs.forEach(function (s) { io.observe(s); });
    }
    links.forEach(function (a) {
      a.addEventListener('click', function () {
        mark(a.getAttribute('data-sec'));
        var t = document.getElementById('sec-' + a.getAttribute('data-sec'));
        if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
    });
  }

  /* ============ 错题本 ============ */
  var wrongUI = { q: '', ch: 'all', sort: 'recent', sel: new Set() };

  function wrong() {
    var html = '<div class="shell page"><div class="page-head rv">' +
      '<div class="page-kicker">MISTAKES</div><h1 class="page-title">错题<em>攻坚区</em></h1>' +
      '<p class="page-sub">答错的题自动进来；重练答对后自动移出。支持搜索、按章筛选、批量重练、查看解析与撤销删除。</p></div>' +
      '<div class="toolbar rv">' +
      '<input class="inp grow" id="wq" type="search" placeholder="搜索题干、考点或解析" value="' + esc(wrongUI.q) + '">' +
      '<select class="inp" id="wch"><option value="all">全部章节</option>' +
      A.CHAPTERS.map(function (c) { return '<option value="' + c.id + '"' + (wrongUI.ch === String(c.id) ? ' selected' : '') + '>' + c.id + ' · ' + esc(c.title) + '</option>'; }).join('') +
      '</select>' +
      '<select class="inp" id="wsort">' +
      [['recent', '最近错的'], ['times', '错得最多'], ['ch', '按章节'], ['diff', '难度高到低']].map(function (x) {
        return '<option value="' + x[0] + '"' + (wrongUI.sort === x[0] ? ' selected' : '') + '>' + x[1] + '</option>';
      }).join('') + '</select>' +
      '<button class="btn btn--sm" id="wAll" type="button">全选</button>' +
      '<button class="btn btn--sm btn--primary" id="wDrill" type="button">重练全部</button>' +
      '</div><div id="wList"></div><div id="wBulk"></div></div>';
    A.render(html);
    paintWrong();
    document.getElementById('wq').addEventListener('input', function () { wrongUI.q = this.value; paintWrong(); });
    document.getElementById('wch').addEventListener('change', function () { wrongUI.ch = this.value; wrongUI.sel.clear(); paintWrong(); });
    document.getElementById('wsort').addEventListener('change', function () { wrongUI.sort = this.value; paintWrong(); });
    document.getElementById('wAll').addEventListener('click', function () {
      var list = wrongList();
      if (wrongUI.sel.size === list.length) wrongUI.sel.clear();
      else list.forEach(function (x) { wrongUI.sel.add(x.k); });
      paintWrong();
    });
    document.getElementById('wDrill').addEventListener('click', function () {
      var list = wrongList();
      if (!list.length) { A.toast('错题本是空的'); return; }
      A.nav('/practice?keys=' + encodeURIComponent(list.map(function (x) { return x.k; }).join(',')));
    });
  }

  function wrongList() {
    var q = A.norm(wrongUI.q);
    var list = Object.keys(A.state.wrong).map(function (k) {
      return { k: k, w: A.state.wrong[k], e: A.QMAP.get(k) };
    }).filter(function (x) { return x.e; });
    if (wrongUI.ch !== 'all') list = list.filter(function (x) { return String(x.e.ch.id) === wrongUI.ch; });
    if (q) list = list.filter(function (x) {
      return A.norm(x.e.q.stem + ' ' + (x.e.q.point || '') + ' ' + x.e.q.why + ' ' + x.e.ch.title).indexOf(q) >= 0;
    });
    if (wrongUI.sort === 'recent') list.sort(function (a, b) { return b.w.last - a.w.last; });
    if (wrongUI.sort === 'times') list.sort(function (a, b) { return b.w.times - a.w.times; });
    if (wrongUI.sort === 'ch') list.sort(function (a, b) { return a.e.ch.id - b.e.ch.id || a.e.q.n - b.e.q.n; });
    if (wrongUI.sort === 'diff') list.sort(function (a, b) { return (b.e.q.diff || 3) - (a.e.q.diff || 3); });
    return list;
  }

  function paintWrong() {
    var list = wrongList();
    var host = document.getElementById('wList');
    if (!list.length) {
      host.innerHTML = '<div class="empty"><h3>' + (Object.keys(A.state.wrong).length ? '没有匹配的错题' : '错题本是空的') + '</h3>' +
        '<p>' + (Object.keys(A.state.wrong).length ? '换个关键词或章节试试。' : '做错的题会自动收进来。先去刷一组题，系统会替你记录。') + '</p>' +
        '<a class="btn btn--primary" href="#/practice">开始刷题</a></div>';
      document.getElementById('wBulk').innerHTML = '';
      return;
    }
    host.innerHTML = '<div class="row-list">' + list.map(function (x) {
      var on = wrongUI.sel.has(x.k);
      return '<div class="row' + (on ? ' is-sel' : '') + '"' + hueStyle(x.e.ch) + ' data-k="' + x.k + '">' +
        '<label class="row-check"><input type="checkbox" data-sel="' + x.k + '"' + (on ? ' checked' : '') + ' aria-label="选择第' + x.e.q.n + '题"></label>' +
        '<div class="row-main"><div class="row-title">第' + x.e.ch.id + '章 第' + x.e.q.n + '题 · ' + esc(x.e.q.point || '') + '</div>' +
        '<div class="row-meta"><span class="pill pill--hue">' + esc(x.e.ch.title) + '</span><span class="pill">' + A.typeName(x.e.q.type) + '</span>' +
        '<span class="pill pill--danger">错 ' + x.w.times + ' 次</span><span>' + esc(A.dateText(x.w.last)) + '</span>' +
        A.diffHtml(x.e.q.diff) +
        '<span class="pill">正确答案 ' + esc(A.correctText(x.e.q)) + '</span></div>' +
        '<div class="row-body">' + esc(x.e.q.stem) + '</div></div>' +
        '<div class="row-acts">' +
        '<button class="btn btn--sm" type="button" data-detail="' + x.k + '">解析</button>' +
        '<a class="btn btn--sm" href="#/practice?keys=' + x.k + '">重练</a>' +
        '<button class="btn btn--sm" type="button" data-clear="' + x.k + '">已掌握</button>' +
        '<button class="btn btn--sm btn--danger" type="button" data-del="' + x.k + '">删除</button>' +
        '</div></div>';
    }).join('') + '</div>';

    host.querySelectorAll('[data-sel]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var k = cb.getAttribute('data-sel');
        if (cb.checked) wrongUI.sel.add(k); else wrongUI.sel.delete(k);
        paintWrong();
      });
    });
    host.querySelectorAll('[data-detail]').forEach(function (b) {
      b.addEventListener('click', function () { detailDrawer(b.getAttribute('data-detail')); });
    });
    host.querySelectorAll('[data-clear]').forEach(function (b) {
      b.addEventListener('click', function () { removeWrong([b.getAttribute('data-clear')], '已移出错题本'); });
    });
    host.querySelectorAll('[data-del]').forEach(function (b) {
      b.addEventListener('click', function () { removeWrong([b.getAttribute('data-del')], '已删除 1 条错题'); });
    });
    paintWrongBulk();
    if (window.FX) window.FX.afterRender(host);
  }

  function paintWrongBulk() {
    var host = document.getElementById('wBulk');
    var n = wrongUI.sel.size;
    if (!n) { host.innerHTML = ''; return; }
    host.innerHTML = '<div class="bulk-bar"><b>已选 ' + n + ' 题</b>' +
      '<button class="btn btn--sm btn--primary" type="button" id="wbDrill">重练这些</button>' +
      '<button class="btn btn--sm" type="button" id="wbClear">标为已掌握</button>' +
      '<button class="btn btn--sm btn--danger" type="button" id="wbDel">删除</button>' +
      '<span class="spacer"></span><button class="btn btn--sm btn--ghost" type="button" id="wbNone">取消选择</button></div>';
    document.getElementById('wbDrill').addEventListener('click', function () {
      A.nav('/practice?keys=' + encodeURIComponent(Array.from(wrongUI.sel).join(',')));
    });
    document.getElementById('wbClear').addEventListener('click', function () { removeWrong(Array.from(wrongUI.sel), '已移出 ' + n + ' 条错题'); });
    document.getElementById('wbDel').addEventListener('click', function () { removeWrong(Array.from(wrongUI.sel), '已删除 ' + n + ' 条错题'); });
    document.getElementById('wbNone').addEventListener('click', function () { wrongUI.sel.clear(); paintWrong(); });
  }

  function removeWrong(keys, msg) {
    var backup = {};
    keys.forEach(function (k) { backup[k] = A.state.wrong[k]; delete A.state.wrong[k]; });
    wrongUI.sel.clear();
    A.save(); paintWrong(); syncBadge();
    A.toast(msg, '撤销', function () {
      Object.keys(backup).forEach(function (k) { A.state.wrong[k] = backup[k]; });
      A.save(); paintWrong(); syncBadge();
    });
  }

  /* 题目解析抽屉（错题本 / 速查共用） */
  function questionDetailHtml(e, rec, key) {
    var q = e.q, ch = e.ch;
    var opts = '';
    if (q.type === 'single' || q.type === 'multi') {
      opts = '<div class="opts">' + q.opts.map(function (o, i) {
        var L = A.LETTERS[i];
        var right = String(q.ans).indexOf(L) >= 0;
        return '<div class="opt opt--show' + (right ? ' is-right' : '') + '"><span class="opt-key">' + L + '</span><span>' + A.fmt(o) + '</span></div>';
      }).join('') + '</div>';
    }
    return '<div' + hueStyle(ch) + '>' +
      '<div class="ch-meta"><span class="pill pill--hue">' + esc(ch.title) + '</span><span class="pill">' + A.typeName(q.type) + '</span>' +
      A.diffHtml(q.diff) +
      (rec ? '<span class="pill ' + (rec.ok ? 'pill--ok' : 'pill--danger') + '">上次作答 ' + esc(A.answerText(q, rec.a)) + '</span>' : '') + '</div>' +
      '<p class="q-stem">' + A.fmt(q.stem) + '</p>' +
      (q.code ? A.codeBlock(q.code, '第 ' + ch.id + ' 章 · 第 ' + q.n + ' 题') : '') + opts +
      (q.type === 'code' && q.solution ? '<div class="sol-wrap"><div class="code-q-tip"><b>思路：</b>' + A.fmt(q.hint || '') + '</div>' + A.codeBlock(q.solution, '参考实现') + '</div>' : '') +
      '<div class="verdict verdict--ok"><div class="verdict-head"><span class="tag">答案</span>' + esc(A.correctText(q)) + '</div>' +
      '<div class="verdict-body">' + q.why + '</div>' +
      '<div class="verdict-meta"><span class="pill pill--hue">' + esc(q.point || '') + '</span></div></div>' +
      '<div class="q-actions"><a class="btn btn--primary btn--sm" href="#/practice?keys=' + key + '">重练这题</a>' +
      '<a class="btn btn--sm" href="#/chapter/' + ch.id + '">回到本章考点</a>' +
      '<button class="btn btn--sm" type="button" id="dNote">写笔记</button></div></div>';
  }

  function detailDrawer(k) {
    var e = A.QMAP.get(k);
    if (!e) return;
    var q = e.q, ch = e.ch;
    A.drawer('第 ' + ch.id + ' 章 第 ' + q.n + ' 题', questionDetailHtml(e, A.state.records[k], k), function (host) {
      host.querySelector('#dNote').addEventListener('click', function () {
        A.closeDrawer();
        noteEditor(null, { ch: ch.id, title: '第' + ch.id + '章 第' + q.n + '题 · ' + (q.point || ''), body: '题目：' + q.stem + '\n正确答案：' + A.correctText(q) + '\n我的理解：' });
      });
    });
  }

  /* ============ 笔记 ============ */
  var noteUI = { q: '', ch: 'all' };

  function notes(params, query) {
    if (query && query.ch) noteUI.ch = String(query.ch);
    var html = '<div class="shell page"><div class="page-head rv">' +
      '<div class="page-kicker">NOTES</div><h1 class="page-title">我的<em>错题笔记</em></h1>' +
      '<p class="page-sub">把易错点、口诀和自己的理解记下来。笔记保存在本机浏览器，可随时导出为 Markdown。</p></div>' +
      '<div class="toolbar rv">' +
      '<input class="inp grow" id="nq" type="search" placeholder="搜索笔记标题或正文" value="' + esc(noteUI.q) + '">' +
      '<select class="inp" id="nch"><option value="all">全部章节</option>' +
      A.CHAPTERS.map(function (c) { return '<option value="' + c.id + '"' + (noteUI.ch === String(c.id) ? ' selected' : '') + '>' + c.id + ' · ' + esc(c.title) + '</option>'; }).join('') +
      '</select>' +
      '<button class="btn btn--sm btn--primary" id="nNew" type="button">新建笔记</button>' +
      '<button class="btn btn--sm" id="nExport" type="button">导出 Markdown</button>' +
      '</div><div id="nList"></div></div>';
    A.render(html);
    paintNotes();
    document.getElementById('nq').addEventListener('input', function () { noteUI.q = this.value; paintNotes(); });
    document.getElementById('nch').addEventListener('change', function () { noteUI.ch = this.value; paintNotes(); });
    document.getElementById('nNew').addEventListener('click', function () { noteEditor(null, { ch: noteUI.ch === 'all' ? 1 : Number(noteUI.ch) }); });
    document.getElementById('nExport').addEventListener('click', exportNotes);
  }

  function noteList() {
    var q = A.norm(noteUI.q);
    var list = (A.state.notes || []).slice();
    if (noteUI.ch !== 'all') list = list.filter(function (n) { return String(n.ch) === noteUI.ch; });
    if (q) list = list.filter(function (n) { return A.norm((n.title || '') + ' ' + (n.body || '')).indexOf(q) >= 0; });
    return list.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
  }

  function paintNotes() {
    var list = noteList();
    var host = document.getElementById('nList');
    if (!list.length) {
      host.innerHTML = '<div class="empty"><h3>' + ((A.state.notes || []).length ? '没有匹配的笔记' : '还没有笔记') + '</h3>' +
        '<p>刷题时点「记笔记」，或者在错题本里为某道题写一条。</p>' +
        '<button class="btn btn--primary" type="button" id="nNew2">新建笔记</button></div>';
      var b = document.getElementById('nNew2');
      if (b) b.addEventListener('click', function () { noteEditor(null, { ch: noteUI.ch === 'all' ? 1 : Number(noteUI.ch) }); });
      return;
    }
    host.innerHTML = '<div class="row-list">' + list.map(function (n) {
      var ch = chById(n.ch) || A.CHAPTERS[0];
      return '<div class="row"' + hueStyle(ch) + '>' +
        '<span class="ch-glyph">' + esc(ch.glyph) + '</span>' +
        '<div class="row-main"><div class="row-title">' + esc(n.title || '未命名笔记') + '</div>' +
        '<div class="row-meta"><span class="pill pill--hue">' + esc(ch.title) + '</span><span>' + esc(A.dateText(n.at)) + '</span></div>' +
        '<div class="row-body">' + esc(n.body || '') + '</div></div>' +
        '<div class="row-acts">' +
        '<button class="btn btn--sm" type="button" data-nedit="' + n.id + '">编辑</button>' +
        '<button class="btn btn--sm btn--danger" type="button" data-ndel="' + n.id + '">删除</button>' +
        '</div></div>';
    }).join('') + '</div>';
    host.querySelectorAll('[data-nedit]').forEach(function (b) {
      b.addEventListener('click', function () {
        var n = A.state.notes.filter(function (x) { return x.id === b.getAttribute('data-nedit'); })[0];
        if (n) noteEditor(n);
      });
    });
    host.querySelectorAll('[data-ndel]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-ndel');
        var idx = A.state.notes.findIndex(function (x) { return x.id === id; });
        if (idx < 0) return;
        var backup = A.state.notes[idx];
        A.state.notes.splice(idx, 1);
        A.save(); paintNotes();
        A.toast('已删除这条笔记', '撤销', function () { A.state.notes.splice(idx, 0, backup); A.save(); paintNotes(); });
      });
    });
  }

  function noteEditor(note, preset) {
    preset = preset || {};
    var isNew = !note;
    var chId = note ? note.ch : (preset.ch || 1);
    var title = note ? note.title : (preset.title || '');
    var body = note ? note.body : (preset.body || '');
    var html = '<div class="prose" style="font-size:.92rem">' +
      '<div class="ctrl" style="border:0;padding-top:0"><div class="ctrl-label"><span>所属章节</span></div>' +
      '<select class="inp" id="neCh">' + A.CHAPTERS.map(function (c) {
        return '<option value="' + c.id + '"' + (Number(chId) === c.id ? ' selected' : '') + '>' + c.id + ' · ' + esc(c.title) + '</option>';
      }).join('') + '</select></div>' +
      '<div class="ctrl"><div class="ctrl-label"><span>标题</span></div>' +
      '<input class="inp" id="neTitle" type="text" value="' + esc(title) + '" placeholder="例如：指针与数组的区别"></div>' +
      '<div class="ctrl"><div class="ctrl-label"><span>正文</span></div>' +
      '<textarea class="inp" id="neBody" style="min-height:220px" placeholder="写下你的理解、口诀或错因…">' + esc(body) + '</textarea></div>' +
      '<div class="q-actions"><button class="btn btn--primary" type="button" id="neSave">保存笔记</button>' +
      (isNew ? '' : '<button class="btn btn--danger" type="button" id="neDel">删除</button>') +
      '<button class="btn btn--ghost" type="button" data-close>取消</button></div></div>';
    A.drawer(isNew ? '新建笔记' : '编辑笔记', html, function (host) {
      host.querySelector('#neSave').addEventListener('click', function () {
        var t = host.querySelector('#neTitle').value.trim();
        var b = host.querySelector('#neBody').value;
        var c = Number(host.querySelector('#neCh').value) || 1;
        if (!t && !b.trim()) { A.toast('标题和正文至少写一项'); return; }
        if (isNew) {
          A.state.notes.push({ id: 'n' + Date.now() + Math.floor(Math.random() * 1000), ch: c, title: t || '未命名笔记', body: b, at: Date.now() });
        } else {
          note.ch = c; note.title = t || '未命名笔记'; note.body = b; note.at = Date.now();
        }
        A.save();
        A.closeDrawer();
        A.toast('笔记已保存');
        if (A.current().parts[0] === 'notes') paintNotes();
      });
      var del = host.querySelector('#neDel');
      if (del) del.addEventListener('click', function () {
        A.state.notes = A.state.notes.filter(function (x) { return x !== note; });
        A.save(); A.closeDrawer(); A.toast('笔记已删除');
        if (A.current().parts[0] === 'notes') paintNotes();
      });
    });
  }

  function exportNotes() {
    var list = noteList();
    if (!list.length) { A.toast('没有可导出的笔记'); return; }
    var text = '# C 语言刷题台 · 笔记\n\n导出时间：' + A.dateText(Date.now()) + '\n\n' + list.map(function (n) {
      var ch = chById(n.ch);
      return '## ' + (n.title || '未命名笔记') + '\n\n> 第 ' + n.ch + ' 章 ' + (ch ? ch.title : '') + ' · ' + A.dateText(n.at) + '\n\n' + (n.body || '') + '\n';
    }).join('\n---\n\n');
    A.download('C语言刷题笔记.md', text, 'text/markdown');
    A.toast('已导出 ' + list.length + ' 条笔记');
  }

  /* ============ 速查手册 ============ */
  function cheats() {
    var S = A.D;
    var groups = S.cheats || [];
    var nav = groups.map(function (g) { return '<a href="#/cheats" data-jump="cheat-' + g.id + '">' + esc(g.title) + '</a>'; }).join('');
    var html = '<div class="shell page"><div class="page-head rv">' +
      '<div class="page-kicker">CHEAT SHEET</div><h1 class="page-title">考前<em>速查手册</em></h1>' +
      '<p class="page-sub">运算符优先级、格式化占位符、文件函数、宏陷阱、未定义行为清单与声明读法。输入关键词可即时过滤表格行。</p></div>' +
      '<div class="toolbar rv"><input class="inp grow" id="cheatFilter" type="search" placeholder="过滤速查条目，例如 sizeof、fopen、优先级、printf"></div>' +
      '<nav class="cheat-nav rv" aria-label="速查分组">' + nav + '</nav>' +
      groups.map(function (g) {
        return '<section class="cheat-sec rv" id="cheat-' + g.id + '" style="--hue:' + g.hue + '"><div class="k">' + esc(g.kicker) + '</div>' +
          '<h2>' + esc(g.title) + '</h2><div class="prose">' + g.html + '</div></section>';
      }).join('') + '</div>';
    A.render(html);
    var inp = document.getElementById('cheatFilter');
    inp.addEventListener('input', function () { filterCheats(this.value); });
    document.querySelectorAll('.cheat-nav a[data-jump]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var t = document.getElementById(a.getAttribute('data-jump'));
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function filterCheats(kw) {
    var q = A.norm(kw);
    document.querySelectorAll('.cheat-sec').forEach(function (sec) {
      var any = false;
      sec.querySelectorAll('tbody tr').forEach(function (tr) {
        var hit = !q || A.norm(tr.textContent).indexOf(q) >= 0;
        tr.hidden = !hit;
        if (hit) any = true;
      });
      sec.querySelectorAll('.kv, .gl-item').forEach(function (el) {
        var hit = !q || A.norm(el.textContent).indexOf(q) >= 0;
        el.hidden = !hit;
        if (hit) any = true;
      });
      var hasRows = sec.querySelectorAll('tbody tr').length > 0 || sec.querySelectorAll('.kv, .gl-item').length > 0;
      if (!hasRows) {
        any = !q || A.norm(sec.textContent).indexOf(q) >= 0;
      } else if (q) {
        // 表格有命中，或者段落文字本身有命中，都显示
        if (!any && A.norm(sec.textContent).indexOf(q) >= 0) any = true;
      }
      sec.hidden = !any;
    });
  }

  /* ============ 统计 ============ */
  function stats() {
    var o = A.overall();
    var ds = A.diffStats();
    var lcs = A.lcStats();
    var hist = (A.state.exams || []).slice().sort(function (a, b) { return a.at - b.at; }).slice(-10);

    var chRows = A.CHAPTERS.map(function (ch) {
      var s = A.chapterStats(ch);
      return '<div class="hbar"' + hueStyle(ch) + '><span class="hbar-k">' + esc(ch.glyph) + ' 章</span>' +
        '<div class="bar" style="--hue:' + ch.hue + '"><i style="width:' + s.pct + '%"></i></div>' +
        '<span class="hbar-v">' + s.done + '/' + s.total + (s.done ? ' · ' + s.acc + '%' : '') + '</span></div>';
    }).join('');

    var diffRows = [1, 2, 3, 4, 5].map(function (d) {
      var x = ds[d];
      var pct = x.total ? Math.round(x.done / x.total * 100) : 0;
      var hue = d <= 2 ? '#16c784' : d === 3 ? '#ffb020' : d === 4 ? '#ff2d78' : '#ff3b5c';
      return '<div class="hbar" style="--hue:' + hue + '"><span class="hbar-k">' + '★'.repeat(d) + '</span>' +
        '<div class="bar" style="--hue:' + hue + '"><i style="width:' + pct + '%"></i></div>' +
        '<span class="hbar-v">' + x.done + '/' + x.total + (x.done ? ' · ' + Math.round(x.right / x.done * 100) + '%' : '') + '</span></div>';
    }).join('');

    var types = ['single', 'multi', 'blank', 'code'].map(function (t) {
      var total = 0, done = 0, right = 0;
      A.CHAPTERS.forEach(function (ch) {
        ch.questions.forEach(function (q) {
          if (q.type !== t) return;
          total++;
          var r = A.state.records[ch.id + '-' + q.n];
          if (r) { done++; if (r.ok) right++; }
        });
      });
      return '<tr><td>' + A.typeName(t) + '</td><td class="num">' + total + '</td><td class="num">' + done + '</td>' +
        '<td class="num">' + (done ? Math.round(right / done * 100) + '%' : '—') + '</td></tr>';
    }).join('');

    var bars = hist.length ? '<div class="chart-bars">' + hist.map(function (h) {
      var hue = h.pct >= h.pass ? 'var(--ok)' : 'var(--danger)';
      return '<div class="cb" title="' + esc(A.dateText(h.at)) + ' · ' + h.pct + ' 分"><b>' + h.pct + '</b>' +
        '<i style="height:' + Math.max(3, Math.round(h.pct * 0.9)) + '%;background:linear-gradient(180deg,' + hue + ',color-mix(in srgb,' + hue + ' 55%, #0a0b0f))"></i>' +
        '<span>' + esc(A.dateText(h.at).slice(5, 10)) + '</span></div>';
    }).join('') + '</div>' : '<div class="empty"><h3>还没有模考成绩</h3><p>完成一场 120 分钟模考后，这里会显示成绩趋势。</p><a class="btn btn--primary" href="#/exam">去模考</a></div>';

    var wrongByCh = A.CHAPTERS.map(function (ch) {
      var n = Object.keys(A.state.wrong).filter(function (k) { var e = A.QMAP.get(k); return e && e.ch.id === ch.id; }).length;
      return { ch: ch, n: n };
    }).filter(function (x) { return x.n > 0; });

    var html = '<div class="shell page"><div class="page-head rv">' +
      '<div class="page-kicker">STATISTICS</div><h1 class="page-title">学习<em>统计</em></h1>' +
      '<p class="page-sub">数据全部保存在本机浏览器。看清哪一章、哪一档难度、哪一种题型在拖后腿。</p></div>' +

      '<div class="stat-cards">' +
      '<div class="q-card" style="--hue:#3d5afe"><b>' + o.done + '<small style="font-size:.9rem;color:var(--text-3)"> / ' + o.total + '</small></b><span>已练题目</span><small>覆盖率 ' + o.pct + '%</small></div>' +
      '<div class="q-card" style="--hue:#ffb020"><b>' + (o.done ? o.acc + '%' : '—') + '</b><span>总正确率</span><small>答对 ' + o.right + ' 题</small></div>' +
      '<div class="q-card" style="--hue:#ff2d78"><b>' + o.wrong + '</b><span>错题本待攻克</span><small>覆盖 ' + wrongByCh.length + ' 章</small></div>' +
      '<div class="q-card" style="--hue:#00c2a8"><b>' + o.exams + '</b><span>模考次数</span><small>' + (hist.length ? '最近 ' + hist[hist.length - 1].pct + ' 分' : '暂无成绩') + '</small></div>' +
      '</div>' +

      '<div class="grid grid--2">' +
      '<div class="q-card rv" style="--hue:#3d5afe"><h3 style="margin-bottom:.8rem">各章掌握度</h3>' + chRows + '</div>' +
      '<div class="q-card rv" style="--hue:#ff2d78"><h3 style="margin-bottom:.8rem">难度分布（已练 / 总量 · 正确率）</h3>' + diffRows +
      '<p class="page-sub" style="font-size:.78rem;margin-top:.6rem">难度 4–5 星是拉开差距的部分：未定义行为、指针算术、宏展开、内存对齐与文件边界。</p></div>' +
      '</div>' +

      '<div class="grid grid--2" style="margin-top:1.1rem">' +
      '<div class="q-card rv" style="--hue:#00c2a8"><h3 style="margin-bottom:.6rem">题型正确率</h3>' +
      '<div class="tbl" style="margin-top:.4rem"><table><thead><tr><th>题型</th><th class="num">题量</th><th class="num">已练</th><th class="num">正确率</th></tr></thead><tbody>' + types + '</tbody></table></div></div>' +
      '<div class="q-card rv" style="--hue:#ffb020"><h3 style="margin-bottom:.6rem">最近模考成绩</h3>' + bars + '</div>' +
      '</div>' +

      '<div class="q-card rv" style="--hue:#f5a524;margin-top:1.1rem"><div class="lc-stats-head"><div><h3>配套 LeetCode 题单</h3>' +
      '<p class="page-sub" style="font-size:.8rem;margin:.2rem 0 0">已 AC ' + lcs.done + ' / ' + lcs.total + ' 题 · 简单 ' + lcs.byDiff[1].done + '/' + lcs.byDiff[1].total +
      ' · 中等 ' + lcs.byDiff[2].done + '/' + lcs.byDiff[2].total + ' · 困难 ' + lcs.byDiff[3].done + '/' + lcs.byDiff[3].total + '</p></div>' +
      '<a class="btn btn--sm" href="#/leetcode">打开题单</a></div>' +
      '<div class="lc-summary lc-summary--flat">' + lcSummaryHtml() + '</div></div>' +

      '<div class="sec-head rv"><div><h2>数据管理</h2><p>记录只存在当前浏览器；换设备或清缓存前先导出</p></div></div>' +
      '<div class="q-card rv" style="--hue:#8b5cf6"><div class="q-actions" style="margin-top:0">' +
      '<button class="btn btn--sm btn--primary" type="button" id="stExport">导出学习数据 JSON</button>' +
      '<button class="btn btn--sm btn--danger" type="button" id="stReset">清空全部记录</button>' +
      '<span class="pill">存储键 ' + esc('c-arena-study-v1') + '</span></div>' +
      '<p class="page-sub" style="font-size:.8rem;margin-top:.7rem">导出内容包含作答记录、错题本、笔记、模考成绩与设置，可留作备份。</p></div>' +
      '</div>';

    A.render(html);

    document.getElementById('stExport').addEventListener('click', function () {
      A.download('c-arena-progress-' + A.dateText(Date.now()).slice(0, 10) + '.json', JSON.stringify({ v: 1, at: Date.now(), state: A.state }, null, 2), 'application/json');
      A.toast('已导出学习数据');
    });
    document.getElementById('stReset').addEventListener('click', function () {
      var backup = JSON.parse(JSON.stringify(A.state));
      A.state.records = {}; A.state.wrong = {}; A.state.exams = []; A.state.notes = []; A.state.marks = {};
      A.state.lastPractice = null; A.state.lastExam = null;
      A.save(); syncBadge(); stats();
      A.toast('已清空全部学习记录', '撤销', function () { Object.assign(A.state, backup); A.save(); syncBadge(); stats(); });
    });
  }

  /* ============ 搜索 ============ */
  var index = null;
  function buildIndex() {
    if (index) return index;
    index = [];
    A.CHAPTERS.forEach(function (ch) {
      index.push({ kind: '章节', hue: ch.hue, title: '第 ' + ch.id + ' 章 ' + ch.title, snip: ch.tagline, href: '#/chapter/' + ch.id, text: ch.title + ' ' + ch.subtitle + ' ' + ch.tagline + ' ' + ch.lead });
      (ch.sections || []).forEach(function (sec) {
        var plain = sec.html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
        index.push({ kind: '考点', hue: ch.hue, title: sec.title, snip: plain.slice(0, 90), href: '#/chapter/' + ch.id + '/' + sec.id, text: sec.title + ' ' + sec.kicker + ' ' + plain });
      });
      (ch.questions || []).forEach(function (q) {
        var plain = String(q.why || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
        index.push({
          kind: '题目', hue: ch.hue, title: '第 ' + ch.id + ' 章 第 ' + q.n + ' 题 · ' + (q.point || ''),
          snip: q.stem, href: '#/practice?keys=' + ch.id + '-' + q.n,
          text: q.stem + ' ' + (q.opts || []).join(' ') + ' ' + (q.point || '') + ' ' + plain + ' ' + (q.code || '')
        });
      });
    });
    (A.D.cheats || []).forEach(function (g) {
      var plain = g.html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      index.push({ kind: '速查', hue: g.hue, title: g.title, snip: plain.slice(0, 90), href: '#/cheats', text: g.title + ' ' + g.kicker + ' ' + plain });
    });
    (A.LC || []).forEach(function (g) {
      var ch = chById(g.ch);
      (g.items || []).forEach(function (it) {
        index.push({
          kind: 'LeetCode', hue: ch ? ch.hue : '#f5a524',
          title: String(it.id) + '. ' + it.title + '（' + lcDiffName(it.diff) + '）',
          snip: it.point + ' · ' + it.hint,
          href: '#/leetcode?q=' + encodeURIComponent(it.title),
          text: String(it.id) + ' ' + it.title + ' ' + it.point + ' ' + it.hint + ' ' + it.slug + ' ' + (ch ? ch.title : '')
        });
      });
    });
    return index;
  }

  var searchCur = 0, searchHits = [];
  function openSearch() {
    var host = document.getElementById('search');
    host.innerHTML = '<div class="search-scrim" data-sclose></div><div class="search-box">' +
      '<input class="search-input" id="sInput" type="search" placeholder="搜索题目、考点、速查（如 指针、sizeof、宏、fopen）…" autocomplete="off">' +
      '<div class="search-results" id="sResults"></div>' +
      '<div class="search-foot"><span>↑↓ 选择</span><span>Enter 打开</span><span>Esc 关闭</span><span id="sCount"></span></div></div>';
    host.classList.add('is-on');
    document.body.classList.add('no-scroll');
    var inp = document.getElementById('sInput');
    inp.focus();
    host.querySelector('[data-sclose]').addEventListener('click', closeSearch);
    inp.addEventListener('input', function () { runSearch(inp.value); });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); moveSearch(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveSearch(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); openHit(); }
      else if (e.key === 'Escape') { closeSearch(); }
    });
    runSearch('');
  }
  function closeSearch() {
    var host = document.getElementById('search');
    host.classList.remove('is-on'); host.innerHTML = '';
    document.body.classList.remove('no-scroll');
  }
  function runSearch(kw) {
    var q = A.norm(kw);
    var all = buildIndex();
    searchHits = !q ? all.filter(function (x) { return x.kind === '章节'; })
      : all.map(function (x) {
        var t = A.norm(x.text);
        var i = t.indexOf(q);
        if (i < 0) return null;
        return { hit: x, score: (A.norm(x.title).indexOf(q) >= 0 ? 0 : 100) + i };
      }).filter(Boolean).sort(function (a, b) { return a.score - b.score; }).slice(0, 40).map(function (x) { return x.hit; });
    searchCur = 0;
    var host = document.getElementById('sResults');
    document.getElementById('sCount').textContent = searchHits.length + ' 条结果';
    if (!searchHits.length) { host.innerHTML = '<div class="empty" style="border:0"><h3>没有找到</h3><p>试试「指针」「sizeof」「宏」「fopen」「switch」。</p></div>'; return; }
    host.innerHTML = searchHits.map(function (h, i) {
      return '<a class="sr-item' + (i === 0 ? ' is-cur' : '') + '" style="--hue:' + h.hue + '" href="' + h.href + '" data-i="' + i + '">' +
        '<div class="sr-kind">' + esc(h.kind) + '</div><div class="sr-title">' + esc(h.title) + '</div>' +
        '<div class="sr-snip">' + markHit(h.snip, kw) + '</div></a>';
    }).join('');
    host.querySelectorAll('.sr-item').forEach(function (el) {
      el.addEventListener('click', function () { closeSearch(); });
      el.addEventListener('mouseenter', function () { searchCur = Number(el.getAttribute('data-i')); paintSearchCur(); });
    });
  }
  function markHit(text, kw) {
    var safe = esc(text);
    if (!kw) return safe;
    var i = safe.toLowerCase().indexOf(kw.toLowerCase());
    if (i < 0) return safe;
    return safe.slice(0, i) + '<mark>' + safe.slice(i, i + kw.length) + '</mark>' + safe.slice(i + kw.length);
  }
  function moveSearch(d) {
    if (!searchHits.length) return;
    searchCur = (searchCur + d + searchHits.length) % searchHits.length;
    paintSearchCur();
    var el = document.querySelector('.sr-item.is-cur');
    if (el) el.scrollIntoView({ block: 'nearest' });
  }
  function paintSearchCur() {
    document.querySelectorAll('.sr-item').forEach(function (el) {
      el.classList.toggle('is-cur', Number(el.getAttribute('data-i')) === searchCur);
    });
  }
  function openHit() {
    var h = searchHits[searchCur];
    if (!h) return;
    closeSearch();
    A.nav(h.href.replace(/^#/, ''));
  }

  /* ============ 徽标 ============ */
  function syncBadge() {
    var b = document.getElementById('wrongBadge');
    if (!b) return;
    var n = Object.keys(A.state.wrong).length;
    b.textContent = n; b.hidden = n === 0;
  }

  window.Views = {
    home: home, chapters: chapters, chapter: chapter, wrong: wrong, notes: notes, cheats: cheats, leetcode: leetcode, stats: stats,
    openSearch: openSearch, closeSearch: closeSearch, syncBadge: syncBadge,
    detailDrawer: detailDrawer, questionDetailHtml: questionDetailHtml, noteEditor: noteEditor,
    chById: chById, typeName: A.typeName
  };

  A.addRoute('/', home);
  A.addRoute('/chapters', chapters);
  A.addRoute('/chapter', function () { A.nav('/chapter/1', true); });
  A.addRoute('/chapter/:id', chapter);
  A.addRoute('/chapter/:id/:sec', chapter);
  A.addRoute('/wrong', wrong);
  A.addRoute('/notes', notes);
  A.addRoute('/cheats', cheats);
  A.addRoute('/leetcode', leetcode);
  A.addRoute('/stats', stats);
})();
