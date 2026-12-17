/* 第 3 章 · 基本语句（大纲三） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 3,
  glyph: '03',
  hue: '#00a5bb',
  title: '基本语句',
  outlineNo: '三',
  subtitle: 'printf / scanf · 格式控制 · 空语句 · 复合语句',
  tagline: '格式串里每一个字符都是契约：宽度、精度、返回值，以及 scanf 留下的那个换行符',
  lead: '这一章在笔试里常以「写出输出」出现：printf 的返回值、%*d 宽度参数、%-4d 左对齐、%.3s 截断、scanf 的返回值和缓冲区残留。还有最阴险的空语句 `for (...);`。',
  exam: { note: '读程序题建议先标出每个格式说明符的宽度与对齐方向，再逐项写出输出。' },
  outline: [
    '表达式语句，空语句，复合语句。',
    '输入输出函数的调用，正确输入数据并正确设计输出格式。'
  ],
  sections: [
    {
      id: 'fmt', kicker: '格式控制', title: 'printf 格式串逐项拆解',
      html: `
<p class="lead">格式说明符：<code>%[标志][宽度][.精度][长度]类型</code>。宽度是最小宽度，不足补空格（或按标志补 0 / 左对齐）；精度对浮点是小数位数，对字符串是最多输出的字符数。</p>
<div class="tbl"><table>
<thead><tr><th>写法</th><th>参数</th><th>输出</th></tr></thead>
<tbody>
<tr><td class="mono">%5d</td><td class="mono">42</td><td class="mono">"   42"（右对齐，宽 5）</td></tr>
<tr><td class="mono">%-5d</td><td class="mono">42</td><td class="mono">"42   "（左对齐）</td></tr>
<tr><td class="mono">%05d</td><td class="mono">42</td><td class="mono">"00042"（补 0）</td></tr>
<tr><td class="mono">%*d</td><td class="mono">5, 42</td><td class="mono">"   42"（宽度由参数给出）</td></tr>
<tr><td class="mono">%.3f</td><td class="mono">3.14159</td><td class="mono">"3.142"（保留 3 位小数）</td></tr>
<tr><td class="mono">%5.2f</td><td class="mono">3.14159</td><td class="mono">" 3.14"（宽 5，2 位小数）</td></tr>
<tr><td class="mono">%.3s</td><td class="mono">"abcdef"</td><td class="mono">"abc"（最多 3 个字符）</td></tr>
<tr><td class="mono">%5s / %-5s</td><td class="mono">"ab"</td><td class="mono">"   ab" / "ab   "</td></tr>
<tr><td class="mono">%%</td><td class="mono">—</td><td class="mono">"%"</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>返回值：</strong><code>printf</code> 返回实际输出的字符个数（不含 <code>\\0</code>），所以 <code>printf("%d", printf("abc"));</code> 输出 <code>abc3</code>。格式串里的 <code>\\n</code> 也算一个字符。</div>`
    },
    {
      id: 'scanf', kicker: '输入', title: 'scanf 的匹配规则与缓冲区',
      html: `
<p><code>scanf</code> 按格式串从左到右匹配输入，返回<strong>成功匹配并赋值的项数</strong>；一个都没匹配上返回 0；在读到任何数据前遇到输入结束返回 <code>EOF</code>。</p>
<div class="cards">
<div class="card"><span class="card-k">普通字符必须原样匹配</span><h4 class="card-t">"%d,%d"</h4><p class="card-b">输入 <code>3 4</code> 时，读完 3 后期待逗号却遇到空格，匹配失败，只赋值第一项，返回 1。</p></div>
<div class="card"><span class="card-k">%c 不跳过空白</span><h4 class="card-t">" %c"</h4><p class="card-b"><code>%c</code> 会读入残留的换行符；格式串前加一个空格可以跳过所有空白字符再读。</p></div>
<div class="card"><span class="card-k">%s 遇空白停止</span><h4 class="card-t">"hello world"</h4><p class="card-b"><code>scanf("%s", s)</code> 只读到 <code>hello</code>；要读整行用 <code>fgets</code> 或 <code>getchar</code> 循环。</p></div>
<div class="card"><span class="card-k">double 用 %lf</span><h4 class="card-t">scanf("%lf", &amp;d)</h4><p class="card-b">printf 输出 double 用 <code>%f</code>（float 会自动提升为 double），scanf 读 double 必须用 <code>%lf</code>。</p></div>
</div>
<div class="note note--warn"><strong>空语句：</strong><code>for (i = 0; i &lt; 3; i++);</code> 末尾分号是循环体（空语句），循环空转 3 次；<code>if (x); y = 1;</code> 中分号让 if 的语句体变空，<code>y = 1</code> 总会执行。</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'blank', diff: 3, point: 'printf 返回值嵌套',
      stem: '写出下面程序在屏幕上的输出（只写这一行内容）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    printf("%d", printf("%d", 123));\n    return 0;\n}',
      expect: '1233',
      ans: ['1233'],
      accept: [['1233']],
      why: '内层 <code>printf("%d", 123)</code> 先输出 <code>123</code>，并返回输出字符数 3；外层再把 3 输出。屏幕上是 <code>1233</code>。'
    },
    {
      n: 2, type: 'single', diff: 4, point: '%*d 宽度参数',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    printf("[%*d]\\n", 5, 42);\n    return 0;\n}',
      expect: '[   42]',
      opts: ['`[   42]`', '`[42   ]`', '`[00042]`', '`[   42 ]`'],
      ans: 'A',
      why: '<code>%*d</code> 从参数表里先取一个 int 作为最小宽度（5），再取要输出的数（42），右对齐补 3 个空格，得到 <code>[   42]</code>。'
    },
    {
      n: 3, type: 'single', diff: 4, point: '精度与左对齐',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    printf("[%.3s|%5.2f|%-4d]", "abcdef", 3.14159, 7);\n    return 0;\n}',
      expect: '[abc| 3.14|7   ]',
      opts: ['`[abc| 3.14|7   ]`', '`[abc|3.14|   7]`', '`[abc| 3.14|   7]`', '`[abcdef| 3.14|7   ]`'],
      ans: 'A',
      why: '<code>%.3s</code> 最多输出 3 个字符 → <code>abc</code>；<code>%5.2f</code> 宽 5、2 位小数 → <code>" 3.14"</code>（3.14 占 4 位，补 1 个空格）；<code>%-4d</code> 宽 4 左对齐 → <code>"7   "</code>。'
    },
    {
      n: 4, type: 'single', diff: 4, point: 'scanf 返回值',
      stem: '执行下面的代码，输入 `10 abc` 后按回车，变量 `r` 的值是：',
      code: 'int a = 0, b = 0;\nint r = scanf("%d%d", &a, &b);',
      opts: ['2', '1', '0', 'EOF'],
      ans: 'B',
      why: '<code>scanf</code> 返回成功匹配并赋值的项数。第一个 <code>%d</code> 读到 10，a=10；第二个 <code>%d</code> 遇到 <code>abc</code> 无法转换，匹配失败，b 保持原值 0，返回 1。只有在读到任何数据之前就遇到输入结束才返回 EOF。'
    },
    {
      n: 5, type: 'single', diff: 4, point: 'scanf 格式串普通字符',
      stem: '下面代码执行时输入 `3 4` 后回车，则：',
      code: 'int a = 0, b = 0;\nint r = scanf("%d,%d", &a, &b);',
      opts: [
        'a=3，b=4，r=2',
        'a=3，b=0，r=1',
        'a=3，b=4，r=1',
        'a=0，b=0，r=0'
      ],
      ans: 'B',
      why: '格式串 <code>"%d,%d"</code> 里的逗号是普通字符，必须与输入中的逗号原样匹配。输入 <code>3 4</code>：第一个 <code>%d</code> 读走 3，接着期待逗号却遇到空格，匹配失败，b 不变，返回 1。'
    },
    {
      n: 6, type: 'blank', diff: 3, point: '%c 读入换行符',
      stem: '执行下面的代码：输入 `42` 后回车，再输入 `X` 后回车，则最后输出的整数是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    int n; char c;\n    scanf("%d", &n);\n    scanf("%c", &c);\n    printf("%d\\n", (int)c);\n    return 0;\n}',
      ans: ['10'],
      accept: [['10']],
      why: '第一个 <code>scanf("%d")</code> 读走 42，把回车符 <code>\\n</code> 留在输入缓冲区；<code>%c</code> 不跳过空白，第二个 <code>scanf("%c")</code> 读到的是 <code>\\n</code>，ASCII 码 10。要读 X 应写成 <code>scanf(" %c", &amp;c);</code>。'
    },
    {
      n: 7, type: 'single', diff: 3, point: '%c 与 %d',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    printf("%c %d\\n", \'A\' + 2, \'A\');\n    return 0;\n}',
      expect: 'C 65',
      opts: ['C 65', 'C 67', '67 65', 'B 65'],
      ans: 'A',
      why: '<code>\'A\' + 2</code> = 65 + 2 = 67，用 <code>%c</code> 输出字符 <code>C</code>；<code>\'A\'</code> 用 <code>%d</code> 输出 65。'
    },
    {
      n: 8, type: 'blank', diff: 4, point: '空语句',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int i = 0;\n    for (i = 0; i < 3; i++);\n    printf("%d\\n", i);\n    return 0;\n}',
      expect: '3',
      ans: ['3'],
      accept: [['3']],
      why: '<code>for (...);</code> 末尾的分号是一条空语句，它就是循环体。循环空转 3 次后 i 变为 3，输出 3。'
    },
    {
      n: 9, type: 'single', diff: 4, point: '百分号与字符串宽度',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    printf("%%|%5s|%-5s|", "ab", "ab");\n    return 0;\n}',
      expect: '%|   ab|ab   |',
      opts: ['`%|   ab|ab   |`', '`%%|   ab|ab   |`', '`%|ab   |   ab|`', '`%|  ab|ab  |`'],
      ans: 'A',
      why: '<code>%%</code> 输出一个百分号；<code>%5s</code> 右对齐宽 5 → <code>"   ab"</code>；<code>%-5s</code> 左对齐宽 5 → <code>"ab   "</code>。整行是 <code>%|   ab|ab   |</code>。'
    },
    {
      n: 10, type: 'blank', diff: 4, point: '浮点转整数截断',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    printf("%d\\n", (int)3.99 + (int)-3.99);\n    return 0;\n}',
      expect: '0',
      ans: ['0'],
      accept: [['0']],
      why: '浮点数转 int 向零截断：<code>(int)3.99 = 3</code>，<code>(int)-3.99 = -3</code>，相加为 0。不是四舍五入。'
    },
    {
      n: 11, type: 'single', diff: 3, point: 'getchar 与 EOF',
      stem: '下面这段代码把 `getchar()` 的返回值存进 `int c` 而不是 `char c`，主要原因是：',
      code: 'int c;\nwhile ((c = getchar()) != EOF)\n    putchar(c);',
      opts: [
        '`char` 不能保存字符',
        '`EOF` 是负值（通常为 -1），`char` 可能无法区分合法字符（如 0xFF）与 `EOF`',
        '`int` 读取速度更快',
        '`getchar` 只能读数字'
      ],
      ans: 'B',
      why: '<code>getchar</code> 返回 int：正常字符按 unsigned char 解释为 0~255，出错或结束返回 EOF（-1）。用有符号 char 接收时 0xFF 会变成 -1 与 EOF 混淆；用 unsigned char 则 EOF 变成 255，永远等不到。所以必须用 int。'
    },
    {
      n: 12, type: 'code', diff: 4, point: '整行读入与去空白',
      stem: '编写程序：用 `getchar()` 读入一整行（可能含空格，以换行或 EOF 结束，长度不超过 1000），去掉行首和行尾的所有空白字符（空格与 `\\t`）后，输出处理后的字符串及其长度，两者用 `|` 分隔。例如输入 `   hello world  `，输出 `hello world|11`。',
      hint: '先把字符存进数组并记录长度；再用两个下标从两端向中间收缩，跳过空格与制表符；最后输出区间 `[l, r]` 的内容与长度。',
      solution: '#include <stdio.h>\n\nint main(void)\n{\n    char s[1005];\n    int n = 0, c;\n    while ((c = getchar()) != EOF && c != \'\\n\') {\n        if (n < 1000) s[n++] = (char)c;\n    }\n    s[n] = \'\\0\';\n    int l = 0, r = n - 1;\n    while (l <= r && (s[l] == \' \' || s[l] == \'\\t\')) l++;\n    while (r >= l && (s[r] == \' \' || s[r] == \'\\t\')) r--;\n    int len = l <= r ? r - l + 1 : 0;\n    printf("%.*s|%d\\n", len, s + l, len);\n    return 0;\n}',
      keypoints: [
        '用 `int c` 接收 `getchar()`，同时判断 `EOF` 与 `\\n`',
        '双指针收缩首尾空白，注意空串边界',
        '输出区间可用 `%.*s`，或先写 `\\0` 再 `%s`',
        '不能用 `scanf("%s")`，它会在空格处截断'
      ],
      why: '考点：输入输出函数与缓冲区。<code>scanf("%s")</code> 遇空白停止，读整行要用 <code>getchar</code> 或 <code>fgets</code>；<code>getchar</code> 返回 int 才能正确判断 EOF。'
    }
  ]
});
