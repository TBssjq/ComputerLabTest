/* 第 12 章 · 类和对象（大纲十二） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 12,
  glyph: '12',
  hue: '#2563eb',
  title: '类和对象',
  outlineNo: '十二',
  subtitle: '类定义 · 构造 / 析构 · const / static / friend · 成员对象',
  tagline: '访问控制、构造与析构顺序、拷贝构造、this 指针、静态成员与友元',
  lead: '从这一章开始进入 C++ 面向对象。类把数据和操作封装在一起，构造函数负责初始化、析构函数负责清理；const、static、friend、this 这些修饰决定了成员如何被访问、被共享、被初始化。构造与析构的调用顺序是读程序题的高频考点。',
  exam: { note: '构造 / 析构顺序：先基类后成员对象再自身；析构顺序与构造相反。成员初始化顺序由声明顺序决定，与初始化列表书写顺序无关。' },
  outline: [
    '什么是类，如何定义类。',
    '成员数据和成员函数。',
    '类的实例化和成员函数调用。',
    '构造函数。',
    '构造函数重载和析构函数。',
    'const 对象和 const 成员。',
    '对象作为类的成员。',
    'friend 函数，this 指针，static 成员。'
  ],
  sections: [
    {
      id: 'class', kicker: '类基础', title: '类、对象与访问控制',
      html: `
<p><strong>类</strong>是用户自定义类型，把数据（成员数据）和操作（成员函数）封装在一起。定义格式：</p>
<div class="code"><pre><code>class Rectangle {
private:                      // 默认访问权限（class 默认 private，struct 默认 public）
    double w, h;
public:
    Rectangle(double w = 0, double h = 0);   // 构造函数
    double area() const { return w * h; }    // 常成员函数
    void set(double w, double h);
};</code></pre></div>
<div class="tbl"><table>
<thead><tr><th>访问限定符</th><th>类内</th><th>派生类</th><th>类外</th></tr></thead>
<tbody>
<tr><td class="mono">private</td><td>✓</td><td>✗</td><td>✗</td></tr>
<tr><td class="mono">protected</td><td>✓</td><td>✓</td><td>✗</td></tr>
<tr><td class="mono">public</td><td>✓</td><td>✓</td><td>✓</td></tr>
</tbody></table></div>
<p><strong>对象的实例化</strong>：定义对象时分配存储空间并调用构造函数；通过 <code>对象名.成员</code> 或 <code>对象指针-&gt;成员</code> 访问 public 成员。成员函数定义在类内默认是 <code>inline</code>，定义在类外要用 <code>类名::函数名</code>。</p>`
    },
    {
      id: 'ctor', kicker: '构造与析构', title: '构造函数、析构函数与拷贝构造',
      html: `
<p><strong>构造函数</strong>：与类同名、<strong>没有返回类型</strong>、在对象创建时由编译器自动调用，用于初始化对象。可以有多个重载版本，也支持默认参数。若未定义任何构造函数，编译器生成一个默认构造函数；一旦自定义了构造函数，默认无参构造函数就不再自动生成。</p>
<p><strong>析构函数</strong>：<code>~类名()</code>，无参数、无返回值、不能重载，对象生命周期结束时自动调用，用于释放资源。局部对象按<strong>与构造相反的顺序</strong>析构。</p>
<div class="note note--key"><strong>拷贝构造函数</strong>：<code>T(const T &amp;other)</code>。以下三种情况会调用：① 用一个已存在的对象初始化同类型新对象；② 对象按值传给函数；③ 函数按值返回对象。若只传引用或指针，不会拷贝。默认拷贝构造是浅拷贝，成员含指针并管理动态内存时需自定义深拷贝。</div>
<script type="text/c" data-title="构造与析构的调用顺序">
#include <iostream>
using namespace std;

struct A {
    int id;
    A(int i) : id(i) { cout << "C" << id << " "; }
    ~A() { cout << "D" << id << " "; }
};

int main()
{
    A a(1), b(2);   /* 输出 C1 C2 D2 D1 */
    return 0;
}
</script>`
    },
    {
      id: 'const-static', kicker: 'const / static / friend', title: 'const 成员、this 指针、静态成员与友元',
      html: `
<div class="tbl"><table>
<thead><tr><th>语法</th><th>要点</th></tr></thead>
<tbody>
<tr><td><code>double area() const;</code></td><td><strong>常成员函数</strong>：承诺不修改对象状态，可被 const 对象调用；不能修改非 mutable 成员，不能调用非 const 成员函数。<code>const</code> 对象只能调用常成员函数。</td></tr>
<tr><td><code>const int x;</code> 成员</td><td>const 数据成员必须在<strong>初始化列表</strong>中初始化；引用成员同样如此。</td></tr>
<tr><td><code>this</code></td><td>非静态成员函数隐含的指针，指向调用该函数的对象，类型为 <code>类名 * const</code>（常成员函数中为 <code>const 类名 * const</code>）。用于区分同名参数、返回自身引用实现链式调用。</td></tr>
<tr><td><code>static</code> 数据成员</td><td>属于类而不属于某个对象，<strong>所有对象共享一份</strong>，必须在类外定义并初始化：<code>int C::n = 0;</code></td></tr>
<tr><td><code>static</code> 成员函数</td><td>没有 <code>this</code> 指针，不能直接访问非静态成员，只能访问静态成员；可用 <code>类名::函数()</code> 直接调用。</td></tr>
<tr><td><code>friend</code></td><td>友元函数 / 友元类不是成员，但可访问 private、protected 成员。友元关系<strong>单向、不能传递、不能被继承</strong>。</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>对象成员的构造顺序：</strong>创建类对象时，先按<strong>声明顺序</strong>构造其成员对象（与初始化列表的书写顺序无关），再执行自身构造函数体；析构顺序完全相反：先执行自身析构函数体，再逆序析构成员对象。若成员是 const 或引用，必须在初始化列表中初始化。</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 2, point: 'class 的默认访问权限',
      stem: '在 C++ 中用 `class` 关键字定义类时，若未显式写出访问限定符，则成员的默认访问权限是：',
      opts: ['public', 'private', 'protected', 'friend'],
      ans: 'B',
      why: '<code>class</code> 定义的类默认访问权限是 <strong>private</strong>；<code>struct</code> 默认是 <strong>public</strong>。这是 class 与 struct 在 C++ 中为数不多的区别之一。'
    },
    {
      n: 2, type: 'single', diff: 3, point: '构造函数的特点',
      stem: '下列关于构造函数的说法中，正确的是：',
      opts: [
        '构造函数必须指定返回类型 `void`',
        '构造函数名与类名相同，且不能指定返回类型',
        '构造函数不能被重载，一个类只能有一个构造函数',
        '构造函数必须由程序员显式调用才能执行'
      ],
      ans: 'B',
      why: '构造函数名必须与类名相同，没有返回类型（连 void 也不能写），A 错、B 对。构造函数可以重载（不同参数列表），C 错。对象创建时构造函数由编译器自动调用，不能像普通函数那样显式调用，D 错。'
    },
    {
      n: 3, type: 'single', diff: 4, point: '构造与析构顺序',
      stem: '写出下面程序的输出。',
      code: '#include <iostream>\nusing namespace std;\n\nstruct A {\n    int id;\n    A(int i) : id(i) { cout << "C" << id << " "; }\n    ~A() { cout << "D" << id << " "; }\n};\n\nint main()\n{\n    A a(1), b(2);\n    return 0;\n}',
      expect: 'C1 C2 D2 D1',
      opts: ['C1 C2 D1 D2', 'C1 C2 D2 D1', 'C2 C1 D1 D2', 'D2 D1 C1 C2'],
      ans: 'B',
      why: '局部对象按定义顺序构造：先 <code>a</code> 输出 <code>C1</code>，再 <code>b</code> 输出 <code>C2</code>；函数返回时局部对象按<strong>逆序</strong>析构：先 <code>b</code> 输出 <code>D2</code>，再 <code>a</code> 输出 <code>D1</code>。故输出 <code>C1 C2 D2 D1</code>。'
    },
    {
      n: 4, type: 'multi', diff: 4, point: '拷贝构造函数的调用时机',
      stem: '下列情况中，会调用拷贝构造函数的有：',
      opts: [
        '用一个已存在的对象初始化同类型的新对象',
        '对象作为实参按值传递给函数',
        '函数按值返回一个对象',
        '定义一个对象指针并指向已有对象',
        '定义一个对象引用并绑定到已有对象'
      ],
      ans: 'ABC',
      why: 'A 是拷贝构造的典型用法；B、C 按值传递 / 返回都要复制一份临时对象，调用拷贝构造。定义指针（D）和引用（E）只是绑定地址或别名，不创建新对象，不调用拷贝构造函数。'
    },
    {
      n: 5, type: 'single', diff: 4, point: 'const 成员函数',
      stem: '关于类的 const 成员函数，下列说法正确的是：',
      opts: [
        'const 成员函数可以修改类的任意数据成员',
        'const 成员函数不能修改类的非 mutable 数据成员',
        '非 const 对象不能调用 const 成员函数',
        'const 成员函数中可以通过 this 指针调用非 const 成员函数'
      ],
      ans: 'B',
      why: 'const 成员函数承诺不修改对象状态：不能修改非 mutable 数据成员，也不能调用非 const 成员函数（因为那可能间接修改对象），B 对、D 错。const 对象<strong>只能</strong>调用 const 成员函数，非 const 对象既可以调用 const 也可以调用非 const 成员函数，A、C 错。'
    },
    {
      n: 6, type: 'single', diff: 4, point: '静态成员',
      stem: '关于类的静态数据成员和静态成员函数，下列说法正确的是：',
      opts: [
        '每个对象都有一份独立的静态数据成员副本',
        '静态数据成员在类外定义时不需要再写类型',
        '静态成员函数没有 this 指针，不能直接访问非静态成员',
        '静态成员函数必须通过对象名调用'
      ],
      ans: 'C',
      why: '静态数据成员属于类，所有对象共享同一份，A 错；类外定义要写完整类型：<code>int C::n = 0;</code>，B 错；静态成员函数没有隐含的 this 指针，不能直接访问非静态成员，C 对；静态成员函数可以用 <code>类名::函数()</code> 调用，不必须通过对象，D 错。'
    },
    {
      n: 7, type: 'single', diff: 4, point: 'this 指针',
      stem: '关于 this 指针，下列说法正确的是：',
      opts: [
        'this 指针存在于所有成员函数（包括静态成员函数）中',
        'this 指针指向当前正在调用成员函数的对象',
        'this 指针的类型是 `void *`',
        'this 指针需要在函数调用时显式作为实参传入'
      ],
      ans: 'B',
      why: 'this 是编译器为非静态成员函数隐含传入的指针，指向调用该函数的对象，B 对、D 错。静态成员函数没有 this 指针，A 错；this 的类型是 <code>类名 * const</code>（const 成员函数中为 <code>const 类名 * const</code>），不是 void*，C 错。'
    },
    {
      n: 8, type: 'single', diff: 4, point: '成员初始化顺序',
      stem: '一个类的多个数据成员在构造函数中初始化，它们的实际初始化顺序取决于：',
      opts: [
        '初始化列表中的书写顺序',
        '成员在类中声明的顺序',
        '成员函数定义的顺序',
        '对象创建时调用构造函数的顺序'
      ],
      ans: 'B',
      why: 'C++ 规定成员按<strong>类中声明的顺序</strong>初始化，与初始化列表的书写顺序无关（编译器通常会给出警告）。因此若初始化列表中用先声明的成员去初始化后声明的成员，而该成员尚未初始化，可能读到不确定值。'
    },
    {
      n: 9, type: 'single', diff: 4, point: '友元关系',
      stem: '关于友元（friend），下列说法正确的是：',
      opts: [
        '友元函数是类的成员函数',
        '友元关系可以被派生类继承',
        '友元关系是单向的，且不具有传递性',
        '一个类只能有一个友元函数'
      ],
      ans: 'C',
      why: '友元函数不是类的成员函数，只是被授权访问私有和保护成员，A 错。友元关系不能被继承，也不能传递（A 是 B 的友元、B 是 C 的友元，不意味着 A 是 C 的友元），是单向授权，B 错、C 对。友元函数可以有多个，D 错。'
    },
    {
      n: 10, type: 'single', diff: 4, point: '成员对象的构造顺序',
      stem: '类 A 中有一个成员对象 `B b;`，则创建 A 的对象时，构造函数的执行顺序是：',
      opts: [
        '先执行 A 的构造函数体，再构造 b',
        '先构造成员对象 b，再执行 A 的构造函数体',
        '只构造 A，b 不调用构造函数',
        '由初始化列表的顺序决定 b 与 A 的先后'
      ],
      ans: 'B',
      why: '创建包含成员对象的类对象时，先按声明顺序构造所有成员对象（调用 B 的构造函数），然后才执行 A 自身的构造函数体。析构时相反：先执行 A 的析构函数体，再析构成员对象 b。'
    },
    {
      n: 11, type: 'blank', diff: 4, point: '静态计数器',
      stem: '写出下面程序的输出。',
      code: '#include <iostream>\nusing namespace std;\n\nstruct C {\n    static int n;\n    C() { n++; }\n};\nint C::n = 0;\n\nint main()\n{\n    C a, b;\n    C arr[3];\n    cout << C::n << endl;\n    return 0;\n}',
      expect: '5',
      ans: ['5'],
      accept: [['5']],
      why: '<code>n</code> 是静态数据成员，所有 C 对象共享一份。创建 <code>a</code>、<code>b</code> 各调用一次构造函数，<code>arr[3]</code> 的三个元素各调用一次，共 5 次，<code>n = 5</code>。注意静态成员必须在类外定义：<code>int C::n = 0;</code>。'
    },
    {
      n: 12, type: 'code', diff: 4, point: '类的定义：矩形',
      stem: '定义一个类 `Rectangle`，包含两个私有数据成员 `width`、`height`（double），一个构造函数用于初始化，以及公有成员函数 `area()` 返回面积、`perimeter()` 返回周长。主函数读入两个实数 w、h，输出面积和周长（保留两位小数，空格分隔）。\n\n输入：一行两个实数 w h（0 < w, h ≤ 10^4）。\n输出：一行，面积和周长，保留两位小数。',
      hint: '用 `#include <iomanip>` 和 `fixed << setprecision(2)` 控制小数位；类定义放在 main 之前。',
      solution: '#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nclass Rectangle {\nprivate:\n    double width, height;\npublic:\n    Rectangle(double w, double h) : width(w), height(h) {}\n    double area() const { return width * height; }\n    double perimeter() const { return 2 * (width + height); }\n};\n\nint main()\n{\n    double w, h;\n    cin >> w >> h;\n    Rectangle r(w, h);\n    cout << fixed << setprecision(2) << r.area() << " " << r.perimeter() << endl;\n    return 0;\n}',
      keypoints: [
        '私有数据成员 + 公有成员函数体现封装',
        '构造函数用初始化列表初始化成员',
        '`area()`、`perimeter()` 声明为 `const` 成员函数',
        '`fixed << setprecision(2)` 保留两位小数'
      ],
      why: '考点：类的基本定义与使用。常见失分：① 忘记写 <code>public:</code> 导致成员函数默认私有、无法调用；② 构造函数写成有返回值；③ 输出小数格式不正确。'
    },
    {
      n: 13, type: 'code', diff: 4, point: '类与对象：复数加法',
      stem: '定义类 `Complex` 表示复数，包含实部 `re` 和虚部 `im`（int），提供构造函数以及成员函数 `add(const Complex &amp;other)` 返回两个复数相加后的新对象。读入两个复数 a+bi、c+di 的实部和虚部，输出它们的和，格式为 `x+yi`（虚部为负时按 `x-yi` 的绝对值输出）。\n\n输入：一行四个整数 a b c d（|值| ≤ 10^4）。\n输出：一行，形如 `x+yi` 或 `x-yi`。',
      hint: '两个复数相加：实部相加、虚部相加。输出时判断虚部正负，分别拼接 `+` 或 `-` 与绝对值。',
      solution: '#include <iostream>\nusing namespace std;\n\nclass Complex {\nprivate:\n    int re, im;\npublic:\n    Complex(int r = 0, int i = 0) : re(r), im(i) {}\n    Complex add(const Complex &other) const {\n        return Complex(re + other.re, im + other.im);\n    }\n    int real() const { return re; }\n    int imag() const { return im; }\n};\n\nint main()\n{\n    int a, b, c, d;\n    cin >> a >> b >> c >> d;\n    Complex x(a, b), y(c, d);\n    Complex z = x.add(y);\n    int r = z.real(), i = z.imag();\n    cout << r;\n    if (i < 0) cout << "-" << -i << "i";\n    else cout << "+" << i << "i";\n    cout << endl;\n    return 0;\n}',
      keypoints: [
        '私有成员 `re`、`im`，构造函数带默认参数',
        '`add` 接收 const 引用，返回新对象，不修改自身',
        '成员函数后加 `const` 表示不修改当前对象',
        '输出虚部时处理正负号与绝对值'
      ],
      why: '考点：类的封装与常成员函数。常见失分：① 参数按值传递导致不必要的拷贝；② <code>add</code> 没有返回新对象而是修改自身；③ 虚部为负时输出 <code>+-3i</code> 之类的错误格式。'
    }
  ]
});
