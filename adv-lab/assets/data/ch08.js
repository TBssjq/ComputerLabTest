/* 第 8 章 · 编译预处理（大纲八） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 8,
  glyph: '08',
  hue: '#d97706',
  title: '编译预处理',
  outlineNo: '八',
  subtitle: '宏定义 · 带参宏 · 条件编译 · 文件包含',
  tagline: '宏只是文本替换：不计算、不加括号、不检查类型，参数还会被重复求值',
  lead: '预处理是「展开」不是「调用」。带参宏的优先级陷阱、副作用重复求值、# 与 ## 运算符、条件编译的 #if 与 #ifdef 区别，是这一章的全部重点。',
  exam: { note: '做宏展开题时，把替换结果逐字写出来再计算，不要凭直觉。' },
  outline: [
    '宏定义和调用（不带参数的宏，带参数的宏）。',
    '「文件包含」处理。'
  ],
  sections: [
    {
      id: 'macro', kicker: '宏', title: '宏展开：文本替换的三条铁律',
      html: `
<p class="lead">宏在<strong>预处理阶段</strong>完成纯文本替换：不分配内存、不做类型检查、不先计算参数。所以写带参宏必须遵守三条铁律：<strong>参数加括号、整体加括号、避免重复求值</strong>。</p>
<script type="text/c" data-title="同一个宏的两种写法">
#define SQUARE_BAD(x)  x * x            /* SQUARE_BAD(1+2) → 1+2*1+2 = 5 */
#define SQUARE_OK(x)   ((x) * (x))      /* SQUARE_OK(1+2)  → 9 */

#define MAX(a, b) ((a) > (b) ? (a) : (b))
/* MAX(i++, j++) 会把 i++ 或 j++ 展开两次 —— 实参有副作用时不要用宏 */

#define SWAP(type, a, b) do { type _t = (a); (a) = (b); (b) = _t; } while (0)
/* do { } while (0) 让多条语句在展开后仍是一条语句，可安全放在 if/else 后 */
</script>
<div class="tbl"><table>
<thead><tr><th>写法</th><th>展开 / 结果</th></tr></thead>
<tbody>
<tr><td class="mono">#define A 2 / #define B A * 3 / #define C B + 1</td><td class="mono">C * 2 → 2 * 3 + 1 * 2 = 8</td></tr>
<tr><td class="mono">#define STR(x) #x</td><td class="mono">STR(1 + 2) → "1 + 2"（原样变字符串）</td></tr>
<tr><td class="mono">#define CAT(a, b) a##b</td><td class="mono">CAT(12, 34) → 1234（记号拼接）</td></tr>
<tr><td class="mono">#define N 10;</td><td class="mono">把分号也带进宏体，int a[N]; → int a[10;]; 出错</td></tr>
<tr><td class="mono">#define TWICE(x) ((x) + (x))</td><td class="mono">TWICE(i++) → ((i++) + (i++)) 未定义行为</td></tr>
</tbody></table></div>`
    },
    {
      id: 'cond', kicker: '条件编译', title: '条件编译与文件包含',
      html: `
<div class="tbl"><table>
<thead><tr><th>指令</th><th>作用</th></tr></thead>
<tbody>
<tr><td class="mono">#if 常量表达式 / #elif / #else / #endif</td><td>按常量表达式的值取舍代码（表达式中不能用变量与函数调用）</td></tr>
<tr><td class="mono">#ifdef 名字 / #ifndef 名字</td><td>名字<strong>是否定义</strong>；即使 <code>#define DEBUG 0</code>，<code>#ifdef DEBUG</code> 仍为真，而 <code>#if DEBUG</code> 为假</td></tr>
<tr><td class="mono">#undef 名字</td><td>取消宏定义，之后可以重新定义</td></tr>
<tr><td class="mono">#include &lt;file&gt;</td><td>只在系统头文件目录查找（标准库）</td></tr>
<tr><td class="mono">#include "file"</td><td>先查当前源文件所在目录，找不到再查系统目录</td></tr>
<tr><td class="mono">#ifndef MY_H / #define MY_H / #endif</td><td>头文件保护（include guard），防止同一头文件被重复包含</td></tr>
<tr><td class="mono">#pragma once</td><td>防止头文件重复包含的常用扩展写法</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>预定义宏：</strong><code>__FILE__</code> 当前源文件名，<code>__LINE__</code> 当前行号，<code>__DATE__</code>、<code>__TIME__</code> 编译日期时间，<code>__func__</code> 当前函数名（C99）。预处理指令独占一行，不以分号结尾，可顶格也可缩进。</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 4, point: '宏展开优先级',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\n#define SQUARE(x) x * x\nint main(void)\n{\n    printf("%d\\n", SQUARE(1 + 2));\n    return 0;\n}',
      expect: '5',
      opts: ['5', '9', '6', '编译错误'],
      ans: 'A',
      why: '宏是文本替换：<code>SQUARE(1 + 2)</code> 展开为 <code>1 + 2 * 1 + 2</code> = 1 + 2 + 2 = 5。写成 <code>#define SQUARE(x) ((x) * (x))</code> 才会得 9。'
    },
    {
      n: 2, type: 'single', diff: 4, point: '带参宏的副作用',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\n#define MAX(a, b) ((a) > (b) ? (a) : (b))\nint main(void)\n{\n    int i = 5, j = 3, m;\n    m = MAX(i++, j++);\n    printf("%d %d %d\\n", i, j, m);\n    return 0;\n}',
      expect: '7 4 6',
      opts: ['7 4 6', '6 4 5', '6 3 5', '7 3 6'],
      ans: 'A',
      why: '展开为 <code>((i++) &gt; (j++) ? (i++) : (j++))</code>：条件中 i++、j++ 各执行一次（i=6，j=4），5 &gt; 3 为真后真分支的 <code>i++</code> 再执行一次（取 6，i=7），所以 m=6、i=7、j=4。带参宏的参数被重复求值，实参有副作用时结果出人意料。'
    },
    {
      n: 3, type: 'blank', diff: 4, point: '# 与 ## 运算符',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\n#define STR(x) #x\n#define CAT(a, b) a##b\nint main(void)\n{\n    printf("%s %d\\n", STR(1 + 2), CAT(12, 34));\n    return 0;\n}',
      expect: '1 + 2 1234',
      ans: ['1 + 2 1234'],
      accept: [['1 + 2 1234', '1+2 1234']],
      why: '<code>#x</code> 把参数原样变成字符串字面量：<code>STR(1 + 2)</code> → <code>"1 + 2"</code>；<code>a##b</code> 把两个记号拼接成一个：<code>CAT(12, 34)</code> → <code>1234</code>。'
    },
    {
      n: 4, type: 'single', diff: 4, point: '宏的特点',
      stem: '关于 `#define` 宏，下列说法正确的是：',
      opts: [
        '宏定义会分配内存，并做类型检查',
        '宏在预处理阶段做文本替换，不分配内存、不做类型检查',
        '宏定义末尾必须加分号',
        '宏参数在展开前会先求值一次'
      ],
      ans: 'B',
      why: '宏是预处理阶段的文本替换：不分配内存、不做类型检查、参数不先求值（所以 <code>MAX(i++, j++)</code> 会重复自增）。宏定义末尾不能加分号，分号会被带进替换文本。'
    },
    {
      n: 5, type: 'blank', diff: 5, point: '宏嵌套展开',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\n#define A 2\n#define B A * 3\n#define C B + 1\nint main(void)\n{\n    printf("%d\\n", C * 2);\n    return 0;\n}',
      expect: '8',
      ans: ['8'],
      accept: [['8']],
      why: '<code>C * 2</code> 展开为 <code>B + 1 * 2</code> → <code>A * 3 + 1 * 2</code> → <code>2 * 3 + 1 * 2</code> = 8。宏展开只做文本替换，不会自动加括号。'
    },
    {
      n: 6, type: 'single', diff: 4, point: '条件编译 #if 与 #ifdef',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\n#define DEBUG 0\nint main(void)\n{\n#if DEBUG\n    printf("debug");\n#else\n    printf("release");\n#endif\n    return 0;\n}',
      expect: 'release',
      opts: ['debug', 'release', 'debugrelease', '编译错误'],
      ans: 'B',
      why: '<code>#if DEBUG</code> 判断宏 DEBUG 的值：0 为假，选择 <code>#else</code> 分支，输出 release。注意 <code>#ifdef DEBUG</code> 只判断是否定义，DEBUG 定义为 0 时 <code>#ifdef</code> 仍为真，这是两者的区别。'
    },
    {
      n: 7, type: 'single', diff: 4, point: 'include 与头文件保护',
      stem: '下列关于 `#include` 与头文件保护的说法，**错误**的是：',
      opts: [
        '`#include <stdio.h>` 在系统目录查找，`#include "my.h"` 先在当前源文件目录查找',
        '头文件保护用 `#ifndef MY_H` / `#define MY_H` / `#endif` 防止同一头文件被重复包含',
        '`#pragma once` 是防止头文件重复包含的常见写法',
        '`#include` 是编译阶段的语法分析'
      ],
      ans: 'D',
      why: '<code>#include</code> 是预处理指令，在预处理阶段就把头文件内容原样插入，不经过语法分析；D 错误。A、B、C 都正确。'
    },
    {
      n: 8, type: 'single', diff: 5, point: '宏参数重复求值 UB',
      stem: '下面程序的运行结果是：',
      code: '#include <stdio.h>\n#define TWICE(x) ((x) + (x))\nint main(void)\n{\n    int i = 3;\n    printf("%d\\n", TWICE(i++));\n    return 0;\n}',
      opts: [
        '输出 6',
        '输出 7',
        '未定义行为（展开为 `((i++) + (i++))`，同一表达式内修改 i 两次）',
        '编译错误'
      ],
      ans: 'C',
      why: '<code>TWICE(i++)</code> 展开为 <code>((i++) + (i++))</code>，在同一个表达式中对 i 修改两次且没有序列点，属于未定义行为，输出不可预测。宏参数会被重复求值，带副作用的实参（i++、函数调用）传给宏要格外小心。'
    },
    {
      n: 9, type: 'single', diff: 3, point: '预处理指令书写',
      stem: '下列关于预处理指令的书写，正确的是：',
      opts: [
        '`#define N 10;` 可以正常使用，末尾分号是必须的',
        '`#define N 10` 不以分号结尾，宏体是 `10`',
        '预处理指令必须顶格写，不能有任何缩进',
        '`#define` 写在函数内部时，作用域只在函数内'
      ],
      ans: 'B',
      why: '预处理指令独占一行，不以分号结尾；<code>#define N 10;</code> 会把分号也作为宏体的一部分，导致 <code>int a[N];</code> 变成 <code>int a[10;];</code> 出错。指令可以顶格也可以缩进；<code>#define</code> 的作用域从定义处到文件末尾（或 <code>#undef</code>），与函数无关。'
    },
    {
      n: 10, type: 'code', diff: 4, point: '带参宏编程',
      stem: '编写程序：定义两个带参宏 `MAX3(a, b, c)`（返回三个数中的最大值）与 `SWAP(type, a, b)`（交换两个同类型变量，用 `do { ... } while (0)` 包裹），在 `main` 中读入五个整数 a b c x y，输出 `MAX3(a, b, c)` 与交换后的 x y（空格分隔）。要求宏的参数和整体都加括号。',
      hint: '`MAX3` 可以复用 `MAX2`：`#define MAX3(a,b,c) MAX2(MAX2(a,b),c)`；`SWAP` 用 `do { type _t = (a); (a) = (b); (b) = _t; } while (0)`。',
      solution: '#include <stdio.h>\n\n#define MAX2(x, y) ((x) > (y) ? (x) : (y))\n#define MAX3(a, b, c) MAX2(MAX2(a, b), c)\n#define SWAP(type, a, b) do { type _t = (a); (a) = (b); (b) = _t; } while (0)\n\nint main(void)\n{\n    int a, b, c, x, y;\n    if (scanf("%d%d%d%d%d", &a, &b, &c, &x, &y) != 5) return 0;\n    printf("%d ", MAX3(a, b, c));\n    SWAP(int, x, y);\n    printf("%d %d\\n", x, y);\n    return 0;\n}',
      keypoints: [
        '宏参数与整个宏体都加括号',
        '嵌套宏 `MAX3` 复用 `MAX2`',
        '`SWAP` 用 `do { } while (0)` 包裹，保证在 if/else 中作为单条语句使用',
        '临时变量名用 `_t` 避免与用户变量冲突'
      ],
      why: '考点：带参宏与 do-while(0) 惯用法。<code>do { ... } while (0)</code> 让多条语句在宏展开后仍是一条语句，配合 <code>if (...) SWAP(...); else ...</code> 不会出错。'
    }
  ]
});
