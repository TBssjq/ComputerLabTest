/* 第 2 章 · 数据类型及其运算（大纲二） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 2,
  glyph: '02',
  hue: '#3d5afe',
  title: '数据类型及其运算',
  outlineNo: '二',
  subtitle: '整数提升 · 类型转换 · 位运算 · 求值规则',
  tagline: '有符号与无符号的暗战、整数提升、补码回绕、短路求值——这一章是整张卷子的「送命题」集中区',
  lead: '大纲二的四条要求看着基础，但真正拉分的是隐含转换：int 与 unsigned 比较、char 赋超范围值、无符号回绕、负数除法的舍入方向、逗号表达式与短路求值。每道读程序题都建议先在草稿纸上写出每一步的变量值。',
  exam: { note: '本章题目默认环境：int 4 字节、double 8 字节、char 有符号、补码表示、小端序（x86-64）。' },
  outline: [
    'C 的数据类型（基本类型，构造类型，指针类型，无值类型）及其定义方法。',
    'C 运算符的种类、运算优先级和结合性。',
    '不同类型数据间的转换与运算。',
    'C 表达式类型（赋值表达式，算术表达式，关系表达式，逻辑表达式，条件表达式，逗号表达式）和求值规则。'
  ],
  sections: [
    {
      id: 'convert', kicker: '类型转换', title: '隐式转换：整数提升与寻常算术转换',
      html: `
<p class="lead">C 的算术运算要求两边类型一致，不一致就按固定规则转换。这是选择题和读程序题最爱考的地方。</p>
<ol class="steps">
<li><strong>整数提升：</strong>参与运算的 <code>char</code>、<code>short</code>（含位域）先提升为 <code>int</code>；若 <code>int</code> 装不下 <code>unsigned short</code> 的全部值，则提升为 <code>unsigned int</code>。所以 <code>char c = 'A'; c + 1</code> 的类型是 <code>int</code>，<code>sizeof(c + 1) == 4</code>。</li>
<li><strong>寻常算术转换：</strong>两个操作数按 <code>long double → double → float → unsigned long long → long long → unsigned long → long → unsigned int → int</code> 的顺序「就高不就低」转换。<strong>关键</strong>：<code>int</code> 与 <code>unsigned int</code> 混合时，<code>int</code> 转成 <code>unsigned int</code>。</li>
<li><strong>赋值转换：</strong>赋值时右边先转换成左边的类型，可能截断（<code>int a = 3.9;</code> → 3）或回绕（<code>unsigned char c = 256;</code> → 0）。</li>
</ol>
<script type="text/c" data-title="混合比较的陷阱">
#include <stdio.h>

int main(void)
{
    int a = -1;
    unsigned int b = 1;
    printf("%d\\n", a < b);          /* 0：a 被转成 UINT_MAX */
    printf("%d\\n", a < (int)b);     /* 1：两边都是 int */
    return 0;
}
</script>
<div class="note note--warn"><strong>有符号溢出是 UB：</strong><code>INT_MAX + 1</code> 未定义；而无符号溢出有定义：<code>UINT_MAX + 1 == 0</code>（模 2<sup>n</sup> 回绕）。负数右移是实现定义（常见为算术右移，高位补 1）；移位位数大于等于类型宽度或为负是 UB。</div>`
    },
    {
      id: 'expr', kicker: '表达式', title: '求值规则：优先级、结合性与副作用',
      html: `
<p>表达式的值由优先级和结合性决定，但<strong>操作数的求值顺序</strong>标准大多没有规定：<code>f() + g()</code> 谁先调用不确定；函数参数 <code>printf("%d %d", f(), g())</code> 的求值顺序也未指定。更严重的是，同一标量在相邻两次修改之间没有序列点（如 <code>i++ + ++i</code>）是<strong>未定义行为</strong>。</p>
<div class="tbl"><table>
<thead><tr><th>表达式</th><th>求值要点</th><th>典型结果</th></tr></thead>
<tbody>
<tr><td class="mono">a = b = c = 5</td><td>赋值右结合，从右向左</td><td>a、b、c 均为 5</td></tr>
<tr><td class="mono">(a = 3, b = 4, a + b)</td><td>逗号表达式从左到右，值为最后一个</td><td>7</td></tr>
<tr><td class="mono">a &amp;&amp; b || c</td><td>&amp;&amp; 优先于 ||，且都短路</td><td>—</td></tr>
<tr><td class="mono">a &amp; b == c</td><td>== 优先于 &amp;</td><td>a &amp; (b == c)</td></tr>
<tr><td class="mono">a ? b : c ? d : e</td><td>条件运算符右结合</td><td>a ? b : (c ? d : e)</td></tr>
<tr><td class="mono">-7 / 3、-7 % 3</td><td>除法向零截断，余数符号随被除数</td><td>-2、-1</td></tr>
<tr><td class="mono">7 / 2.0</td><td>int 先转 double，结果为 double</td><td>3.5</td></tr>
<tr><td class="mono">(int)3.99</td><td>浮点转 int 向零截断</td><td>3</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>逻辑运算的结果：</strong>关系与逻辑表达式的值是 <code>int</code> 型的 0 或 1。<code>5 &amp;&amp; 3</code> 的值是 1，不是 3；<code>!5</code> 是 0，<code>!0</code> 是 1。</div>`
    },
    {
      id: 'bits', kicker: '位运算', title: '位运算与补码速记',
      html: `
<p>位运算只作用于整数（含 char）。<code>~</code> 按位取反，<code>&amp;</code> 与，<code>|</code> 或，<code>^</code> 异或，<code>&lt;&lt;</code> 左移，<code>&gt;&gt;</code> 右移。对无符号数右移是逻辑右移（高位补 0）；对有符号负数右移是实现定义（常见为算术右移，高位补 1）。</p>
<div class="cards">
<div class="card"><span class="card-k">清除最低位 1</span><h4 class="card-t">x &amp; (x - 1)</h4><p class="card-b">循环执行次数 = 二进制中 1 的个数；对正整数，结果为 0 说明 x 是 2 的幂。</p></div>
<div class="card"><span class="card-k">取最低位 1</span><h4 class="card-t">x &amp; -x</h4><p class="card-b">补码下 <code>-x = ~x + 1</code>，与 x 相与只留下最低位的 1。</p></div>
<div class="card"><span class="card-k">取第 k 位</span><h4 class="card-t">(x &gt;&gt; k) &amp; 1</h4><p class="card-b">把第 k 位置 1：<code>x | (1 &lt;&lt; k)</code>；清 0：<code>x &amp; ~(1 &lt;&lt; k)</code>；取反：<code>x ^ (1 &lt;&lt; k)</code>。</p></div>
<div class="card"><span class="card-k">十六进制 ↔ 二进制</span><h4 class="card-t">0x5A = 0101 1010</h4><p class="card-b">每一位十六进制对应 4 位二进制：<code>5</code>=0101，<code>A</code>=1010。右移 2 位得 0x16，取低 4 位得 0xA。</p></div>
</div>
<div class="note note--warn"><strong>浮点数不能直接用 == 比较：</strong>0.1、0.2、0.3 都无法用二进制精确表示，<code>0.1 + 0.2 == 0.3</code> 为假。判断两个浮点数是否相等应看差值是否小于一个很小的数（如 <code>fabs(a - b) &lt; 1e-9</code>）。</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 2, point: '类型大小（LP64）',
      stem: '在典型的 64 位 Linux 环境（LP64：`int` 4 字节，`long` 8 字节，指针 8 字节）下，`sizeof(long) + sizeof(double) + sizeof(void *)` 的值是：',
      opts: ['16', '20', '24', '12'],
      ans: 'C',
      why: 'LP64 下 <code>long</code> 8 字节、<code>double</code> 8 字节、任意对象指针 8 字节，合计 24。注意 Windows 64 位是 LLP64（<code>long</code> 仍为 4 字节），考试未说明时按常见环境理解，本题已明确给定 LP64。'
    },
    {
      n: 2, type: 'single', diff: 4, point: '有符号与无符号比较',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a = -1;\n    unsigned int b = 1;\n    printf("%d\\n", a < b);\n    return 0;\n}',
      expect: '0',
      opts: ['1', '0', '-1', '编译错误'],
      ans: 'B',
      why: '<code>int</code> 与 <code>unsigned int</code> 比较时，<code>int</code> 先被转换为 <code>unsigned int</code>：-1 变成 <code>UINT_MAX</code>（4294967295），远大于 1，所以 <code>a &lt; b</code> 为假，输出 0。口诀：<span class="hl">有符号遇无符号，负数变大数</span>。'
    },
    {
      n: 3, type: 'blank', diff: 4, point: '无符号回绕',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    unsigned char c = 255;\n    c = c + 1;\n    printf("%d\\n", c);\n    return 0;\n}',
      expect: '0',
      ans: ['0'],
      accept: [['0']],
      why: '<code>c + 1</code> 中 c 先提升为 <code>int</code>，结果 256；赋回 <code>unsigned char</code> 时按模 256 回绕为 0。无符号整数的溢出/转换有明确定义，不是 UB。若把类型换成 <code>signed char</code>，<code>127 + 1</code> 赋回的结果由实现定义（补码环境常见 -128）。'
    },
    {
      n: 4, type: 'single', diff: 4, point: '未定义行为辨识',
      stem: '下列写法中，属于**未定义行为（UB）**的是：',
      opts: [
        '`unsigned int x = UINT_MAX; x = x + 1;`',
        '`int x = INT_MAX; x = x + 1;`',
        '`int x = -1; int y = x >> 1;`',
        '`char c = 200; int y = c;`'
      ],
      ans: 'B',
      why: 'B：有符号整数溢出是<strong>未定义行为</strong>。A：无符号溢出有定义，按模 2<sup>32</sup> 回绕为 0；C：负数右移是实现定义（常见算术右移得 -1），不是 UB；D：char 能否表示 200 由实现定义（有符号 char 时通常得到 -56），也不是 UB。'
    },
    {
      n: 5, type: 'blank', diff: 3, point: '字符常量运算',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    printf("%d %c\\n", \'a\' - \'A\', \'0\' + 9);\n    return 0;\n}',
      expect: '32 9',
      ans: ['32 9'],
      accept: [['32 9', '32 9']],
      why: '<code>\'a\' - \'A\'</code> = 97 - 65 = 32，大小写字母的 ASCII 码差 32；<code>\'0\' + 9</code> = 48 + 9 = 57，对应字符 <code>\'9\'</code>。输出 <code>32 9</code>。'
    },
    {
      n: 6, type: 'blank', diff: 4, point: '转义字符与 sizeof / strlen',
      stem: '写出下面程序的输出（两个整数，空格分隔）。',
      code: '#include <stdio.h>\n#include <string.h>\nint main(void)\n{\n    char s[] = "a\\0b\\101\\\\n";\n    printf("%d %d\\n", (int)sizeof(s), (int)strlen(s));\n    return 0;\n}',
      expect: '7 1',
      ans: ['7 1'],
      accept: [['7 1']],
      why: '字面量依次是：<code>a</code>、<code>\\0</code>、<code>b</code>、<code>\\101</code>（八进制 101 = 65 = <code>A</code>）、<code>\\\\</code>（一个反斜杠）、<code>n</code>，再加结尾的 <code>\\0</code>，共 7 字节，所以 <code>sizeof(s) = 7</code>。八进制转义最多读 3 位数字，<code>\\101</code> 只算一个字符；<code>strlen</code> 遇到第一个 <code>\\0</code> 停止，结果为 1。'
    },
    {
      n: 7, type: 'blank', diff: 4, point: '逗号表达式',
      stem: '写出下面程序的输出（三个整数，空格分隔）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a = 1, b = 2, c;\n    c = (a++, b++, a + b);\n    printf("%d %d %d\\n", a, b, c);\n    return 0;\n}',
      expect: '2 3 5',
      ans: ['2 3 5'],
      accept: [['2 3 5']],
      why: '逗号表达式从左到右依次求值，整个表达式的值是最后一个表达式的值：<code>a++</code> 后 a=2，<code>b++</code> 后 b=3，<code>a + b</code> 为 5，所以 c=5。输出 <code>2 3 5</code>。逗号运算符优先级最低，不加括号会变成 <code>c = a++</code>。'
    },
    {
      n: 8, type: 'blank', diff: 4, point: '复合赋值与类型转换',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a = 7;\n    a /= 2.0;\n    printf("%d\\n", a);\n    return 0;\n}',
      expect: '3',
      ans: ['3'],
      accept: [['3']],
      why: '<code>a /= 2.0</code> 等价于 <code>a = a / 2.0</code>：7 / 2.0 = 3.5（double），赋回 <code>int</code> 时向零截断为 3。复合赋值会把运算结果隐式转换回左操作数的类型。'
    },
    {
      n: 9, type: 'single', diff: 4, point: '整数除法与取模的符号',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    printf("%d %d\\n", -7 / 3, -7 % 3);\n    return 0;\n}',
      expect: '-2 -1',
      opts: ['-2 -1', '-3 -1', '-2 1', '-3 2'],
      ans: 'A',
      why: 'C99 起整数除法向零截断：-7 / 3 = -2（不是 -3）；取模满足 <code>(a/b)*b + a%b == a</code>，所以 -7 % 3 = -1。余数的符号与被除数相同。'
    },
    {
      n: 10, type: 'blank', diff: 4, point: '移位与按位与',
      stem: '写出下面程序的输出（十六进制，小写，不带 0x）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int x = 0x5A;\n    printf("%x %x\\n", x >> 2, x & 0x0F);\n    return 0;\n}',
      expect: '16 a',
      ans: ['16 a'],
      accept: [['16 a']],
      why: '0x5A = 0101 1010₂。右移 2 位：0001 0110₂ = 0x16；与 0x0F 相与取低 4 位：1010₂ = 0xA。<code>%x</code> 输出小写十六进制且不带 <code>0x</code> 前缀。'
    },
    {
      n: 11, type: 'single', diff: 5, point: '位运算技巧',
      stem: '对正整数 n，表达式 `(n & (n - 1)) == 0` 为真，说明：',
      opts: ['n 是偶数', 'n 是 2 的整数次幂', 'n 的二进制位全是 1', 'n 是奇数'],
      ans: 'B',
      why: '<code>n &amp; (n - 1)</code> 的作用是清除 n 的最低位的 1。若 n 是 2 的幂，二进制只有一个 1，清除后为 0；反过来只有 2 的幂满足。所以对正整数，该式成立当且仅当 n 是 2 的幂（1、2、4、8…）。注意 n = 0 也满足等式，所以题目限定正整数。'
    },
    {
      n: 12, type: 'blank', diff: 5, point: '浮点比较',
      stem: '写出下面程序的输出（IEEE 754 双精度，x86-64 环境）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    double a = 0.1 + 0.2;\n    printf("%d %d\\n", a == 0.3, a > 0.3);\n    return 0;\n}',
      expect: '0 1',
      ans: ['0 1'],
      accept: [['0 1']],
      why: '0.1、0.2、0.3 都无法用二进制精确表示。双精度下 <code>0.1 + 0.2</code> 的实际值是 0.3000000000000000444…，比字面量 0.3（0.2999999999999999889…）略大，所以 <code>a == 0.3</code> 为 0，<code>a &gt; 0.3</code> 为 1。浮点比较应使用误差范围：<code>fabs(a - b) &lt; 1e-9</code>。'
    },
    {
      n: 13, type: 'single', diff: 4, point: '有符号 char 转换',
      stem: '在 `char` 为有符号（8 位补码）的环境下，下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    char c = 128;\n    printf("%d\\n", c);\n    return 0;\n}',
      expect: '-128',
      opts: ['128', '-128', '0', '256'],
      ans: 'B',
      why: '有符号 char 的范围是 -128~127，把 128 赋给 char 属于实现定义：补码环境下 0x80 按有符号解释得到 -128。这类题按补码截断理解即可，但要知道标准说它是实现定义而非 UB。'
    },
    {
      n: 14, type: 'blank', diff: 4, point: '短路求值与副作用',
      stem: '写出下面程序的输出（四个整数，空格分隔）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a = 0, b = 1, c = 2;\n    int r = a++ && ++b || ++c;\n    printf("%d %d %d %d\\n", a, b, c, r);\n    return 0;\n}',
      expect: '1 1 3 1',
      ans: ['1 1 3 1'],
      accept: [['1 1 3 1']],
      why: '<code>&amp;&amp;</code> 左边 <code>a++</code> 取旧值 0（假），a 变为 1；左边为假，<code>++b</code> 被短路不执行，b 仍为 1。<code>||</code> 左边为假，执行 <code>++c</code> → c=3（真），r=1。输出 <code>1 1 3 1</code>。'
    },
    {
      n: 15, type: 'single', diff: 4, point: '字符常量的类型',
      stem: '在 `int` 为 4 字节的环境下，`printf("%d", (int)sizeof(\'a\'));` 的输出是：',
      opts: ['1', '2', '4', '8'],
      ans: 'C',
      why: '在 C 语言中字符常量 <code>\'a\'</code> 的类型是 <strong>int</strong>，不是 char，所以 <code>sizeof(\'a\') == sizeof(int) == 4</code>（C++ 中才是 1）。同理 <code>sizeof("a")</code> 是 2（含结尾 <code>\\0</code>）。'
    },
    {
      n: 16, type: 'code', diff: 4, point: '位运算编程',
      stem: '编写函数 `int popcount(unsigned int x)` 返回 x 的二进制表示中 1 的个数（要求用 `x & (x - 1)` 清除最低位 1 的写法），并在 `main` 中读入一个无符号整数 n（0 ≤ n ≤ 2^32−1），输出 `popcount(n)` 与 n 的二进制中最高位 1 所在的位号（位号从 0 开始；n = 0 时输出 −1），用空格分隔。',
      hint: '`x & (x - 1)` 每次清掉最低位的 1，循环次数就是 1 的个数。最高位位号：不断右移直到 x 为 0，移位次数减 1 就是位号。',
      solution: '#include <stdio.h>\n\nint popcount(unsigned int x)\n{\n    int c = 0;\n    while (x) {\n        x &= x - 1;\n        c++;\n    }\n    return c;\n}\n\nint highest_bit(unsigned int x)\n{\n    int pos = -1;\n    while (x) {\n        pos++;\n        x >>= 1;\n    }\n    return pos;\n}\n\nint main(void)\n{\n    unsigned int n;\n    if (scanf("%u", &n) != 1) return 0;\n    printf("%d %d\\n", popcount(n), highest_bit(n));\n    return 0;\n}',
      keypoints: [
        '`x &= x - 1` 每次清除最低位的 1，循环次数即 1 的个数',
        '参数与输入用 `unsigned int`，`scanf` 用 `%u`',
        'n = 0 时最高位位号返回 −1',
        '对无符号数右移是逻辑右移，不涉及负数移位'
      ],
      why: '考点：位运算与无符号类型。<code>x &amp; (x - 1)</code> 是最高频的位技巧；<code>%u</code> 对应 unsigned int；判断最高位用移位计数最稳妥，不要依赖非标准的 <code>__builtin_clz</code>。'
    }
  ]
});
