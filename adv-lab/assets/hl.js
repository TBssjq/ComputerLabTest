/* C 语言轻量语法高亮 + 行内格式工具（零依赖） */
window.CHL = (function () {
  'use strict';

  var KW = {
    auto: 1, break: 1, case: 1, const: 1, continue: 1, default: 1, do: 1, else: 1,
    extern: 1, for: 1, goto: 1, if: 1, inline: 1, register: 1, restrict: 1, return: 1,
    sizeof: 1, static: 1, switch: 1, volatile: 1, while: 1, _Bool: 1, _Alignof: 1,
    _Static_assert: 1, _Generic: 1, _Noreturn: 1, _Thread_local: 1, _Atomic: 1,
    /* C++ 关键字 */
    class: 1, public: 1, private: 1, protected: 1, virtual: 1, override: 1, final: 1,
    new: 1, delete: 1, namespace: 1, using: 1, template: 1, typename: 1, friend: 1,
    operator: 1, this: 1, try: 1, catch: 1, throw: 1, constexpr: 1, nullptr: 1,
    true: 1, false: 1, explicit: 1, mutable: 1, dynamic_cast: 1, static_cast: 1,
    const_cast: 1, reinterpret_cast: 1, noexcept: 1, decltype: 1, export: 1,
    wchar_t: 1, char16_t: 1, char32_t: 1, mutable: 1, typeid: 1, typename: 1
  };
  var TYPES = {
    char: 1, double: 1, float: 1, int: 1, long: 1, short: 1, signed: 1, unsigned: 1,
    void: 1, struct: 1, union: 1, enum: 1, typedef: 1, size_t: 1, ssize_t: 1,
    ptrdiff_t: 1, FILE: 1, wchar_t: 1, int8_t: 1, int16_t: 1, int32_t: 1, int64_t: 1,
    uint8_t: 1, uint16_t: 1, uint32_t: 1, uint64_t: 1, bool: 1,
    /* C++ 标准库常用类型 */
    string: 1, vector: 1, map: 1, set: 1, multimap: 1, multiset: 1, unordered_map: 1,
    unordered_set: 1, queue: 1, stack: 1, deque: 1, list: 1, pair: 1, bitset: 1,
    iterator: 1, ostream: 1, istream: 1, ifstream: 1, ofstream: 1, stringstream: 1,
    priority_queue: 1, array: 1, tuple: 1
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function span(cls, text) {
    return cls ? '<span class="' + cls + '">' + esc(text) + '</span>' : esc(text);
  }

  /* 普通代码高亮（不处理行首预处理） */
  function hlCore(src) {
    var out = '', i = 0, n = src.length;
    while (i < n) {
      var c = src[i];
      if (c === '\n') { out += '\n'; i++; continue; }
      if (c === ' ' || c === '\t' || c === '\r') { out += c; i++; continue; }

      /* 预处理行里 <...> 的占位符要原样穿过高亮，否则中间的序号会被当成数字包进 <span>，导致占位符无法还原 */
      if (c === '\u0001') {
        var mk = src.indexOf('\u0002', i + 1);
        if (mk >= 0) { out += src.slice(i, mk + 1); i = mk + 1; continue; }
      }

      if (c === '/' && src[i + 1] === '/') {
        var j = src.indexOf('\n', i); if (j < 0) j = n;
        out += span('t-com', src.slice(i, j)); i = j; continue;
      }
      if (c === '/' && src[i + 1] === '*') {
        var j2 = src.indexOf('*/', i + 2); j2 = j2 < 0 ? n : j2 + 2;
        out += span('t-com', src.slice(i, j2)); i = j2; continue;
      }
      if (c === '"' || c === "'") {
        var q = c, k = i + 1;
        while (k < n && src[k] !== q) { if (src[k] === '\\') k++; k++; }
        k = Math.min(n, k + 1);
        out += span('t-str', src.slice(i, k)); i = k; continue;
      }
      if ((c >= '0' && c <= '9') || (c === '.' && src[i + 1] >= '0' && src[i + 1] <= '9')) {
        var m = /^(0[xX][0-9a-fA-F]+[uUlL]*|0[bB][01]+[uUlL]*|(?:[0-9]*\.[0-9]+|[0-9]+\.?)(?:[eE][+-]?[0-9]+)?[fFlLuU]*)/.exec(src.slice(i));
        var t = m ? m[0] : c;
        out += span('t-num', t); i += t.length; continue;
      }
      if (/[A-Za-z_]/.test(c)) {
        var e = i + 1;
        while (e < n && /[A-Za-z0-9_]/.test(src[e])) e++;
        var w = src.slice(i, e);
        var p = e;
        while (p < n && (src[p] === ' ' || src[p] === '\t')) p++;
        var next = src[p];
        if (KW[w]) out += span('t-kw', w);
        else if (TYPES[w]) out += span('t-type', w);
        else if (next === '(') out += span('t-fn', w);
        else if (/^[A-Z_][A-Z0-9_]*$/.test(w) && w.length > 1) out += span('t-mac', w);
        else out += esc(w);
        i = e; continue;
      }
      if ('+-*/%=<>!&|^~?:;,.()[]{}'.indexOf(c) >= 0) {
        out += span('t-op', c); i++; continue;
      }
      out += esc(c); i++;
    }
    return out;
  }

  /* 预处理行：#include <...> / #define ... */
  function preLine(line) {
    var m = /^(#\s*)([A-Za-z_]+)([\s\S]*)$/.exec(line);
    if (!m) return esc(line);
    var rest = m[3] || '';
    var marks = [];
    rest = rest.replace(/<[^>\n]+>/g, function (s) {
      marks.push(s);
      return '\u0001' + (marks.length - 1) + '\u0002';
    });
    var inner = hlCore(rest);
    inner = inner.replace(/\u0001(\d+)\u0002/g, function (_, idx) {
      return span('t-str', marks[Number(idx)]);
    });
    return span('t-pre', m[1] + m[2]) + inner;
  }

  /* 整段高亮：行首 # 走预处理，其余走普通高亮 */
  function hl(src) {
    src = String(src == null ? '' : src).replace(/\r\n?/g, '\n');
    var lines = src.split('\n');
    var out = [];
    var inBlock = false;
    for (var li = 0; li < lines.length; li++) {
      var line = lines[li];
      if (inBlock) {
        var end = line.indexOf('*/');
        if (end < 0) { out.push(span('t-com', line)); continue; }
        out.push(span('t-com', line.slice(0, end + 2)) + hlCore(line.slice(end + 2)));
        inBlock = false;
        continue;
      }
      if (/^\s*#/.test(line)) { out.push(preLine(line)); continue; }
      // 检测本行是否让块注释延续到下一行
      var opens = 0, closes = 0, inStr = null;
      for (var k = 0; k < line.length; k++) {
        var ch = line[k];
        if (inStr) { if (ch === '\\') k++; else if (ch === inStr) inStr = null; continue; }
        if (ch === '"' || ch === "'") { inStr = ch; continue; }
        if (ch === '/' && line[k + 1] === '/') break;
        if (ch === '/' && line[k + 1] === '*') { opens++; k++; continue; }
        if (ch === '*' && line[k + 1] === '/' && opens > 0) { opens--; k++; continue; }
      }
      if (opens > 0) inBlock = true;
      out.push(hlCore(line));
    }
    return out.join('\n');
  }

  /* 生成完整代码块 */
  function block(code, title) {
    return '<div class="code">' +
      '<div class="code-bar"><i class="dot"></i><i class="dot"></i><i class="dot"></i>' +
      '<span class="code-lang">C</span>' +
      (title ? '<span class="code-title">' + esc(title) + '</span>' : '') +
      '<button class="code-copy" type="button">复制</button></div>' +
      '<pre><code>' + hl(code) + '</code></pre></div>';
  }

  /* 行内格式：转义 HTML，`code` → <code>，**strong** → <strong>，换行 → <br> */
  function fmt(text) {
    var s = esc(text == null ? '' : text);
    s = s.replace(/`([^`\n]+)`/g, function (_, c) { return '<code>' + c + '</code>'; });
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\n/g, '<br>');
    return s;
  }

  /* 复制按钮：全局事件委托 */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.code-copy') : null;
    if (!btn) return;
    var box = btn.closest('.code');
    var pre = box ? box.querySelector('pre') : null;
    if (!pre) return;
    var text = pre.innerText || pre.textContent || '';
    function done(ok) {
      btn.textContent = ok ? '已复制' : '复制失败';
      window.setTimeout(function () { btn.textContent = '复制'; }, 1400);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallback(text)); });
    } else {
      done(fallback(text));
    }
    function fallback(t) {
      try {
        var ta = document.createElement('textarea');
        ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand('copy');
        ta.remove(); return ok;
      } catch (err) { return false; }
    }
  });

  return { hl: hl, block: block, fmt: fmt, esc: esc };
})();
