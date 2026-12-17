/* 第 6 章 · 数组的定义和引用（大纲六） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 6,
  glyph: '06',
  hue: '#8b5cf6',
  title: '数组的定义和引用',
  outlineNo: '六',
  subtitle: '一维 / 二维数组 · 字符串与字符数组 · 内存布局',
  tagline: 'sizeof 与 strlen 差在哪？数组名什么时候不退化？字符串字面量为什么不能改？',
  lead: '数组是数组，指针是指针——但在表达式里数组名常常退化成指针。这一章围绕三个核心区分：sizeof(数组) 与 sizeof(指针)、char 数组与 char 指针、有 \\0 与没有 \\0。',
  exam: { note: '本章默认 64 位环境（指针 8 字节，int 4 字节）。' },
  outline: [
    '一维数组和二维数组的定义、初始化和数组元素的引用。',
    '字符串与字符数组。'
  ],
  sections: [
    {
      id: 'array', kicker: '数组', title: '定义、初始化与内存布局',
      html: `
<p class="lead">数组在内存中是<strong>连续</strong>存放的；二维数组按<strong>行优先</strong>展开：<code>a[0][0], a[0][1], a[0][2], a[1][0]…</code>。</p>
<div class="tbl"><table>
<thead><tr><th>写法</th><th>结果</th></tr></thead>
<tbody>
<tr><td class="mono">int a[5] = {1, 2};</td><td>a = {1, 2, 0, 0, 0}，剩余元素自动补 0</td></tr>
<tr><td class="mono">int a[5] = {0};</td><td>全部元素为 0（最高频的清零写法）</td></tr>
<tr><td class="mono">int a[] = {1, 2, 3};</td><td>长度由初始化列表决定，为 3</td></tr>
<tr><td class="mono">int a[3][4] = {{1,2},{3,4,5}};</td><td>a[1] = {3,4,5,0}，a[2] 整行补 0</td></tr>
<tr><td class="mono">int a[2][3] = {1,2,3,4,5,6};</td><td>按行依次填充：a[0]={1,2,3}，a[1]={4,5,6}</td></tr>
<tr><td class="mono">a[0] = 1;</td><td>非法：数组不能整体赋值，只能逐个元素赋值</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>数组名退化：</strong>在大多数表达式中，数组名表示首元素地址 <code>&amp;a[0]</code>，可以写 <code>int *p = a;</code>。两个例外：<code>sizeof(a)</code> 得到整个数组字节数；<code>&amp;a</code> 的类型是「指向整个数组的指针」，<code>&amp;a + 1</code> 跳过整个数组。数组作函数参数时形参 <code>int a[10]</code> 会被调整为 <code>int *a</code>，函数内 <code>sizeof(a)</code> 是指针大小。</div>`
    },
    {
      id: 'string', kicker: '字符串', title: '字符数组、字符串字面量与指针',
      html: `
<p>C 没有专门的字符串类型，字符串是<strong>以 <code>\\0</code> 结尾的字符数组</strong>。字符串函数（strlen、strcpy、strcmp、printf("%s")）都靠 <code>\\0</code> 判断结束。</p>
<script type="text/c" data-title="三种写法的区别">
char s1[] = "hello";        /* 字符数组：6 字节（含 \0），可修改 */
char s2[5] = "hello";       /* 合法但没有 \0！strlen(s2) 越界 */
char *p  = "hello";         /* 指针指向只读字面量：sizeof(p)=8，不能改 p[0] */
char s3[] = {'h','e','l','l','o'};  /* 没有 \0，同样不能当字符串用 */
</script>
<div class="tbl"><table>
<thead><tr><th>表达式</th><th>char s[] = "hello"</th><th>char *p = "hello"</th></tr></thead>
<tbody>
<tr><td class="mono">sizeof</td><td>6（整个数组）</td><td>8（64 位指针）</td></tr>
<tr><td class="mono">strlen</td><td>5</td><td>5</td></tr>
<tr><td class="mono">s = "world" / p = "world"</td><td>非法（数组名不可赋值）</td><td>合法（改的是指针）</td></tr>
<tr><td class="mono">s[0] = 'H' / p[0] = 'H'</td><td>合法</td><td>未定义行为</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>转义序列占几个字符：</strong><code>\\t</code>、<code>\\\\</code>、<code>\\"</code>、<code>\\0</code>、<code>\\101</code>、<code>\\x41</code> 都各算<strong>一个</strong>字符；<code>sizeof</code> 还要加上结尾的 <code>\\0</code>，<code>strlen</code> 遇到第一个 <code>\\0</code> 就停。</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 3, point: '部分初始化',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a[5] = {1, 2};\n    printf("%d %d\\n", a[2], a[4]);\n    return 0;\n}',
      expect: '0 0',
      opts: ['0 0', '随机值 随机值', '1 2', '0 2'],
      ans: 'A',
      why: '数组部分初始化时，剩余元素自动补 0：a = {1, 2, 0, 0, 0}，a[2] 与 a[4] 都是 0。'
    },
    {
      n: 2, type: 'single', diff: 4, point: 'sizeof 数组',
      stem: '下面程序的输出是（`int` 4 字节）：',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a[] = {1, 2, 3, 4, 5};\n    printf("%d %d\\n", (int)sizeof(a), (int)(sizeof(a) / sizeof(a[0])));\n    return 0;\n}',
      expect: '20 5',
      opts: ['20 5', '5 5', '20 20', '4 5'],
      ans: 'A',
      why: '<code>sizeof(a)</code> 是整个数组的字节数 5 × 4 = 20；<code>sizeof(a) / sizeof(a[0])</code> 是元素个数 5。这是求数组长度的标准写法。'
    },
    {
      n: 3, type: 'single', diff: 4, point: '数组参数退化为指针',
      stem: '在 64 位环境下，下面程序的输出是：',
      code: '#include <stdio.h>\nvoid f(int a[10])\n{\n    printf("%d\\n", (int)sizeof(a));\n}\nint main(void)\n{\n    int a[10];\n    f(a);\n    return 0;\n}',
      expect: '8',
      opts: ['40', '10', '8', '4'],
      ans: 'C',
      why: '形参 <code>int a[10]</code> 会被调整为 <code>int *a</code>，函数内 <code>sizeof(a)</code> 是指针大小 8（64 位），不是数组大小。数组传参传的是首元素地址。'
    },
    {
      n: 4, type: 'blank', diff: 4, point: '二维数组部分初始化',
      stem: '写出下面程序的输出（两个整数，空格分隔）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a[3][4] = {{1, 2}, {3, 4, 5}};\n    printf("%d %d\\n", a[1][2], a[2][1]);\n    return 0;\n}',
      expect: '5 0',
      ans: ['5 0'],
      accept: [['5 0']],
      why: 'a[1] 初始化为 {3, 4, 5}，剩余补 0 → a[1][2] = 5；a[2] 整行未初始化，全部补 0 → a[2][1] = 0。'
    },
    {
      n: 5, type: 'single', diff: 4, point: '二维数组内存布局',
      stem: '定义 `int a[2][3];`，下列与 `&a[0][0] + 4` 等价的是：',
      opts: ['`a[0][4]`', '`a[1][0]`', '`a[1][1]`', '`a[1][2]`'],
      ans: 'C',
      why: '二维数组按行优先连续存放：a[0][0], a[0][1], a[0][2], a[1][0], a[1][1], a[1][2]。偏移 4 个 int 是 a[1][1]；a[1][0] 偏移 3，a[1][2] 偏移 5。'
    },
    {
      n: 6, type: 'blank', diff: 4, point: '字符数组与指针的 sizeof / strlen',
      stem: '写出下面程序的输出（四个整数，空格分隔，64 位环境）。',
      code: '#include <stdio.h>\n#include <string.h>\nint main(void)\n{\n    char s[] = "hello";\n    char *p = "hello";\n    printf("%d %d %d %d\\n", (int)sizeof(s), (int)strlen(s), (int)sizeof(p), (int)strlen(p));\n    return 0;\n}',
      expect: '6 5 8 5',
      ans: ['6 5 8 5'],
      accept: [['6 5 8 5']],
      why: 's 是字符数组，内容 <code>"hello\\0"</code> 共 6 字节，<code>strlen(s) = 5</code>；p 是指针，<code>sizeof(p) = 8</code>（64 位），<code>strlen(p) = 5</code>（从字面量首地址数到 <code>\\0</code>）。'
    },
    {
      n: 7, type: 'single', diff: 5, point: '修改字符串字面量',
      stem: '下面程序的运行结果是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    char *p = "abc";\n    p[0] = \'A\';\n    printf("%s\\n", p);\n    return 0;\n}',
      opts: [
        '输出 `Abc`',
        '输出 `abc`',
        '未定义行为（字符串字面量通常存放在只读区，修改它可能导致崩溃）',
        '编译错误'
      ],
      ans: 'C',
      why: '字符串字面量 <code>"abc"</code> 存放在只读数据段，<code>char *p</code> 指向它；通过 p 修改是未定义行为，常见系统上会段错误。要修改应写成 <code>char p[] = "abc";</code>，数组会拷贝一份可写副本。'
    },
    {
      n: 8, type: 'single', diff: 4, point: '缺少终止符的字符数组',
      stem: '下面程序的运行结果是：',
      code: '#include <stdio.h>\n#include <string.h>\nint main(void)\n{\n    char s[3] = {\'a\', \'b\', \'c\'};\n    printf("%d\\n", (int)strlen(s));\n    return 0;\n}',
      opts: [
        '3',
        '0',
        '未定义行为（没有 `\\0` 终止符，strlen 会越界读取）',
        '编译错误'
      ],
      ans: 'C',
      why: '逐字符初始化的 <code>char s[3]</code> 没有 <code>\\0</code>，<code>strlen</code> 会一直读到内存中某个 0 才停，越界读取属于未定义行为，结果不可预测。应写成 <code>char s[4] = {\'a\',\'b\',\'c\',\'\\0\'};</code> 或直接 <code>char s[] = "abc";</code>。'
    },
    {
      n: 9, type: 'blank', diff: 5, point: '含 \\0 的字符串',
      stem: '写出下面程序的输出（两个整数，空格分隔）。',
      code: '#include <stdio.h>\n#include <string.h>\nint main(void)\n{\n    char s[] = "ab\\0cd\\0ef";\n    printf("%d %d\\n", (int)sizeof(s), (int)strlen(s));\n    return 0;\n}',
      expect: '9 2',
      ans: ['9 2'],
      accept: [['9 2']],
      why: '字面量内容依次是 a、b、\\0、c、d、\\0、e、f，再加结尾的 \\0，共 9 字节 → <code>sizeof(s) = 9</code>；<code>strlen</code> 遇到第一个 \\0 停止，为 2。'
    },
    {
      n: 10, type: 'single', diff: 4, point: 'strcpy 越界',
      stem: '下面代码中，存在数组越界错误的是：',
      code: 'char s[5];\nstrcpy(s, "hello");',
      opts: [
        '`s` 只分配了 5 字节，而 `"hello"` 连同 `\\0` 需要 6 字节，`strcpy` 会越界写入',
        '没有错误，`strcpy` 会自动截断',
        '错误在于 `strcpy` 需要第三个参数',
        '错误在于应该写 `strcpy("hello", s)`'
      ],
      ans: 'A',
      why: '<code>"hello"</code> 需要 6 字节（5 个字符 + <code>\\0</code>），s 只有 5 字节；<code>strcpy</code> 不做边界检查，会越界写入 1 字节，属未定义行为。应写 <code>char s[6];</code>，或用 <code>strncpy</code> 并手动补 <code>\\0</code>。'
    },
    {
      n: 11, type: 'blank', diff: 3, point: '数组逆序',
      stem: '写出下面程序的输出（三个整数，空格分隔）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a[5] = {1, 2, 3, 4, 5}, i, t;\n    for (i = 0; i < 5 / 2; i++) {\n        t = a[i];\n        a[i] = a[4 - i];\n        a[4 - i] = t;\n    }\n    printf("%d %d %d\\n", a[0], a[2], a[4]);\n    return 0;\n}',
      expect: '5 3 1',
      ans: ['5 3 1'],
      accept: [['5 3 1']],
      why: '交换 i 与 4-i（i = 0、1），数组变为 {5, 4, 3, 2, 1}，所以 a[0]=5、a[2]=3、a[4]=1。'
    },
    {
      n: 12, type: 'single', diff: 4, point: '转义字符串长度',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\n#include <string.h>\nint main(void)\n{\n    char s[] = "a\\tb\\\\c\\"d";\n    printf("%d %d\\n", (int)sizeof(s), (int)strlen(s));\n    return 0;\n}',
      expect: '8 7',
      opts: ['8 7', '7 7', '9 8', '6 6'],
      ans: 'A',
      why: '内容依次是 a、\\t（制表符，1 个字符）、b、\\\\（反斜杠，1 个）、c、\\"（双引号，1 个）、d，共 7 个字符，加结尾 \\0 共 8 字节。sizeof = 8，strlen = 7。'
    },
    {
      n: 13, type: 'multi', diff: 4, point: '数组与字符串说法',
      stem: '关于数组与字符串，下列说法正确的有：',
      opts: [
        '数组名在大多数表达式中退化为指向首元素的指针，但 `sizeof(数组名)` 是例外',
        '`char s[] = "abc";` 中的 s 可以被修改',
        '`char *s = "abc";` 中的 s 指向的内容可以被修改',
        '`int a[10] = {0};` 会把 10 个元素全部初始化为 0',
        '`int a[2][3] = {0};` 会把 6 个元素全部初始化为 0'
      ],
      ans: 'ABDE',
      why: 'A 对：<code>sizeof</code> 与 <code>&amp;a</code> 是数组名不退化的两个例外；B 对：字符数组是拷贝，可修改；C 错：指针指向字符串字面量，修改是 UB；D、E 对：<code>{0}</code> 把第一个元素初始化为 0，其余元素自动补 0，多维数组同理。'
    },
    {
      n: 14, type: 'code', diff: 4, point: '字符串函数实现',
      stem: '不调用 `string.h` 中的任何函数，自己实现 `int my_strlen(const char *s)`、`char *my_strcpy(char *dst, const char *src)`、`int my_strcmp(const char *a, const char *b)`。在 `main` 中读入两个单词（长度均不超过 100），输出：`my_strlen(第一个)`、`my_strcmp(第一个, 第二个)` 归一化后的结果（负数输出 -1，相等 0，正数 1）、以及 `my_strcpy` 后的第一个字符串，用空格分隔。',
      hint: '用指针遍历：strlen 一直走直到 `*s == \'\\0\'`，返回 `p - s`；strcpy 逐字符复制并补 `\\0`，返回 dst；strcmp 逐字符比较，不同或结束时返回 `(unsigned char)*a - (unsigned char)*b`。',
      solution: '#include <stdio.h>\n\nint my_strlen(const char *s)\n{\n    const char *p = s;\n    while (*p) p++;\n    return (int)(p - s);\n}\n\nchar *my_strcpy(char *dst, const char *src)\n{\n    char *p = dst;\n    while ((*p++ = *src++) != \'\\0\')\n        ;\n    return dst;\n}\n\nint my_strcmp(const char *a, const char *b)\n{\n    while (*a && *a == *b) { a++; b++; }\n    return (unsigned char)*a - (unsigned char)*b;\n}\n\nint main(void)\n{\n    char a[105], b[105], copy[105];\n    if (scanf("%100s%100s", a, b) != 2) return 0;\n    int c = my_strcmp(a, b);\n    my_strcpy(copy, a);\n    printf("%d %d %s\\n", my_strlen(a), c > 0 ? 1 : c < 0 ? -1 : 0, copy);\n    return 0;\n}',
      keypoints: [
        'strlen 用指针相减 `p - s` 返回长度',
        'strcpy 必须复制结尾的 `\\0`，并返回 `dst`',
        'strcmp 用 `unsigned char` 比较，避免有符号 char 的负数问题',
        '`scanf("%100s")` 限制宽度防止越界'
      ],
      why: '考点：字符数组与指针遍历。注意 strcmp 的标准实现要求返回负数 / 0 / 正数，题目输出归一化为 -1 / 0 / 1；<code>while ((*p++ = *src++) != \'\\0\')</code> 是字符串复制的经典写法。'
    }
  ]
});
