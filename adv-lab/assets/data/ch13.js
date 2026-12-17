/* 第 13 章 · 运算符重载（大纲十三） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 13,
  glyph: '13',
  hue: '#0891b2',
  title: '运算符重载',
  outlineNo: '十三',
  subtitle: '成员 / 友元重载 · 流运算符 · 前置与后置 ++',
  tagline: 'operator+、operator<<、operator++() 与 operator++(int) 的签名与返回类型',
  lead: '运算符重载让自定义类型像内置类型一样书写表达式。核心是记住每种运算符的「函数名、参数个数、返回类型」：双目运算符成员版一个参数、友元版两个参数；流运算符必须是友元；后置 ++ 用哑元 int 区分。',
  exam: { note: '重点：不能重载的运算符（. :: .* ?: sizeof）；流运算符为什么必须是友元；前置 ++ 返回引用、后置 ++ 返回值并带 int 参数。' },
  outline: [
    '重载二元运算符。',
    '重载流运算符。',
    '重载一元运算符。',
    '重载前置自增和后置自增运算符。'
  ],
  sections: [
    {
      id: 'rule', kicker: '规则', title: '运算符重载的规则与成员 / 友元方式',
      html: `
<p><strong>运算符重载</strong>是为已有运算符赋予新含义的函数：函数名为 <code>operator</code> 加运算符符号。它本质上是函数重载，遵循函数重载的规则。</p>
<div class="note note--key"><strong>四条限制：</strong>① 不能改变运算符的<strong>优先级、结合性、操作数个数</strong>；② 不能创建新的运算符；③ 不能重载的运算符只有五个：<code>.</code>、<code>::</code>、<code>.*</code>、<code>?:</code>、<code>sizeof</code>；④ 至少有一个操作数是自定义类型（不能全为内置类型）。</div>
<div class="tbl"><table>
<thead><tr><th>写法</th><th>成员函数</th><th>友元（非成员）函数</th></tr></thead>
<tbody>
<tr><td class="mono">a + b</td><td><code>T operator+(const T &amp;b)</code>：左操作数是自身</td><td><code>friend T operator+(const T &amp;a, const T &amp;b)</code>：两个参数都要写</td></tr>
<tr><td class="mono">a += b</td><td>建议成员，返回 <code>T&amp;</code></td><td>—</td></tr>
<tr><td class="mono">-a</td><td>无参 <code>operator-()</code></td><td>一个参数</td></tr>
<tr><td class="mono">a++ / ++a</td><td>必须为成员（后置用 int 哑元）</td><td>—</td></tr>
<tr><td class="mono">cout &lt;&lt; a</td><td>不可行：左操作数是 ostream</td><td><code>friend ostream&amp; operator&lt;&lt;(ostream &amp;os, const T &amp;a)</code></td></tr>
</tbody></table></div>
<p><strong>为什么 3 + c 必须用友元：</strong>若 <code>operator+</code> 是成员函数，左操作数必须是当前类对象；<code>3 + c</code> 的左操作数是 int，编译器无法把它当作对象去调用成员函数，只能写成友元 <code>operator+(int, const Complex&amp;)</code>。</p>`
    },
    {
      id: 'stream', kicker: '流运算符', title: '重载 &lt;&lt; 与 &gt;&gt;',
      html: `
<p>流插入 <code>&lt;&lt;</code> 与流提取 <code>&gt;&gt;</code> 的左操作数分别是 <code>ostream</code> 和 <code>istream</code> 对象，不是自定义类，因此<strong>只能重载为友元函数</strong>（或普通非成员函数），不能重载为成员函数。</p>
<script type="text/c" data-title="流运算符的典型写法">
class Point {
    int x, y;
public:
    Point(int x = 0, int y = 0) : x(x), y(y) {}
    friend ostream& operator<<(ostream &os, const Point &p) {
        os << "(" << p.x << ", " << p.y << ")";
        return os;              /* 返回流引用，支持连续输出 */
    }
    friend istream& operator>>(istream &is, Point &p) {
        is >> p.x >> p.y;
        return is;
    }
};
</script>
<div class="note note--warn"><strong>两个细节：</strong>① 返回类型必须是 <code>ostream&amp;</code> / <code>istream&amp;</code>，否则 <code>cout &lt;&lt; a &lt;&lt; b</code> 无法连续调用；② 输入运算符的参数对象必须是非 const 引用（要写入成员），输出运算符用 const 引用。</div>`
    },
    {
      id: 'unary', kicker: '一元与自增', title: '一元运算符、前置 / 后置 ++ 与 --',
      html: `
<p>一元运算符重载为成员函数时没有参数（操作数就是对象自身），重载为友元时有一个参数。</p>
<div class="tbl"><table>
<thead><tr><th>形式</th><th>成员函数写法</th><th>返回类型</th><th>含义</th></tr></thead>
<tbody>
<tr><td class="mono">++a</td><td><code>T&amp; operator++()</code></td><td><code>T&amp;</code></td><td>先加 1，返回自身引用（支持链式、可作左值）</td></tr>
<tr><td class="mono">a++</td><td><code>T operator++(int)</code></td><td><code>T</code></td><td>哑元 int 区分；先保存旧值，再加 1，返回旧值</td></tr>
<tr><td class="mono">--a / a--</td><td>同上</td><td>同上</td><td>—</td></tr>
<tr><td class="mono">-a</td><td><code>T operator-() const</code></td><td><code>T</code></td><td>返回取负后的新对象，不修改自身</td></tr>
</tbody></table></div>
<script type="text/c" data-title="前置与后置 ++ 的典型实现">
struct Num {
    int v;
    Num(int x = 0) : v(x) {}
    Num& operator++() { ++v; return *this; }          /* 前置：返回引用 */
    Num operator++(int) { Num old = *this; ++v; return old; }  /* 后置：返回旧值 */
};
</script>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 3, point: '不能重载的运算符',
      stem: '下列运算符中，**不能**被重载的是：',
      opts: ['`+`', '`[]`', '`?:`', '`<<`'],
      ans: 'C',
      why: 'C++ 中不能重载的运算符只有五个：<code>.</code>、<code>::</code>、<code>.*</code>、<code>?:</code>、<code>sizeof</code>。条件运算符 <code>?:</code> 不能重载；<code>+</code>、<code>[]</code>、<code>&lt;&lt;</code> 都可以（<code>[]</code> 必须重载为成员函数）。'
    },
    {
      n: 2, type: 'single', diff: 3, point: '运算符重载的限制',
      stem: '关于运算符重载，下列说法正确的是：',
      opts: [
        '重载后可以改变运算符的优先级',
        '重载后可以改变运算符的操作数个数',
        '重载不能改变运算符的优先级、结合性和操作数个数',
        '可以创造新的运算符符号'
      ],
      ans: 'C',
      why: '运算符重载只是函数重载的语法糖，不能改变优先级、结合性和操作数个数，也不能创造新运算符。例如重载 <code>+</code> 后，它仍然是双目、左结合，优先级与算术加法相同。'
    },
    {
      n: 3, type: 'single', diff: 4, point: '友元重载的必要性',
      stem: '类 `Complex` 已有一个接收两个参数的构造函数。若希望表达式 `3 + c`（3 为 int，c 为 Complex 对象）能够编译通过，`operator+` 应该：',
      opts: [
        '重载为 Complex 的成员函数 `Complex operator+(int)`',
        '重载为友元函数 `friend Complex operator+(int, const Complex&)`',
        '重载为成员函数 `Complex operator+(const Complex&)`',
        '无法实现，因为 int 不能参与运算符重载'
      ],
      ans: 'B',
      why: '若 <code>operator+</code> 是成员函数，左操作数必须是 Complex 对象，而 <code>3 + c</code> 的左操作数是 int，编译器不会把 int 转成 Complex 去调用成员函数。把运算符重载为非成员（通常声明为友元）函数 <code>operator+(int, const Complex&amp;)</code> 即可让 int 作为左操作数。'
    },
    {
      n: 4, type: 'single', diff: 4, point: '流运算符为何是友元',
      stem: '重载流插入运算符 `<<` 时，通常将其声明为友元函数而不是成员函数，原因是：',
      opts: [
        '友元函数比成员函数执行效率更高',
        '`<<` 的左操作数是 ostream 对象而不是当前类的对象',
        '成员函数不能有返回值',
        '友元函数可以访问私有成员，而成员函数不能'
      ],
      ans: 'B',
      why: '表达式 <code>cout &lt;&lt; obj</code> 的左操作数是 <code>ostream</code> 对象，若把 <code>operator&lt;&lt;</code> 定义为类的成员函数，左操作数必须是该类的对象，无法匹配。声明为友元（非成员）函数后，两个操作数都能作为参数传入。'
    },
    {
      n: 5, type: 'blank', diff: 4, point: '运算符重载读数',
      stem: '写出下面程序的输出。',
      code: '#include <iostream>\nusing namespace std;\n\nstruct V {\n    int x;\n    V(int a = 0) : x(a) {}\n    V operator-(const V &o) const { return V(x - o.x); }\n};\n\nint main()\n{\n    V a(10), b(3), c(2);\n    cout << (a - b - c).x << endl;\n    return 0;\n}',
      expect: '5',
      ans: ['5'],
      accept: [['5']],
      why: '<code>a - b</code> 调用成员 <code>operator-</code>，返回 <code>V(7)</code>；再减 <code>c</code> 得 <code>V(5)</code>，输出 5。减法是左结合，等价于 <code>(a - b) - c</code>。'
    },
    {
      n: 6, type: 'single', diff: 4, point: '后置 ++ 的函数签名',
      stem: '在类中重载后置自增运算符 `a++`，其成员函数应声明为：',
      opts: ['`T& operator++()`', '`T operator++()`', '`T operator++(int)`', '`T operator++(int, int)`'],
      ans: 'C',
      why: '前置 <code>++a</code> 写作 <code>T&amp; operator++()</code>（无参，返回引用）；后置 <code>a++</code> 写作 <code>T operator++(int)</code>，参数表中的 int 只是哑元，用于和前置版本区分，调用时编译器自动传 0，返回旧值（按值返回）。'
    },
    {
      n: 7, type: 'single', diff: 4, point: '前置 ++ 的返回类型',
      stem: '重载前置自增运算符 `++a` 时，返回类型通常应为：',
      opts: ['`void`', '`T`（按值返回新对象）', '`T&`（返回自身引用）', '`const T&`'],
      ans: 'C',
      why: '前置 ++ 先修改自身再返回，返回 <code>T&amp;</code>（即 <code>*this</code>）可以避免拷贝，并支持 <code>++++a</code> 这类连续调用及作为左值。后置 ++ 必须返回旧值，只能按值返回 <code>T</code>。'
    },
    {
      n: 8, type: 'blank', diff: 4, point: '前置与后置 ++ 的语义',
      stem: '写出下面程序的输出。',
      code: '#include <iostream>\nusing namespace std;\n\nstruct N {\n    int v;\n    N(int x = 0) : v(x) {}\n    N& operator++() { ++v; return *this; }\n    N operator++(int) { N old = *this; ++v; return old; }\n};\n\nint main()\n{\n    N n(5);\n    N a = ++n;\n    N b = n++;\n    cout << a.v << " " << b.v << " " << n.v << endl;\n    return 0;\n}',
      expect: '6 6 7',
      ans: ['6 6 7'],
      accept: [['6 6 7']],
      why: '<code>++n</code> 先把 n.v 加到 6 再返回自身，a.v = 6；<code>n++</code> 先用旧值 6 构造 b，再把 n.v 加到 7，所以 b.v = 6、n.v = 7。输出 <code>6 6 7</code>。'
    },
    {
      n: 9, type: 'single', diff: 4, point: '流运算符的返回类型',
      stem: '重载输出运算符 `<<` 时，正确的函数原型（以 Point 类为例）是：',
      opts: [
        '`void operator<<(ostream &os, const Point &p)`',
        '`ostream& operator<<(ostream &os, const Point &p)`',
        '`Point& operator<<(ostream &os, const Point &p)`',
        '`ostream operator<<(ostream &os, const Point &p)`'
      ],
      ans: 'B',
      why: '为了支持 <code>cout &lt;&lt; a &lt;&lt; b</code> 连续输出，<code>operator&lt;&lt;</code> 必须返回 <code>ostream&amp;</code>，使表达式结果仍是一个输出流。返回 void 或按值返回 ostream 都不行（ostream 不可拷贝）。'
    },
    {
      n: 10, type: 'multi', diff: 4, point: '运算符重载综合',
      stem: '关于运算符重载，下列说法正确的有：',
      opts: [
        '重载不能改变运算符的优先级和结合性',
        '重载不能改变运算符的操作数个数',
        '不能通过重载创造新的运算符',
        '可以重载作用域运算符 `::`',
        '流运算符通常重载为友元函数'
      ],
      ans: 'ABCE',
      why: 'A、B、C 是运算符重载的三条基本限制，均对。D 错：<code>::</code> 属于五个不能重载的运算符之一。E 对：<code>&lt;&lt;</code>、<code>&gt;&gt;</code> 的左操作数是流对象，不是当前类对象，因此通常重载为友元函数。'
    },
    {
      n: 11, type: 'code', diff: 4, point: '重载 + 与 <<：复数',
      stem: '定义类 `Complex` 表示复数，包含实部 `re` 和虚部 `im`（int），重载运算符 `+`（两个复数相加）和流插入运算符 `<<`（按 `a+bi` 或 `a-bi` 格式输出）。读入两个复数的实部和虚部，输出它们的和。\n\n输入：一行四个整数 a b c d，表示 a+bi 和 c+di（|值| ≤ 10^4）。\n输出：一行，两复数之和。',
      hint: '`Complex operator+(const Complex &o) const { return Complex(re + o.re, im + o.im); }`；`friend ostream& operator<<(ostream &os, const Complex &c)` 中根据虚部正负输出 `+` 或 `-`。',
      solution: '#include <iostream>\nusing namespace std;\n\nclass Complex {\n    int re, im;\npublic:\n    Complex(int r = 0, int i = 0) : re(r), im(i) {}\n    Complex operator+(const Complex &o) const {\n        return Complex(re + o.re, im + o.im);\n    }\n    friend ostream& operator<<(ostream &os, const Complex &c) {\n        os << c.re;\n        if (c.im < 0) os << "-" << -c.im << "i";\n        else os << "+" << c.im << "i";\n        return os;\n    }\n};\n\nint main()\n{\n    int a, b, c, d;\n    cin >> a >> b >> c >> d;\n    Complex x(a, b), y(c, d);\n    cout << x + y << endl;\n    return 0;\n}',
      keypoints: [
        '成员版 `operator+` 接收一个参数，返回新对象',
        '流运算符声明为 `friend`，返回 `ostream&` 支持链式',
        '输出虚部时处理正负号',
        '重载后 `x + y` 与 `cout << z` 都能直接使用'
      ],
      why: '考点：双目运算符与流运算符重载。常见失分：① 成员版 <code>operator+</code> 写成两个参数；② <code>operator&lt;&lt;</code> 返回 void 导致不能输出；③ 虚部为负时输出 <code>+-3i</code>。'
    },
    {
      n: 12, type: 'code', diff: 4, point: '重载 + 与 <<：分数',
      stem: '定义类 `Fraction` 表示分数（分子、分母为 int，分母不为 0），重载 `+` 实现分数加法，重载 `<<` 以 `p/q` 的最简形式输出。读入两个分数 `a/b` 和 `c/d`（输入格式为四个整数 a b c d），输出它们的和。\n\n输入：一行四个整数 a b c d（1 ≤ b, d ≤ 1000，|a|, |c| ≤ 1000）。\n输出：一行，最简分数 `p/q`（分母为正）。',
      hint: '加法：`p = a*d + c*b`，`q = b*d`；用 `gcd(|p|, q)` 约分，若分母为负则同时变号。',
      solution: '#include <iostream>\nusing namespace std;\n\nclass Fraction {\n    int num, den;\npublic:\n    Fraction(int n = 0, int d = 1) : num(n), den(d) {\n        if (den < 0) { num = -num; den = -den; }\n    }\n    Fraction operator+(const Fraction &o) const {\n        return Fraction(num * o.den + o.num * den, den * o.den);\n    }\n    int gcd(int a, int b) const {\n        a = a < 0 ? -a : a;\n        while (b) { int t = a % b; a = b; b = t; }\n        return a;\n    }\n    friend ostream& operator<<(ostream &os, const Fraction &f) {\n        int g = f.gcd(f.num, f.den);\n        int p = f.num / g, q = f.den / g;\n        if (q < 0) { p = -p; q = -q; }\n        os << p << "/" << q;\n        return os;\n    }\n};\n\nint main()\n{\n    int a, b, c, d;\n    cin >> a >> b >> c >> d;\n    Fraction x(a, b), y(c, d);\n    cout << x + y << endl;\n    return 0;\n}',
      keypoints: [
        '构造函数中把分母统一为正',
        '`operator+` 返回新对象，不修改操作数',
        '输出时用 `gcd` 约分并处理负号',
        '`operator<<` 返回 `ostream&`'
      ],
      why: '考点：运算符重载与辅助函数。常见失分：① 忘记约分或约分时负号处理错误；② 分子为 0 时 gcd(0, q) 返回 q 导致输出 0/1 之外的形式（本题 gcd 实现返回 q，0/q → 0/1 正确）；③ 乘法溢出，数据范围小时 int 足够。'
    }
  ]
});
