/* 视觉动效与启动：Three.js 点阵地形 + GSAP 入场 + 2D 星图回退 */
window.FX = (function () {
  'use strict';
  var A = window.App;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function gsapOn() { return !!(window.gsap && !reduce); }

  /* ============================================================
     2D 星图（WebGL / Three.js 不可用时的回退）
     ============================================================ */
  var H = { c: null, ctx: null, w: 0, h: 0, dpr: 1, nodes: [], pulses: [], raf: 0, visible: true, mx: -9999, my: -9999, last: 0, io: null };

  function palette() {
    var dark = document.documentElement.classList.contains('dark');
    return dark
      ? { node: '#ffb224', edge: [255, 178, 36], hot: '#5fd7ff', warm: '#ff8a5c', glow: 'rgba(255,178,36,' }
      : { node: '#b45309', edge: [180, 83, 9], hot: '#0f766e', warm: '#c2410c', glow: 'rgba(180,83,9,' };
  }

  function hero2D(staticOnly) {
    var c = document.getElementById('heroCanvas');
    stopHero();
    if (!c) return;
    H.c = c;
    H.ctx = c.getContext('2d');
    sizeHero();
    var count = Math.max(26, Math.min(78, Math.round(H.w * H.h / 16000)));
    H.nodes = [];
    for (var i = 0; i < count; i++) {
      H.nodes.push({
        x: Math.random() * H.w, y: Math.random() * H.h,
        vx: (Math.random() - .5) * .16, vy: (Math.random() - .5) * .16,
        r: 1.1 + Math.random() * 2.1, ph: Math.random() * Math.PI * 2,
        kind: Math.random() < .16 ? 1 : Math.random() < .3 ? 2 : 0
      });
    }
    H.pulses = [];
    H.visible = true;
    if (H.io) H.io.disconnect();
    H.io = new IntersectionObserver(function (en) {
      H.visible = en[0].isIntersecting && !document.hidden;
      if (H.visible) startHero(); else stopHero();
    }, { threshold: 0 });
    H.io.observe(c);
    c.addEventListener('pointermove', onPointer);
    c.addEventListener('pointerleave', function () { H.mx = -9999; H.my = -9999; });
    if (reduce || staticOnly) { drawHero(0); return; }
    startHero();
  }

  function onPointer(e) {
    var r = H.c.getBoundingClientRect();
    H.mx = e.clientX - r.left; H.my = e.clientY - r.top;
  }

  function sizeHero() {
    if (!H.c) return;
    H.dpr = Math.min(window.devicePixelRatio || 1, 2);
    H.w = H.c.clientWidth; H.h = H.c.clientHeight;
    H.c.width = Math.round(H.w * H.dpr);
    H.c.height = Math.round(H.h * H.dpr);
    H.ctx.setTransform(H.dpr, 0, 0, H.dpr, 0, 0);
  }

  function startHero() {
    if (H.raf || !H.ctx) return;
    H.last = performance.now();
    H.raf = window.requestAnimationFrame(tick);
  }
  function stopHero() {
    if (H.raf) { window.cancelAnimationFrame(H.raf); H.raf = 0; }
  }
  function tick(ts) {
    H.raf = window.requestAnimationFrame(tick);
    var dt = Math.min(48, ts - H.last);
    H.last = ts;
    drawHero(dt);
  }

  function drawHero(dt) {
    var ctx = H.ctx;
    if (!ctx) return;
    var p = palette();
    ctx.clearRect(0, 0, H.w, H.h);
    var n = H.nodes, i, j;
    var step = dt / 16.67;

    for (i = 0; i < n.length; i++) {
      var a = n[i];
      a.x += a.vx * step; a.y += a.vy * step; a.ph += .018 * step;
      if (a.x < -20) a.x = H.w + 20; if (a.x > H.w + 20) a.x = -20;
      if (a.y < -20) a.y = H.h + 20; if (a.y > H.h + 20) a.y = -20;
      if (H.mx > -999) {
        var dx = a.x - H.mx, dy = a.y - H.my, d2 = dx * dx + dy * dy;
        if (d2 < 20000 && d2 > 1) {
          var f = (1 - d2 / 20000) * .5;
          a.x += dx / Math.sqrt(d2) * f * step;
          a.y += dy / Math.sqrt(d2) * f * step;
        }
      }
    }

    ctx.lineWidth = 1;
    var links = [];
    for (i = 0; i < n.length; i++) {
      for (j = i + 1; j < n.length; j++) {
        var dx2 = n[i].x - n[j].x, dy2 = n[i].y - n[j].y;
        var d = Math.sqrt(dx2 * dx2 + dy2 * dy2);
        if (d < 138) {
          var al = (1 - d / 138) * .34;
          ctx.strokeStyle = 'rgba(' + p.edge[0] + ',' + p.edge[1] + ',' + p.edge[2] + ',' + al.toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(n[i].x, n[i].y); ctx.lineTo(n[j].x, n[j].y); ctx.stroke();
          if (al > .2) links.push([i, j]);
        }
      }
    }

    if (!reduce && links.length && H.pulses.length < 7 && Math.random() < .06) {
      var L = links[Math.floor(Math.random() * links.length)];
      H.pulses.push({ a: L[0], b: L[1], t: 0, sp: .006 + Math.random() * .012, warm: Math.random() < .3 });
    }
    for (i = H.pulses.length - 1; i >= 0; i--) {
      var pu = H.pulses[i];
      pu.t += pu.sp * step;
      if (pu.t >= 1) { H.pulses.splice(i, 1); continue; }
      var na = n[pu.a], nb = n[pu.b];
      var px = na.x + (nb.x - na.x) * pu.t, py = na.y + (nb.y - na.y) * pu.t;
      var col = pu.warm ? p.warm : p.hot;
      ctx.fillStyle = col;
      ctx.globalAlpha = Math.sin(pu.t * Math.PI) * .95;
      ctx.beginPath(); ctx.arc(px, py, 2.1, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }

    for (i = 0; i < n.length; i++) {
      var b = n[i];
      var breathe = .6 + Math.sin(b.ph) * .4;
      var color = b.kind === 1 ? p.hot : b.kind === 2 ? p.warm : p.node;
      if (b.kind) {
        ctx.fillStyle = p.glow + (.16 * breathe).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 5.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = color;
      ctx.globalAlpha = b.kind ? .95 : .5 + breathe * .35;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  /* ============================================================
     Three.js 点阵地形（首页 hero 背景）
     ============================================================ */
  var T = {
    loading: false, queue: [], failed: false,
    renderer: null, scene: null, camera: null, points: null, geo: null, canvas: null,
    raf: 0, t: 0, mx: 0, my: 0, cx: 0, cy: 0, visible: true, last: 0,
    W: 46, D: 26, pos: null, col: null, xz: null
  };

  function loadThree(cb) {
    if (window.THREE || T.failed) { cb(); return; }
    if (T.loading) { T.queue.push(cb); return; }
    T.loading = true; T.queue.push(cb);
    var s = document.createElement('script');
    s.src = 'assets/vendor/three.min.js';
    s.async = true;
    s.onload = s.onerror = function () {
      T.loading = false;
      if (!window.THREE) T.failed = true;
      var q = T.queue.slice(); T.queue = [];
      q.forEach(function (f) { try { f(); } catch (e) { /* 忽略 */ } });
    };
    document.head.appendChild(s);
  }

  function onPointer3D(e) {
    if (!T.canvas) return;
    var r = T.canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    T.mx = Math.max(-1, Math.min(1, nx));
    T.my = Math.max(-1, Math.min(1, ny));
  }

  function size3D() {
    if (!T.renderer || !T.canvas) return;
    var w = T.canvas.clientWidth || 1, h = T.canvas.clientHeight || 1;
    T.renderer.setSize(w, h, false);
    T.camera.aspect = w / h;
    T.camera.updateProjectionMatrix();
  }

  function update3D(dt) {
    if (!T.geo) return;
    T.t += dt * 0.001;
    var t = T.t;
    var pos = T.pos, col = T.col, xz = T.xz, n = T.W * T.D;
    var dark = document.documentElement.classList.contains('dark');
    var aR = dark ? 255 : 180, aG = dark ? 178 : 83, aB = dark ? 36 : 9;
    var cR = dark ? 50 : 108, cG = dark ? 58 : 98, cB = dark ? 78 : 86;
    for (var k = 0; k < n; k++) {
      var x = xz[k * 2], z = xz[k * 2 + 1];
      var y = Math.sin(x * 0.42 + t * 0.9) * 0.34 + Math.cos(z * 0.36 + t * 0.62) * 0.26 + Math.sin((x + z) * 0.2 + t * 0.45) * 0.16;
      pos[k * 3 + 1] = y;
      var hN = (y + 0.72) / 1.44;
      hN = Math.max(0, Math.min(1, hN));
      hN = hN * hN;
      col[k * 3] = cR + (aR - cR) * hN;
      col[k * 3 + 1] = cG + (aG - cG) * hN;
      col[k * 3 + 2] = cB + (aB - cB) * hN;
    }
    T.geo.attributes.position.needsUpdate = true;
    T.geo.attributes.color.needsUpdate = true;

    T.cx += (T.mx * 1.9 - T.cx) * 0.045;
    T.cy += (T.my * 1.0 - T.cy) * 0.045;
    T.camera.position.x = T.cx;
    T.camera.position.y = 6.2 - T.cy;
    T.camera.lookAt(0, 0, -0.6);
    T.points.material.opacity = dark ? 0.92 : 0.9;
    T.scene.fog.color.setHex(dark ? 0x0a0b0f : 0xf5f1e8);
    T.renderer.render(T.scene, T.camera);
  }

  function tick3D(ts) {
    T.raf = window.requestAnimationFrame(tick3D);
    var dt = Math.min(48, ts - T.last);
    T.last = ts;
    update3D(dt);
  }
  function start3DRaf() {
    if (T.raf || !T.renderer) return;
    T.last = performance.now();
    T.raf = window.requestAnimationFrame(tick3D);
  }
  function stop3DRaf() {
    if (T.raf) { window.cancelAnimationFrame(T.raf); T.raf = 0; }
  }

  function stop3D() {
    stop3DRaf();
    if (T.io) { T.io.disconnect(); T.io = null; }
    if (T.renderer) { try { T.renderer.dispose(); } catch (e) { /* 忽略 */ } }
    if (T.geo) { try { T.geo.dispose(); } catch (e) { /* 忽略 */ } }
    T.renderer = null; T.scene = null; T.camera = null; T.points = null; T.geo = null;
    T.canvas = null; T.pos = null; T.col = null; T.xz = null;
  }

  function start3D(oldCanvas) {
    if (!window.THREE) return false;
    var canvas = null;
    try {
      canvas = document.createElement('canvas');
      canvas.id = 'heroCanvas';
      canvas.setAttribute('aria-hidden', 'true');
      oldCanvas.parentNode.replaceChild(canvas, oldCanvas);
      var THREE = window.THREE;
      var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(48, 1, 0.1, 120);
      camera.position.set(0, 6.2, 14.5);

      var W = T.W, D = T.D, n = W * D, k = 0;
      var pos = new Float32Array(n * 3);
      var col = new Float32Array(n * 3);
      var xz = new Float32Array(n * 2);
      for (var i = 0; i < W; i++) {
        for (var j = 0; j < D; j++) {
          var x = (i - (W - 1) / 2) * 0.58;
          var z = (j - (D - 1) / 2) * 0.58;
          xz[k * 2] = x; xz[k * 2 + 1] = z;
          pos[k * 3] = x; pos[k * 3 + 1] = 0; pos[k * 3 + 2] = z;
          k++;
        }
      }
      var geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      var mat = new THREE.PointsMaterial({ size: 0.062, vertexColors: true, transparent: true, opacity: 0.92, sizeAttenuation: true, depthWrite: false });
      var points = new THREE.Points(geo, mat);
      scene.add(points);
      scene.fog = new THREE.FogExp2(0x0a0b0f, 0.026);

      T.renderer = renderer; T.scene = scene; T.camera = camera; T.points = points; T.geo = geo;
      T.canvas = canvas; T.pos = pos; T.col = col; T.xz = xz;
      T.t = 0; T.mx = 0; T.my = 0; T.cx = 0; T.cy = 0; T.visible = true;

      size3D();
      update3D(0);
      if (T.io) T.io.disconnect();
      T.io = new IntersectionObserver(function (en) {
        T.visible = en[0].isIntersecting && !document.hidden;
        if (T.visible) start3DRaf(); else stop3DRaf();
      }, { threshold: 0 });
      T.io.observe(canvas);
      start3DRaf();
      return true;
    } catch (err) {
      T.failed = true;
      try { if (canvas && canvas.parentNode && oldCanvas) canvas.parentNode.replaceChild(oldCanvas, canvas); } catch (e) { /* 忽略 */ }
      T.renderer = null; T.scene = null; T.camera = null; T.points = null; T.geo = null; T.canvas = null;
      return false;
    }
  }

  /* ---------- 首页入场（GSAP） ---------- */
  function heroIntro() {
    if (!gsapOn()) return;
    var g = window.gsap;
    var hero = document.querySelector('.hero');
    if (!hero) return;
    var tl = g.timeline({ defaults: { ease: 'power3.out' } });
    var eb = hero.querySelector('.hero-eyebrow');
    if (eb) tl.from(eb, { y: 12, autoAlpha: 0, duration: .45 });
    var spans = hero.querySelectorAll('.hero-title > span');
    if (spans.length) tl.from(spans, { y: 36, autoAlpha: 0, duration: .8, stagger: .09 }, '-=.22');
    var desc = hero.querySelector('.hero-desc');
    if (desc) tl.from(desc, { y: 12, autoAlpha: 0, duration: .5 }, '-=.45');
    var ctas = hero.querySelectorAll('.hero-cta > *');
    if (ctas.length) tl.from(ctas, { y: 10, autoAlpha: 0, duration: .4, stagger: .06 }, '-=.34');
    var panel = hero.querySelector('.hero-panel');
    if (panel) tl.from(panel, { y: 18, autoAlpha: 0, duration: .7 }, '-=.55');
    var stats = hero.querySelectorAll('.stat');
    if (stats.length) tl.from(stats, { y: 8, autoAlpha: 0, duration: .4, stagger: .05 }, '-=.45');
    hero.querySelectorAll('.stat b').forEach(function (el) {
      var txt = el.textContent.trim();
      if (!/^\d+$/.test(txt)) return;
      var end = Number(txt);
      if (end === 0) return;
      var obj = { v: 0 };
      tl.to(obj, {
        v: end, duration: .9, ease: 'power2.out',
        onUpdate: function () { el.textContent = Math.round(obj.v); },
        onComplete: function () { el.textContent = end; }
      }, '-=.85');
    });
  }

  /* ---------- 首页入口 ---------- */
  function hero() {
    stopHero();
    stop3D();
    var c = document.getElementById('heroCanvas');
    if (!c) return;
    if (reduce) {
      hero2D(true);
      heroIntro();
      return;
    }
    if (window.THREE) {
      if (!start3D(c)) hero2D(false);
    } else {
      hero2D(true); /* 先画一帧静态 2D，Three 加载完成后切到 3D */
      loadThree(function () {
        var cur = document.getElementById('heroCanvas');
        if (!cur || !document.querySelector('.hero')) return;
        stopHero();
        if (window.THREE) {
          if (!start3D(cur)) hero2D(false);
        } else {
          hero2D(false);
        }
      });
    }
    window.addEventListener('pointermove', onPointer3D, { passive: true });
    heroIntro();
  }

  /* ---------- 入场观察 ---------- */
  var revealIO = null;
  if ('IntersectionObserver' in window) {
    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        revealIO.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: .04 });
  }

  function afterRender(root) {
    var items = root.querySelectorAll('.rv:not(.in)');
    var vh = window.innerHeight || 800;
    items.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i, 8) * 45 + 'ms';
      var r = el.getBoundingClientRect();
      if (r.top < vh - 16 && r.bottom > 0) { el.classList.add('in'); return; }
      if (revealIO) revealIO.observe(el);
      else el.classList.add('in');
    });
    if (gsapOn() && root && root.id === 'view' && !root.querySelector('.hero')) {
      window.gsap.fromTo(root, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: .36, ease: 'power2.out', clearProps: 'opacity,visibility,transform' });
    }
  }

  /* ---------- 启动 ---------- */
  function boot() {
    A.applyTheme();
    document.documentElement.style.setProperty('--read-size', A.state.settings.font + 'px');

    var themeBtn = document.getElementById('themeBtn');
    if (themeBtn) themeBtn.addEventListener('click', A.toggleTheme);

    var burger = document.getElementById('navBurger');
    var links = document.getElementById('navLinks');
    function closeMenu() {
      if (!links || !links.classList.contains('is-open')) return;
      links.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.textContent = '☰';
    }
    if (burger && links) {
      burger.addEventListener('click', function () {
        var open = links.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        burger.textContent = open ? '✕' : '☰';
      });
      links.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
      document.addEventListener('click', function (e) {
        if (burger.contains(e.target) || links.contains(e.target)) return;
        closeMenu();
      });
    }

    var searchBtn = document.getElementById('searchBtn');
    if (searchBtn) searchBtn.addEventListener('click', window.Views.openSearch);

    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || tag === 'select';
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault(); window.Views.openSearch(); return;
      }
      if (e.key === '/' && !typing) { e.preventDefault(); window.Views.openSearch(); return; }
      if (e.key === 'Escape') {
        closeMenu();
        window.Views.closeSearch();
        A.closeDrawer();
        A.hideToast();
      }
    });

    var nav = document.getElementById('nav');
    var onScroll = function () { if (nav) nav.classList.toggle('is-stuck', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var resizeTimer = 0;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (H.c && document.body.contains(H.c)) { sizeHero(); if (reduce) drawHero(0); }
        if (T.canvas && document.body.contains(T.canvas)) { size3D(); }
      }, 140);
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stopHero(); stop3DRaf(); }
      else {
        if (H.c && document.body.contains(H.c) && H.visible) startHero();
        if (T.canvas && T.visible) start3DRaf();
      }
    });

    window.addEventListener('hashchange', function () {
      if (!window.location.hash.startsWith('#/')) return;
      if (window.Quiz) window.Quiz.P.mounted = false;
      stopHero();
      stop3D();
      if (H.c) { if (H.io) H.io.disconnect(); H.c = null; }
      A.resolve();
    });

    window.Views.syncBadge();
    A.resolve();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  return {
    hero: hero,
    afterRender: afterRender,
    themeChanged: function () { if (H.c && reduce) drawHero(0); }
  };
})();
