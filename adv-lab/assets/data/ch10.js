/* 第 10 章 · 结构体与共同体（大纲十） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 10,
  glyph: '10',
  hue: '#0ea5e9',
  title: '结构体与共同体',
  outlineNo: '十',
  subtitle: '内存对齐 · 位域 · union · typedef',
  tagline: '结构体的大小不是成员大小之和：对齐填充、union 共享内存、位域、typedef 与链表',
  lead: '这一章的核心是「内存长什么样」：结构体成员之间为什么有空洞？union 为什么所有成员地址相同？位域怎么算大小？把对齐规则和 union 的共享模型吃透，sizeof 题就变成送分题。',
  exam: { note: '本章 sizeof 题默认 x86-64 环境（char 1、short 2、int 4、double 8，小端序）。' },
  outline: [
    '用 typedef 说明一个新类型。',
    '结构体和共同体类型数据的定义和成员的引用。'
  ],
  sections: [
    {
      id: 'struct', kicker: '结构体', title: '内存对齐：sizeof 为什么比成员之和大',
      html: `
<p class="lead">结构体成员按声明顺序依次存放，但每个成员的偏移必须是<strong>自身大小</strong>的整数倍（不足处插入填充字节）；结构体总大小必须是<strong>最大成员大小</strong>的整数倍。</p>
<script type="text/c" data-title="对齐计算示例">
struct S { char a; int b; char c; };
/* a 偏移 0（1 字节）
   b 需要 4 对齐 → 偏移 4（填充 3 字节）
   c 偏移 8（1 字节）
   总大小向上取整到 4 的倍数 → 12 */
</script>
<div class="tbl"><table>
<thead><tr><th>结构体</th><th>偏移</th><th>sizeof</th></tr></thead>
<tbody>
<tr><td class="mono">struct { char a; int b; char c; }</td><td>a@0, b@4, c@8</td><td class="num">12</td></tr>
<tr><td class="mono">struct { char a; char c; int b; }</td><td>a@0, c@1, b@4</td><td class="num">8</td></tr>
<tr><td class="mono">struct { char a; double b; short c; }</td><td>a@0, b@8, c@16</td><td class="num">24</td></tr>
<tr><td class="mono">struct { int b; char a; char c; }</td><td>b@0, a@4, c@5</td><td class="num">8</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>节省内存：</strong>把大成员放前面、小成员放一起（按大小降序排列）可以减少填充。<br><strong>成员访问：</strong>结构体变量用 <code>.</code>，结构体指针用 <code>-></code>（<code>p->x</code> 等价于 <code>(*p).x</code>）；同类型结构体可以整体赋值，但不能用 <code>==</code> 比较。</div>`
    },
    {
      id: 'union', kicker: '共同体与位域', title: 'union 共享内存、位域与 typedef',
      html: `
<p><strong>union（共同体）</strong>的所有成员共享同一块内存，起始地址相同，大小等于最大成员的大小（并向上取整到最大成员对齐的倍数）。同一时刻只有一个成员有效，常用于类型双关（如用 char 数组观察 int 的字节序）。</p>
<script type="text/c" data-title="union 观察字节序（小端序）">
union U { int i; char c[4]; };
union U u;
u.i = 0x41424344;
/* 小端序内存：44 43 42 41 → c[0]='D'  c[3]='A' */
</script>
<div class="tbl"><table>
<thead><tr><th>写法</th><th>说明</th></tr></thead>
<tbody>
<tr><td class="mono">typedef struct { int x, y; } Point;</td><td>给匿名结构体起别名 Point；typedef 不是新类型</td></tr>
<tr><td class="mono">typedef struct Node { int v; struct Node *next; } Node;</td><td>链表节点：结构体内可以包含指向自身类型的指针，不能包含自身变量</td></tr>
<tr><td class="mono">unsigned a : 3;</td><td>位域：a 占 3 个二进制位，范围 0~7；按底层类型（unsigned int）对齐，整个结构体通常为 4 字节</td></tr>
<tr><td class="mono">union { char c[5]; int i; double d; }</td><td>最大成员 double 8 字节 → sizeof 为 8（char[5] 向上取整到 8）</td></tr>
</tbody></table></div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 3, point: '结构体变量操作',
      stem: '关于结构体变量，下列说法正确的是：',
      opts: [
        '两个同类型结构体变量可以用 `==` 比较是否相等',
        '同类型结构体变量可以整体赋值，如 `a = b;`',
        '结构体成员不能是指针',
        '结构体变量不能作为函数参数'
      ],
      ans: 'B',
      why: '同类型结构体可以整体赋值（逐成员拷贝）；不能用 <code>==</code> 比较（需要逐成员比较）；成员可以是指针；结构体可以作为函数参数和返回值（值传递会拷贝整个结构体）。'
    },
    {
      n: 2, type: 'blank', diff: 4, point: '结构体内存对齐',
      stem: '写出下面程序的输出（int 4 字节，char 1 字节）。',
      code: '#include <stdio.h>\nstruct S { char a; int b; char c; };\nint main(void)\n{\n    printf("%d\\n", (int)sizeof(struct S));\n    return 0;\n}',
      expect: '12',
      ans: ['12'],
      accept: [['12']],
      why: '每个成员的偏移必须是其大小的整数倍，总大小是最大成员大小的整数倍：a 偏移 0，b 需要 4 对齐 → 偏移 4（填充 3 字节），c 偏移 8，总大小向上取整到 4 的倍数 → 12。'
    },
    {
      n: 3, type: 'blank', diff: 5, point: '结构体对齐（double）',
      stem: '写出下面程序的输出（double 8 字节，short 2 字节，char 1 字节）。',
      code: '#include <stdio.h>\nstruct S { char a; double b; short c; };\nint main(void)\n{\n    printf("%d\\n", (int)sizeof(struct S));\n    return 0;\n}',
      expect: '24',
      ans: ['24'],
      accept: [['24']],
      why: 'a 偏移 0；b 需要 8 对齐 → 偏移 8（填充 7 字节）；c 偏移 16（2 字节）；总大小向上取整到 8 的倍数 → 24。'
    },
    {
      n: 4, type: 'single', diff: 4, point: '调整成员顺序减小 sizeof',
      stem: '下列结构体中，`sizeof` 最小的是（int 4 字节，double 8 字节）：',
      opts: [
        '`struct { char a; int b; char c; };`',
        '`struct { char a; char c; int b; };`',
        '`struct { char a; int b; char c; char d; };`',
        '`struct { char a; double b; };`'
      ],
      ans: 'B',
      why: 'B：a@0、c@1、b@4，总大小 8。A：a@0、b@4、c@8 → 12；C：a@0、b@4、c@8、d@9 → 12；D：a@0、b@8 → 16。把小的成员放在一起可以减少填充。'
    },
    {
      n: 5, type: 'blank', diff: 4, point: 'union 共享内存与字节序',
      stem: '在**小端序**、int 4 字节的环境下，写出下面程序的输出。',
      code: '#include <stdio.h>\nunion U { int i; char c[4]; };\nint main(void)\n{\n    union U u;\n    u.i = 0x41424344;\n    printf("%c%c\\n", u.c[0], u.c[3]);\n    return 0;\n}',
      expect: 'DA',
      ans: ['DA'],
      accept: [['DA']],
      why: 'union 所有成员共享同一块内存。小端序下 0x41424344 从低地址到高地址依次是 44 43 42 41，即 c[0]=\'D\'、c[1]=\'C\'、c[2]=\'B\'、c[3]=\'A\'，输出 DA。'
    },
    {
      n: 6, type: 'blank', diff: 5, point: 'union 的大小',
      stem: '写出下面程序的输出（double 8 字节，int 4 字节）。',
      code: '#include <stdio.h>\nunion U { char c[5]; int i; double d; };\nint main(void)\n{\n    printf("%d\\n", (int)sizeof(union U));\n    return 0;\n}',
      expect: '8',
      ans: ['8'],
      accept: [['8']],
      why: 'union 的大小等于最大成员的大小，并按最大成员的对齐要求向上取整：最大成员 double 是 8 字节，char[5] 只需 5 字节，向上取整到 8 的倍数 → 8。'
    },
    {
      n: 7, type: 'single', diff: 4, point: 'typedef 与自引用结构',
      stem: '关于 `typedef struct { int x, y; } Point;` 与 `typedef struct Node { int v; struct Node *next; } Node;`，下列说法正确的是：',
      opts: [
        '`Point` 是一种全新的数据类型，与 `struct { int x, y; }` 完全不同',
        '`typedef` 只是给类型起别名，`Point` 与 `struct { int x, y; }` 是同一种类型',
        '结构体内部不能包含指向自身类型的指针',
        '结构体内部可以直接包含自身类型的变量'
      ],
      ans: 'B',
      why: 'typedef 定义的是类型别名，不是新类型；Point 与那个匿名结构体是同一类型。结构体可以包含指向自身类型的<strong>指针</strong>（链表节点的标准写法），但不能直接包含自身类型的变量（大小无法确定）。'
    },
    {
      n: 8, type: 'blank', diff: 4, point: '结构体指针与链表',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nstruct Node { int v; struct Node *next; };\nint main(void)\n{\n    struct Node c = {3, NULL}, b = {2, &c}, a = {1, &b};\n    struct Node *p = &a;\n    int s = 0;\n    while (p) { s = s * 10 + p->v; p = p->next; }\n    printf("%d\\n", s);\n    return 0;\n}',
      expect: '123',
      ans: ['123'],
      accept: [['123']],
      why: '链表 a → b → c：s 依次变成 1、12、123。'
    },
    {
      n: 9, type: 'single', diff: 5, point: '位域',
      stem: '下面结构体中，`a` 能表示的范围与 `sizeof(struct B)` 分别是（unsigned int 4 字节）：',
      code: 'struct B { unsigned a : 3; unsigned b : 5; };',
      opts: [
        'a 的范围 0~7，sizeof 为 4',
        'a 的范围 0~3，sizeof 为 1',
        'a 的范围 0~7，sizeof 为 2',
        'a 的范围 0~15，sizeof 为 4'
      ],
      ans: 'A',
      why: '位域 <code>unsigned a : 3</code> 表示 a 占 3 个二进制位，范围 0~7；a 与 b 共 8 位，但底层存储单元是 unsigned int（4 字节），<code>sizeof(struct B)</code> 为 4（按 int 对齐）。'
    },
    {
      n: 10, type: 'blank', diff: 5, point: '结构体数组与指针',
      stem: '写出下面程序的输出（两个整数，空格分隔）。',
      code: '#include <stdio.h>\nstruct P { int x, y; } a[3] = {{1, 2}, {3, 4}, {5, 6}};\nint main(void)\n{\n    struct P *p = a + 1;\n    printf("%d %d\\n", p->y, (p + 1)->x);\n    return 0;\n}',
      expect: '4 5',
      ans: ['4 5'],
      accept: [['4 5']],
      why: 'p 指向 a[1]（{3, 4}），p->y = 4；(p + 1) 指向 a[2]（{5, 6}），(p + 1)->x = 5。'
    },
    {
      n: 11, type: 'single', diff: 4, point: '结构体作函数参数',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nstruct P { int x, y; };\nvoid f(struct P p) { p.x = 100; }\nint main(void)\n{\n    struct P a = {1, 2};\n    f(a);\n    printf("%d %d\\n", a.x, a.y);\n    return 0;\n}',
      expect: '1 2',
      opts: ['1 2', '100 2', '100 100', '编译错误'],
      ans: 'A',
      why: '结构体作参数也是值传递：f 里修改的是副本 p，main 中的 a 不受影响。要修改实参应传指针 <code>void f(struct P *p)</code>。'
    },
    {
      n: 12, type: 'blank', diff: 5, point: '小端序判断',
      stem: '写出下面程序在小端序（x86-64）机器上的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int x = 1;\n    char *p = (char *)&x;\n    printf("%d\\n", *p);\n    return 0;\n}',
      expect: '1',
      ans: ['1'],
      accept: [['1']],
      why: 'x = 1 在小端序内存中低地址存放最低有效字节 0x01，p 指向 x 的首字节，*p = 1。大端序机器上首字节是 0x00，输出 0。这个技巧常用来判断大小端。'
    },
    {
      n: 13, type: 'multi', diff: 4, point: '结构体 / 共同体 / typedef',
      stem: '关于结构体、共同体与 typedef，下列说法正确的有：',
      opts: [
        '结构体成员在内存中连续存放，但可能插入填充字节',
        'union 的所有成员共享起始地址，同一时刻只有一个成员有效',
        'typedef 定义的是类型别名，不是一种全新的类型',
        '结构体可以包含指向自身类型的指针',
        '结构体可以直接包含自身类型的变量'
      ],
      ans: 'ABCD',
      why: 'A、B、C、D 正确。E 错：结构体直接包含自身类型的变量会导致大小无限递归，不允许；但可以包含自身类型的<strong>指针</strong>（大小固定）。'
    },
    {
      n: 14, type: 'code', diff: 5, point: '结构体排序',
      stem: '定义学生结构体（学号 `id`、姓名 `name`、三门成绩 `s[3]`）。读入 n（n ≤ 100）个学生的信息（学号 姓名 成绩1 成绩2 成绩3），按总分从高到低排序；总分相同按学号从小到大排序。输出排序后的每行：`学号 姓名 总分`。',
      hint: '用 `qsort` 配合比较函数，或手写排序交换整个结构体。比较函数先比总分，再比学号。',
      solution: '#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    int id;\n    char name[32];\n    int s[3];\n    int total;\n} Student;\n\nint cmp(const void *a, const void *b)\n{\n    const Student *x = (const Student *)a;\n    const Student *y = (const Student *)b;\n    if (x->total != y->total) return y->total - x->total;\n    return x->id - y->id;\n}\n\nint main(void)\n{\n    Student stu[105];\n    int n;\n    if (scanf("%d", &n) != 1) return 0;\n    for (int i = 0; i < n; i++) {\n        scanf("%d%31s%d%d%d", &stu[i].id, stu[i].name, &stu[i].s[0], &stu[i].s[1], &stu[i].s[2]);\n        stu[i].total = stu[i].s[0] + stu[i].s[1] + stu[i].s[2];\n    }\n    qsort(stu, n, sizeof(Student), cmp);\n    for (int i = 0; i < n; i++) {\n        printf("%d %s %d\\n", stu[i].id, stu[i].name, stu[i].total);\n    }\n    return 0;\n}',
      keypoints: [
        '结构体定义与 `typedef` 别名',
        '用 `qsort` + 比较函数（或手写排序交换整个结构体）',
        '比较函数：总分降序、学号升序',
        '`scanf("%31s")` 限制姓名长度',
        '总分在输入时计算一次'
      ],
      why: '考点：结构体数组与排序。常见错误：比较函数用减法可能溢出；总分相同没有二级比较；<code>scanf</code> 读字符串不加宽度限制。'
    }
  ]
});
