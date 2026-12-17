/* 第 14 章 · 继承和多态性（大纲十四） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 14,
  glyph: '14',
  hue: '#9333ea',
  title: '继承和多态',
  outlineNo: '十四',
  subtitle: '基类 / 派生类 · 继承方式 · 虚函数 · 虚析构 · 纯虚类',
  tagline: '构造析构顺序、虚函数表与动态绑定、对象切片、重载 / 重写 / 隐藏',
  lead: '继承让派生类复用基类并扩展新成员，多态让同一调用在运行期根据实际对象类型分派到不同实现。关键要理解：多态通过「基类指针 / 引用 + 虚函数」触发；构造函数不能是虚函数，析构函数在多态基类中应当是虚函数。',
  exam: { note: '读程序题先判断有没有 virtual、调用点是指针 / 引用还是对象本身；构造顺序「基类 → 成员对象 → 派生类」，析构相反。' },
  outline: [
    '基类和派生类。',
    'virtual 函数和多态实现。'
  ],
  sections: [
    {
      id: 'inherit', kicker: '继承', title: '继承方式、构造析构顺序与同名隐藏',
      html: `
<p><strong>继承</strong>：<code>class Derived : 继承方式 Base { ... };</code>。派生类继承基类的成员，并可以增加新成员或重写已有行为。继承方式决定基类成员在派生类中的访问权限：</p>
<div class="tbl"><table>
<thead><tr><th>继承方式</th><th>基类 public</th><th>基类 protected</th><th>基类 private</th></tr></thead>
<tbody>
<tr><td class="mono">public 继承</td><td>public</td><td>protected</td><td>不可直接访问</td></tr>
<tr><td class="mono">protected 继承</td><td>protected</td><td>protected</td><td>不可直接访问</td></tr>
<tr><td class="mono">private 继承</td><td>private</td><td>private</td><td>不可直接访问</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>默认继承方式：</strong><code>class</code> 默认 <strong>private</strong> 继承，<code>struct</code> 默认 <strong>public</strong> 继承。基类的 private 成员始终不能被派生类直接访问，但可以通过基类的 public / protected 成员函数访问。<br><strong>构造与析构顺序：</strong>创建派生类对象时，先执行<strong>基类构造函数</strong>，再按声明顺序构造成员对象，最后执行<strong>派生类构造函数体</strong>；析构顺序完全相反。派生类构造函数的初始化列表可以直接调用基类构造函数：<code>Derived(...) : Base(...) { ... }</code>。</div>
<p><strong>同名隐藏：</strong>派生类定义与基类同名的函数（即使参数不同）会隐藏基类的所有同名重载函数；要访问被隐藏的基类版本需写 <code>Base::func()</code>，或在派生类中加 <code>using Base::func;</code>。</p>`
    },
    {
      id: 'poly', kicker: '多态', title: '虚函数、动态绑定与虚析构',
      html: `
<p><strong>多态</strong>分为编译期多态（函数重载、模板）和运行期多态（虚函数）。运行期多态的三个条件：① 存在继承关系；② 基类中声明<strong>虚函数</strong>（<code>virtual</code>），派生类重写该函数（签名相同）；③ 通过<strong>基类指针或引用</strong>调用虚函数。</p>
<div class="note note--key"><strong>动态绑定原理：</strong>含虚函数的类对象有一个隐藏的虚表指针，指向该类的虚函数表（vtable）；通过基类指针调用虚函数时，运行时根据对象的实际类型查表决定调用哪个版本。若直接通过对象调用（非指针 / 引用），或函数不是 virtual，则按静态类型在编译期绑定。</div>
<div class="tbl"><table>
<thead><tr><th>概念</th><th>规则</th></tr></thead>
<tbody>
<tr><td><strong>虚析构</strong></td><td>基类指针 <code>delete</code> 派生类对象时，若基类析构函数不是 virtual，只调用基类析构函数，派生类资源泄漏（未定义行为）。多态基类应声明 <code>virtual ~Base()</code>。</td></tr>
<tr><td><strong>纯虚函数 / 抽象类</strong></td><td><code>virtual void area() = 0;</code> 为纯虚函数；含纯虚函数的类是抽象类，<strong>不能实例化</strong>，只能作为基类；派生类必须实现全部纯虚函数才能实例化。</td></tr>
<tr><td><strong>对象切片</strong></td><td><code>Base b = derivedObj;</code> 只把派生类对象中基类部分拷贝给 b，派生类新增成员被切掉，b 调用虚函数也只表现 Base 行为。</td></tr>
<tr><td><strong>构造函数</strong></td><td>构造函数不能是虚函数；在构造 / 析构函数中调用虚函数，绑定到当前构造 / 析构层的类型，不表现多态。</td></tr>
<tr><td><strong>重载 / 重写 / 隐藏</strong></td><td>重载：同一作用域、同名不同参数；重写（override）：派生类重定义基类虚函数，签名相同；隐藏：派生类同名函数遮蔽基类同名函数（不论参数）。</td></tr>
</tbody></table></div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 2, point: '默认继承方式',
      stem: '在 C++ 中，若写作 `class Derived : Base { ... };`（未写继承方式），则默认的继承方式是：',
      opts: ['public', 'private', 'protected', 'virtual'],
      ans: 'B',
      why: '<code>class</code> 的默认继承方式是 <strong>private</strong> 继承，<code>struct</code> 的默认继承方式是 <strong>public</strong> 继承。这与 class / struct 的默认成员访问权限规则一致。'
    },
    {
      n: 2, type: 'single', diff: 4, point: '派生类构造顺序',
      stem: '一个派生类对象包含基类和成员对象，创建该对象时构造函数的执行顺序是：',
      opts: [
        '派生类构造函数体 → 成员对象 → 基类',
        '基类构造函数 → 成员对象构造函数 → 派生类构造函数体',
        '成员对象 → 基类 → 派生类',
        '由初始化列表的书写顺序决定'
      ],
      ans: 'B',
      why: '构造顺序固定为：① 基类构造函数（按继承声明顺序）；② 成员对象构造函数（按类中声明顺序）；③ 派生类构造函数体。析构顺序与构造完全相反：先执行派生类析构函数体，再析构成员对象，最后析构基类。'
    },
    {
      n: 3, type: 'single', diff: 4, point: '运行时多态的条件',
      stem: '下列写法中，能够实现运行时多态（动态绑定）的是：',
      opts: [
        '通过派生类对象直接调用继承来的非虚函数',
        '基类中声明虚函数，派生类重写，通过基类指针或引用调用该函数',
        '在同一个类中定义多个同名但参数不同的函数',
        '通过基类对象名直接调用虚函数'
      ],
      ans: 'B',
      why: '运行时多态需要：继承 + 基类虚函数 + 派生类重写 + 通过基类指针 / 引用调用，四者缺一不可，B 对。A、D 通过对象名直接调用，编译期就按静态类型绑定，不表现多态；C 是函数重载，属于编译期多态。'
    },
    {
      n: 4, type: 'blank', diff: 4, point: '虚函数的动态绑定',
      stem: '写出下面程序的输出。',
      code: '#include <iostream>\nusing namespace std;\n\nstruct Base {\n    virtual void f() { cout << "B"; }\n};\nstruct Derived : Base {\n    void f() { cout << "D"; }\n};\n\nint main()\n{\n    Base b;\n    Derived d;\n    Base *p = &b;\n    p->f();\n    p = &d;\n    p->f();\n    d.f();\n    return 0;\n}',
      expect: 'BDD',
      ans: ['BDD'],
      accept: [['BDD']],
      why: '<code>p</code> 是基类指针，<code>f</code> 是虚函数：第一次 <code>p-&gt;f()</code> 指向 Base 对象，输出 B；第二次 <code>p</code> 指向 Derived 对象，动态绑定到 <code>Derived::f()</code>，输出 D；<code>d.f()</code> 直接调用 Derived 版本，输出 D。结果 <code>BDD</code>。'
    },
    {
      n: 5, type: 'single', diff: 4, point: '非虚函数的静态绑定',
      stem: '若将上题中 `Base::f` 的 `virtual` 去掉，其余代码不变，则程序输出：',
      opts: ['BBB', 'BBD', 'BDD', 'DBB'],
      ans: 'B',
      why: '去掉 virtual 后，通过基类指针调用 <code>f</code> 在编译期按指针的静态类型 Base 绑定，两次 <code>p-&gt;f()</code> 都调用 <code>Base::f()</code>，输出 BB；而 <code>d</code> 的静态类型是 Derived，<code>d.f()</code> 直接调用 <code>Derived::f()</code>，输出 D。总输出 <code>BBD</code>。'
    },
    {
      n: 6, type: 'single', diff: 4, point: '虚析构函数',
      stem: '若基类指针 `Base *p = new Derived();` 指向一个派生类对象，随后 `delete p;`。若基类析构函数不是虚函数，后果是：',
      opts: [
        '编译错误，不能通过基类指针删除派生类对象',
        '只调用基类的析构函数，派生类的析构函数不会被调用',
        '先调用派生类析构函数，再调用基类析构函数',
        '程序自动识别对象实际类型并正确析构'
      ],
      ans: 'B',
      why: '析构函数不是虚函数时，<code>delete p</code> 按指针的静态类型 Base 调用析构，只执行 <code>~Base()</code>，派生类新增的资源不会释放，属于未定义行为。因此多态基类的析构函数应声明为 <code>virtual ~Base()</code>。'
    },
    {
      n: 7, type: 'single', diff: 4, point: '抽象类与纯虚函数',
      stem: '关于纯虚函数和抽象类，下列说法正确的是：',
      opts: [
        '含有纯虚函数的类可以直接实例化对象',
        '纯虚函数在基类中必须给出函数体',
        '含有纯虚函数的类是抽象类，不能实例化；派生类实现全部纯虚函数后才能实例化',
        '抽象类不能作为基类被继承'
      ],
      ans: 'C',
      why: '纯虚函数写作 <code>virtual 返回类型 函数名(参数) = 0;</code>，一般不给函数体（也可给默认实现但类仍是抽象的）。含纯虚函数的类是抽象类，不能创建对象，但可以作为基类；派生类若未实现全部纯虚函数仍是抽象类，全部实现后才能实例化。'
    },
    {
      n: 8, type: 'single', diff: 4, point: '对象切片',
      stem: '设 `Derived` 公有继承自 `Base`，且 `Base` 中有虚函数。执行 `Base b = Derived对象;` 后，下列说法正确的是：',
      opts: [
        'b 仍然表现为 Derived 的行为，多态有效',
        '发生对象切片，只拷贝了基类部分，b 调用虚函数只表现 Base 的行为',
        '编译错误，基类对象不能由派生类对象初始化',
        'b 成为 Derived 对象的引用'
      ],
      ans: 'B',
      why: '用一个派生类对象初始化基类对象时，只调用基类的拷贝构造（或赋值），派生类新增的成员被「切掉」，这种现象叫对象切片。b 的静态类型和动态类型都是 Base，通过 b 调用虚函数不会触发多态。要保留多态必须用基类指针或引用。'
    },
    {
      n: 9, type: 'multi', diff: 4, point: '重载、重写与隐藏',
      stem: '关于重载（overload）、重写（override）和隐藏，下列说法正确的有：',
      opts: [
        '函数重载要求同一作用域内函数名相同、参数列表不同',
        '重写要求派生类与基类函数名、参数列表、返回类型相同（协变返回类型除外），且基类函数为虚函数',
        '派生类定义与基类同名的函数会隐藏基类的所有同名函数',
        '重载可以在不同作用域之间发生',
        '重写体现的是运行期多态'
      ],
      ans: 'ABCE',
      why: 'A 对：重载只按参数列表区分，同一作用域；B 对：重写要求签名一致且基类为 virtual；C 对：派生类同名函数会隐藏基类所有同名重载（包括参数不同的）；D 错：不同作用域的同名函数是隐藏 / 重写，不是重载；E 对：重写配合基类指针 / 引用实现运行期多态。'
    },
    {
      n: 10, type: 'single', diff: 3, point: '公有继承的访问权限',
      stem: '在公有继承（public inheritance）下，基类的 protected 成员在派生类中的访问权限是：',
      opts: ['public', 'protected', 'private', '不可访问'],
      ans: 'B',
      why: '公有继承时：基类 public → 派生类 public；基类 protected → 派生类 protected；基类 private 成员在派生类中不可直接访问（仍是基类私有）。'
    },
    {
      n: 11, type: 'code', diff: 4, point: '多态：图形面积',
      stem: '定义抽象基类 `Shape`，含纯虚函数 `area()`；派生类 `Circle`（半径 r）和 `Rectangle`（长 w、宽 h）分别实现 `area()`。读入若干图形：第一行 n（1 ≤ n ≤ 100），接下来 n 行每行以 `C r` 或 `R w h` 表示一个圆或矩形（实数）。用基类指针数组存放这些对象，输出所有图形面积之和（保留两位小数）。\n\n输入：第一行 n；接下来 n 行，`C r` 或 `R w h`。\n输出：一行，总面积，保留两位小数。',
      hint: '`const double PI = acos(-1.0);`；用 `vector<Shape*> shapes;` 存放 `new Circle(r)` / `new Rectangle(w, h)`，遍历调用 `area()` 累加。',
      solution: '#include <iostream>\n#include <vector>\n#include <iomanip>\n#include <cmath>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual double area() const = 0;\n    virtual ~Shape() {}\n};\n\nclass Circle : public Shape {\n    double r;\npublic:\n    Circle(double r) : r(r) {}\n    double area() const override { return acos(-1.0) * r * r; }\n};\n\nclass Rectangle : public Shape {\n    double w, h;\npublic:\n    Rectangle(double w, double h) : w(w), h(h) {}\n    double area() const override { return w * h; }\n};\n\nint main()\n{\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<Shape*> shapes;\n    for (int i = 0; i < n; i++) {\n        char t;\n        cin >> t;\n        if (t == \'C\') { double r; cin >> r; shapes.push_back(new Circle(r)); }\n        else { double w, h; cin >> w >> h; shapes.push_back(new Rectangle(w, h)); }\n    }\n    double sum = 0;\n    for (auto p : shapes) { sum += p->area(); delete p; }\n    cout << fixed << setprecision(2) << sum << endl;\n    return 0;\n}',
      keypoints: [
        '基类 `area()` 为纯虚函数，`Shape` 不能实例化',
        '用 `Shape*` 数组 / vector 存放派生类对象，调用 `area()` 触发多态',
        '基类虚析构函数保证 `delete p` 正确析构派生类对象',
        '`acos(-1.0)` 取 π，输出保留两位小数'
      ],
      why: '考点：抽象类与运行时多态。常见失分：① 用对象数组而不是指针数组导致对象切片；② 忘记虚析构函数；③ 忘记释放 new 出来的对象；④ 把 π 写成 3.14 导致精度不够。'
    },
    {
      n: 12, type: 'code', diff: 4, point: '继承：员工工资',
      stem: '定义基类 `Employee`，包含姓名 `name`、基本工资 `base`，虚函数 `salary()` 返回基本工资。派生类 `Manager` 增加绩效奖金 `bonus`，重写 `salary()` 返回基本工资加奖金。读入 n 名员工（第一行 n），接下来每行先输入类型 `E` 或 `M`：若为 `E` 输入姓名和基本工资；若为 `M` 输入姓名、基本工资和奖金。用基类指针统计并输出所有员工的工资总和（保留两位小数）。\n\n输入：第一行 n；接下来 n 行，`E name base` 或 `M name base bonus`（工资、奖金为实数）。\n输出：一行，工资总和，保留两位小数。',
      hint: '`class Manager : public Employee` 中用 `Employee(name, base)` 初始化基类；`salary()` 前加 `override`；用 `vector<Employee*>` 存放并遍历。',
      solution: '#include <iostream>\n#include <vector>\n#include <string>\n#include <iomanip>\nusing namespace std;\n\nclass Employee {\nprotected:\n    string name;\n    double base;\npublic:\n    Employee(string n, double b) : name(n), base(b) {}\n    virtual double salary() const { return base; }\n    virtual ~Employee() {}\n};\n\nclass Manager : public Employee {\n    double bonus;\npublic:\n    Manager(string n, double b, double bo) : Employee(n, b), bonus(bo) {}\n    double salary() const override { return base + bonus; }\n};\n\nint main()\n{\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<Employee*> emps;\n    for (int i = 0; i < n; i++) {\n        char t;\n        string name;\n        double base, bonus;\n        cin >> t >> name >> base;\n        if (t == \'M\') { cin >> bonus; emps.push_back(new Manager(name, base, bonus)); }\n        else emps.push_back(new Employee(name, base));\n    }\n    double sum = 0;\n    for (auto p : emps) { sum += p->salary(); delete p; }\n    cout << fixed << setprecision(2) << sum << endl;\n    return 0;\n}',
      keypoints: [
        '派生类构造函数用初始化列表调用基类构造函数',
        '`salary()` 声明为虚函数，派生类用 `override` 重写',
        '通过基类指针 `p->salary()` 调用，按实际对象类型分派',
        '基类虚析构函数 + 遍历后 `delete p`'
      ],
      why: '考点：继承与虚函数。常见失分：① 派生类没有初始化基类成员；② `salary()` 忘记 `virtual` 导致按基类版本计算；③ 把 `protected` 写成 `private` 导致派生类无法访问 `base`。'
    }
  ]
});
