/* 第 9 章 · 指针（大纲九） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 9,
  glyph: '09',
  hue: '#e11d48',
  title: '指针',
  outlineNo: '九',
  subtitle: '指针运算 · 二级指针 · 函数指针 · 指针与数组',
  tagline: '指针是 C 的灵魂，也是笔试里最容易丢分的地方：*p++ 到底先加谁？数组指针和指针数组差在哪？',
  lead: '这一章按「读声明 → 算偏移 → 追指向」三步走：先读懂声明（右左法则），再算指针运算的偏移量（单位是元素不是字节），最后跟踪每次解引用与自增后指向哪里。',
  exam: { note: '本章默认 64 位环境（指针 8 字节）。建议手画内存格子图跟踪指针。' },
  outline: [
    '地址与指针变量的概念，地址运算符与间址（取内容）运算符。',
    '一维数组和字符串的地址以及指向变量、数组、字符串、结构体的指针变量的定义，通过指针引用以上各类型数据。',
    '用指针作函数参数，返回值为指针类型的函数。'
  ],
  sections: [
    {
      id: 'basic', kicker: '基础', title: '地址、指针与指针运算',
      html: `
<p class="lead"><code>&amp;</code> 取地址，<code>*</code> 解引用（取内容）。指针的加减以<strong>所指类型的大小</strong>为单位：<code>int *p; p + 1</code> 实际地址加 4；同类型指针相减得到相隔的<strong>元素个数</strong>。</p>
<script type="text/c" data-title="三种自增写法的区别">
int a[] = {1, 2, 3};
int *p = a;
int x = *p++;     /* 等价 *(p++)：取 a[0] 的值，然后 p 指向 a[1] */
int y = (*p)++;   /* 取 a[1] 的值，然后把 a[1] 自增；p 不动 */
int z = *++p;     /* 等价 *(++p)：p 先指向 a[2]，再取值 */
</script>
<div class="tbl"><table>
<thead><tr><th>声明</th><th>含义</th><th>64 位 sizeof</th></tr></thead>
<tbody>
<tr><td class="mono">int *p[4]</td><td>指针数组：4 个元素，每个是 int*</td><td class="num">32</td></tr>
<tr><td class="mono">int (*p)[4]</td><td>数组指针：指向「4 个 int 的数组」</td><td class="num">8</td></tr>
<tr><td class="mono">int (*f)(int, int)</td><td>函数指针：指向「两个 int → int」的函数</td><td class="num">8</td></tr>
<tr><td class="mono">int *f(int, int)</td><td>函数声明：返回 int* 的函数</td><td class="num">—</td></tr>
<tr><td class="mono">int *(*p[3])(int)</td><td>数组（3 个元素），每个是「int → int*」的函数指针</td><td class="num">24</td></tr>
<tr><td class="mono">int **p</td><td>二级指针：指向「int* 变量」</td><td class="num">8</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>右左法则：</strong>从标识符出发，先向右看（<code>[]</code>、<code>()</code> 优先），再向左看；遇到括号调头。<code>[]</code> 与 <code>()</code> 的优先级高于 <code>*</code>，所以 <code>int *p[4]</code> 先结合成 <code>int *(p[4])</code>。</div>`
    },
    {
      id: 'adv', kicker: '进阶', title: '二级指针、函数指针与 void 指针',
      html: `
<p><strong>二级指针</strong> <code>int **pp</code> 指向一个 <code>int *</code> 变量，<code>**pp</code> 才是最终的 int。它常用于「在函数内修改调用者的指针」——例如让函数分配内存并写回指针。</p>
<script type="text/c" data-title="二级指针修改指针本身">
void set_null(int **p) { *p = NULL; }   /* 修改的是调用者的指针 */
int main(void) {
    int x = 1, *p = &x;
    set_null(&p);                        /* 传指针的地址 */
    return 0;
}
</script>
<div class="tbl"><table>
<thead><tr><th>写法</th><th>说明</th></tr></thead>
<tbody>
<tr><td class="mono">int (*f)(int, int) = add;</td><td>函数名退化为函数指针；调用可写 <code>f(3, 4)</code> 或 <code>(*f)(3, 4)</code></td></tr>
<tr><td class="mono">void *p</td><td>通用指针：可接收任意对象指针，不能直接解引用或做算术；<code>malloc</code> 返回 <code>void *</code></td></tr>
<tr><td class="mono">int *p; *p = 1;</td><td>野指针解引用，未定义行为；指针使用前必须初始化</td></tr>
<tr><td class="mono">char *s = "abc"; s = "def";</td><td>合法：改的是指针的指向；<code>char s[] = "abc"; s = "def";</code> 非法</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>free 之后：</strong><code>free(p)</code> 不会把 p 置空，p 变成悬空指针；再次解引用或重复 free 都是未定义行为。好习惯是 <code>free(p); p = NULL;</code>。</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 3, point: '指针与数组',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a[5] = {10, 20, 30, 40, 50};\n    int *p = a + 2;\n    printf("%d %d\\n", *p, *(p + 1));\n    return 0;\n}',
      expect: '30 40',
      opts: ['10 20', '20 30', '30 40', '30 50'],
      ans: 'C',
      why: '<code>a + 2</code> 指向 a[2]（30），<code>*(p + 1)</code> 是 a[3]（40）。指针加 1 偏移一个 int（4 字节）。'
    },
    {
      n: 2, type: 'blank', diff: 4, point: '指针相减',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a[5];\n    int *p = &a[4], *q = &a[1];\n    printf("%d\\n", (int)(p - q));\n    return 0;\n}',
      expect: '3',
      ans: ['3'],
      accept: [['3']],
      why: '同类型指针相减得到的是相隔的<strong>元素个数</strong>（不是字节数）：4 − 1 = 3，字节差是 12。'
    },
    {
      n: 3, type: 'blank', diff: 4, point: '*p++ / (*p)++ / *++p',
      stem: '写出下面程序的输出（六个整数，空格分隔）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a[] = {1, 2, 3};\n    int *p = a;\n    int x = *p++;\n    int y = (*p)++;\n    int z = *++p;\n    printf("%d %d %d %d %d %d\\n", x, y, z, a[0], a[1], a[2]);\n    return 0;\n}',
      expect: '1 2 3 1 3 3',
      ans: ['1 2 3 1 3 3'],
      accept: [['1 2 3 1 3 3']],
      why: '<code>*p++</code> 等价 <code>*(p++)</code>：取 a[0]=1，p 指向 a[1]；<code>(*p)++</code> 取 a[1]=2 并把 a[1] 自增为 3，p 不动；<code>*++p</code> 等价 <code>*(++p)</code>：p 先移到 a[2] 再取 3。最终 a = {1, 3, 3}，x=1，y=2，z=3。'
    },
    {
      n: 4, type: 'blank', diff: 4, point: '二级指针',
      stem: '写出下面程序的输出（两个整数，空格分隔）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int x = 10;\n    int *p = &x;\n    int **pp = &p;\n    **pp = 20;\n    printf("%d %d\\n", x, *p);\n    return 0;\n}',
      expect: '20 20',
      ans: ['20 20'],
      accept: [['20 20']],
      why: 'pp 指向 p，p 指向 x；<code>**pp = 20</code> 等价于 <code>x = 20</code>，所以 x 与 *p 都是 20。'
    },
    {
      n: 5, type: 'single', diff: 4, point: '指针数组 vs 数组指针',
      stem: '`int *p[4]` 与 `int (*p)[4]` 的区别是：',
      opts: [
        '两者完全相同',
        '`int *p[4]` 是指针数组（4 个元素，每个是 int 指针）；`int (*p)[4]` 是数组指针（指向含 4 个 int 的数组）',
        '`int *p[4]` 是数组指针；`int (*p)[4]` 是指针数组',
        '两者都是指向 4 个 int 的指针'
      ],
      ans: 'B',
      why: '<code>[]</code> 的优先级高于 <code>*</code>：<code>int *p[4]</code> 先结合成 <code>int *(p[4])</code>，p 是数组，元素是 int 指针；<code>int (*p)[4]</code> 用括号强制 p 先与 <code>*</code> 结合，p 是指针，指向「4 个 int 的数组」。64 位下两者 sizeof 分别是 32 和 8。'
    },
    {
      n: 6, type: 'blank', diff: 5, point: '数组指针与偏移',
      stem: '写出下面程序的输出（两个整数，空格分隔）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a[3][4] = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};\n    int (*p)[4] = a;\n    printf("%d %d\\n", *(*(p + 1) + 2), *(*(p + 2) - 1));\n    return 0;\n}',
      expect: '7 8',
      ans: ['7 8'],
      accept: [['7 8']],
      why: 'p 是指向「4 个 int 的数组」的指针，p+1 指向 a[1]；<code>*(p+1)</code> 是 a[1] 的首地址（int*），再 +2 得 a[1][2] = 7。<code>*(p+2)</code> 是 a[2] 的首地址，减 1 指向 a[1][3] = 8（二维数组连续存放）。'
    },
    {
      n: 7, type: 'single', diff: 5, point: '函数指针声明',
      stem: '下列声明中，**指向函数的指针**是：',
      opts: ['`int *fp(int, int);`', '`int (*fp)(int, int);`', '`int *(*fp)(int, int);`', '`int fp[2](int, int);`'],
      ans: 'B',
      why: '<code>int (*fp)(int, int);</code> 中括号让 fp 先与 <code>*</code> 结合，fp 是指针，指向「参数为两个 int、返回 int」的函数。A 是返回 int* 的函数声明；C 是指向「返回 int* 的函数」的指针；D 写法非法。'
    },
    {
      n: 8, type: 'blank', diff: 5, point: '函数指针调用',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint add(int a, int b) { return a + b; }\nint main(void)\n{\n    int (*f)(int, int) = add;\n    printf("%d\\n", f(3, 4) + (*f)(5, 6));\n    return 0;\n}',
      expect: '18',
      ans: ['18'],
      accept: [['18']],
      why: 'f 指向 add，<code>f(3, 4)</code> = 7，<code>(*f)(5, 6)</code> = 11（函数指针调用时 <code>*f</code> 与 <code>f</code> 等价），合计 18。'
    },
    {
      n: 9, type: 'single', diff: 4, point: '字符指针与字符数组赋值',
      stem: '下面说法正确的是：',
      opts: [
        '`char *s = "abc"; s = "def";` 合法',
        '`char s[] = "abc"; s = "def";` 合法',
        '`char *s = "abc"; s[0] = \'x\';` 合法',
        '`char s[] = "abc"; s = "def";` 与 `char *s = "abc"; s = "def";` 都合法'
      ],
      ans: 'A',
      why: '<code>char *s</code> 是指针变量，可以改指向（<code>s = "def"</code> 改的是指针本身，合法）；<code>char s[]</code> 是数组，数组名不可赋值，<code>s = "def"</code> 非法；<code>s[0] = \'x\'</code> 修改字符串字面量是未定义行为。'
    },
    {
      n: 10, type: 'blank', diff: 4, point: '指针遍历字符串',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    char s[] = "abcdef";\n    char *p = s;\n    while (*p) p++;\n    printf("%d\\n", (int)(p - s));\n    return 0;\n}',
      expect: '6',
      ans: ['6'],
      accept: [['6']],
      why: 'p 从 s 出发走到结尾的 <code>\\0</code> 处，<code>p - s</code> 就是字符个数 6。'
    },
    {
      n: 11, type: 'single', diff: 5, point: 'void* 指针',
      stem: '关于 `void *` 指针，下列说法正确的是：',
      opts: [
        '可以直接解引用 `*p`',
        '可以接收任意类型的对象指针，但解引用前必须转换为具体类型；C 标准不允许直接对它做算术运算',
        '不能接收 `int *` 类型的实参',
        '`void *` 与 `int *` 的大小一定不同'
      ],
      ans: 'B',
      why: '<code>void *</code> 是通用指针：任何对象指针都能隐式转换为 <code>void *</code> 再转回；但不能直接解引用（不知道所指类型的大小），C 标准也不允许直接对 <code>void *</code> 做 <code>p + 1</code> 这类算术（GCC 作为扩展按字节处理，不可依赖）。所有对象指针大小相同。'
    },
    {
      n: 12, type: 'blank', diff: 5, point: '指针数组与字符串',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    char *s[] = {"apple", "banana", "cherry"};\n    printf("%c%c %s\\n", *s[1], *(s[2] + 3), s[0] + 1);\n    return 0;\n}',
      expect: 'br pple',
      ans: ['br pple'],
      accept: [['br pple']],
      why: '<code>s[1]</code> 是 "banana" 的首地址，<code>*s[1]</code> 是 <code>b</code>；<code>s[2] + 3</code> 指向 "cherry" 的第 4 个字符 <code>r</code>；<code>s[0] + 1</code> 指向 "pple"，用 %s 输出 pple。整行 <code>br pple</code>。'
    },
    {
      n: 13, type: 'single', diff: 4, point: '野指针与空指针',
      stem: '下面关于指针初始化的说法，正确的是：',
      opts: [
        '`int *p; *p = 10;` 合法，p 会自动指向某个可用内存',
        '`int *p;` 定义的指针未初始化时是野指针，解引用是未定义行为',
        '`free(p);` 之后 p 会自动变成 NULL',
        '指针可以指向任意整数，如 `int *p = 100;`'
      ],
      ans: 'B',
      why: '未初始化的局部指针是野指针，指向不确定的地址，解引用是 UB；<code>free</code> 后指针不会自动置 NULL（应手动 <code>p = NULL</code>）；指针只能指向对象或空，<code>int *p = 100;</code> 需要强转且解引用非法。'
    },
    {
      n: 14, type: 'single', diff: 5, point: '复杂声明读法',
      stem: '声明 `int *(*p[3])(int);` 的含义是：',
      opts: [
        'p 是函数，返回指向 3 个 int 指针的数组',
        'p 是数组（3 个元素），每个元素是指向「参数 int、返回 int* 的函数」的指针',
        'p 是指向函数的指针，函数返回 int*',
        'p 是指针数组，每个元素是 int*'
      ],
      ans: 'B',
      why: '从 p 出发：<code>p[3]</code> → p 是 3 个元素的数组；<code>*p[3]</code> → 元素是指针；<code>(*p[3])(int)</code> → 指向函数（参数 int）；<code>int *(...)(int)</code> → 函数返回 int*。所以 p 是「3 个函数指针的数组」，函数参数为 int、返回 int*。'
    },
    {
      n: 15, type: 'multi', diff: 4, point: '指针说法',
      stem: '关于指针，下列说法正确的有：',
      opts: [
        '同一平台上所有对象指针的大小相同',
        '`&a[0]` 与数组名 `a` 的值相同',
        '`p[i]` 等价于 `*(p + i)`',
        '`char *p = &x;`（x 是 int）不需要强制类型转换',
        '`a + 1` 相对 `a` 偏移一个数组元素的大小'
      ],
      ans: 'ABCE',
      why: 'A、B、C、E 正确。D 错：<code>int *</code> 不能隐式转换为 <code>char *</code>，标准要求强制转换 <code>(char *)&amp;x</code>，部分编译器只给警告但不代表合法。'
    },
    {
      n: 16, type: 'code', diff: 5, point: '指针实现字符串与查找',
      stem: '用指针实现两个函数：`void reverse(char *s)` 把字符串原地反转；`int *find_max(int *a, int n)` 返回数组中最大元素的指针（元素互不相同）。在 `main` 中读入一个单词（不含空格，长度 ≤ 100）与 n（n ≤ 100）个整数，先输出反转后的单词，再输出最大值及其下标（空格分隔）。例如输入 `hello 5 3 9 2 7`，输出 `olleh 9 1`。',
      hint: 'reverse 用左右两个指针向中间交换，右指针先走到 `\\0` 再减 1；find_max 用指针遍历，记录最大值指针，下标用 `maxp - a` 得到。',
      solution: '#include <stdio.h>\n\nvoid reverse(char *s)\n{\n    char *l = s, *r = s;\n    while (*r) r++;\n    r--;\n    while (l < r) {\n        char t = *l; *l = *r; *r = t;\n        l++; r--;\n    }\n}\n\nint *find_max(int *a, int n)\n{\n    int *maxp = a, *p = a;\n    for (; p < a + n; p++) {\n        if (*p > *maxp) maxp = p;\n    }\n    return maxp;\n}\n\nint main(void)\n{\n    char s[105];\n    int n, a[105];\n    if (scanf("%100s%d", s, &n) != 2) return 0;\n    for (int i = 0; i < n; i++) scanf("%d", &a[i]);\n    reverse(s);\n    int *m = find_max(a, n);\n    printf("%s %d %d\\n", s, *m, (int)(m - a));\n    return 0;\n}',
      keypoints: [
        'reverse 用双指针向中间交换，注意空串与单字符',
        'find_max 返回指针，下标用 `maxp - a` 计算',
        '字符串输入用 `%100s` 限制宽度',
        '指针遍历条件 `p < a + n`'
      ],
      why: '考点：指针作参数与返回指针。<code>m - a</code> 得到的是元素下标；reverse 先找尾指针再交换，<code>r--</code> 跳过结尾的 <code>\\0</code>。'
    }
  ]
});
