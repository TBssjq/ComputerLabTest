/* 第 1 章 · C 语言程序的结构（大纲一） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 1,
  glyph: '01',
  hue: '#f5a524',
  title: 'C 语言程序的结构',
  outlineNo: '一',
  subtitle: '程序构成 · main · 注释 · 书写格式',
  tagline: '从源文件到可执行文件：预处理、编译、汇编、链接，以及那些「看起来没事」的注释陷阱',
  lead: '这一章在大纲里只有三条，但笔试题最爱在这里埋坑：行末反斜杠让单行注释「吃掉」下一行、块注释不能嵌套、printf 的返回值、预处理指令不加分号。概念不难，细节要抠死。',
  exam: { note: '本章难度以细节陷阱为主。读程序题建议自己先手算，再对照解析。' },
  outline: [
    '程序的构成，main 函数和其他函数。',
    '头文件，数据说明，函数的开始和结束标志以及程序中的注释。',
    '源程序的书写格式。'
  ],
  sections: [
    {
      id: 'flow', kicker: '流程', title: '从源文件到可执行文件',
      html: `
<p class="lead">C 程序从文本变成可执行文件要经过四个阶段：<strong>预处理 → 编译 → 汇编 → 链接</strong>。考题常问「某件事发生在哪个阶段」。</p>
<div class="tbl"><table>
<thead><tr><th>阶段</th><th>做什么</th><th>输入 → 输出</th></tr></thead>
<tbody>
<tr><td><strong>预处理</strong></td><td>处理所有 <code>#</code> 指令：展开 <code>#include</code>、替换 <code>#define</code> 宏、处理条件编译；<strong>删除注释</strong>，拼接续行</td><td class="mono">.c → .i</td></tr>
<tr><td><strong>编译</strong></td><td>词法、语法、语义分析与优化，生成汇编代码；检查语法错误与类型错误</td><td class="mono">.i → .s</td></tr>
<tr><td><strong>汇编</strong></td><td>把汇编指令翻译成机器指令，生成目标文件（含符号表）</td><td class="mono">.s → .o / .obj</td></tr>
<tr><td><strong>链接</strong></td><td>合并多个目标文件与库，解析外部符号（如 <code>printf</code>），生成可执行文件</td><td class="mono">.o + 库 → .exe / a.out</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>程序结构三要素：</strong>一个 C 程序由若干<strong>源文件</strong>组成，每个源文件由若干<strong>函数</strong>和<strong>预处理指令</strong>组成，程序总是从 <code>main</code> 函数开始执行。函数不能嵌套定义，但可以嵌套调用。</div>
<div class="note note--warn"><strong>注释的三个坑：</strong>① 单行注释 <code>//</code> 行末写 <code>\\</code> 会把下一行拼上来，下一行也被注释掉；② 块注释 <code>/* ... */</code> 不能嵌套，第一个 <code>*/</code> 就结束；③ 注释在预处理阶段被替换为一个空格，所以 <code>int/*x*/a;</code> 是合法的 <code>int a;</code>。</div>`
    },
    {
      id: 'io', kicker: '基本语句', title: 'printf 的返回值与格式串',
      html: `
<p><code>printf</code> 不是「无返回值」的函数：它返回<strong>成功输出的字符个数</strong>，出错时返回负数。于是 <code>printf("%d", printf("abc"));</code> 会先输出 <code>abc</code>，再输出 <code>3</code>。</p>
<script type="text/c" data-title="printf 的返回值">
#include <stdio.h>

int main(void)
{
    int n = printf("hello\\n");   /* 先输出 hello 和换行：6 个字符 */
    printf("n = %d\\n", n);       /* 输出 n = 6 */
    return 0;
}
</script>
<p><code>scanf</code> 的返回值则是<strong>成功匹配并赋值的输入项数</strong>；一个都没匹配上返回 <code>0</code>；在读到任何数据之前就遇到输入结束返回 <code>EOF</code>（值为 -1）。</p>
<div class="note note--key"><strong>书写格式：</strong>C 语言源程序是自由格式，换行、缩进不影响语义，语句以分号结束，但预处理指令必须独占一行且<strong>不以分号结尾</strong>。标识符只能由字母、数字、下划线组成，不能以数字开头，不能是关键字，区分大小写。</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 2, point: '编译链接四阶段',
      stem: 'C 程序从源文件变成可执行文件要经过预处理、编译、汇编、链接四个阶段。下列工作由**预处理阶段**完成的是：',
      opts: [
        '把 `printf` 调用解析为库函数调用并生成目标代码',
        '展开 `#include` 头文件与 `#define` 宏，并删除注释',
        '把汇编指令翻译成机器指令',
        '合并多个目标文件并解析外部符号'
      ],
      ans: 'B',
      why: '预处理只做文本级处理：<code>#include</code> 把头文件内容原样包含进来，<code>#define</code> 做文本替换，条件编译按开关取舍代码，注释被替换为空格。编译阶段才做语法/语义分析并生成汇编代码；汇编阶段生成目标文件；链接阶段合并目标文件、解析 <code>printf</code> 这类外部符号。'
    },
    {
      n: 2, type: 'single', diff: 4, point: '单行注释与续行符',
      stem: '下面程序输出什么？（注意第 4 行末尾的反斜杠）',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a = 1; // 注释 \\\n    a = 2;\n    printf("%d\\n", a);\n    return 0;\n}',
      expect: '1',
      opts: ['1', '2', '编译错误', '0'],
      ans: 'A',
      why: '行拼接发生在注释识别<strong>之前</strong>：第 4 行末尾的 <code>\\</code> 把下一行 <code>a = 2;</code> 拼到了本行末尾，于是它整体落进了 <code>//</code> 注释里，根本不会执行，<code>a</code> 仍是 1。记住：<span class="hl">用反斜杠续行的单行注释会「吃掉」下一行</span>。'
    },
    {
      n: 3, type: 'single', diff: 3, point: '块注释不能嵌套',
      stem: '下面这段代码的结果是：',
      code: 'int x = 1; /* 外层 /* 内层 */ int y = 2; */ int z = 3;',
      opts: [
        'x = 1，y = 2，z = 3',
        'x = 1，z = 3，y 未定义',
        '编译错误：`*/` 没有对应的 `/*`',
        '编译错误：注释不能出现在语句中间'
      ],
      ans: 'C',
      why: 'C 的块注释<strong>不能嵌套</strong>。编译器遇到第一个 <code>/*</code> 后，在<strong>第一个</strong> <code>*/</code>（内层那个）处结束注释，于是 <code>int y = 2;</code> 成了正常代码；紧接着的 <code>*/</code> 找不到配对的 <code>/*</code>，直接报语法错误。想注释掉一段含块注释的代码，应使用 <code>#if 0 ... #endif</code>。'
    },
    {
      n: 4, type: 'blank', diff: 3, point: 'printf 的返回值',
      stem: '写出下面程序的输出（只写屏幕上这一行的内容，不要写换行符）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    printf("%d\\n", printf("abc"));\n    return 0;\n}',
      expect: 'abc3',
      ans: ['abc3'],
      accept: [['abc3']],
      why: '内层 <code>printf("abc")</code> 先执行：输出 <code>abc</code>，并返回实际输出的字符数 <strong>3</strong>；外层再输出 <code>3</code> 和换行。屏幕这一行就是 <code>abc3</code>。若写成 <code>printf("%d", printf("%d", 12));</code>，结果是 <code>122</code>。'
    },
    {
      n: 5, type: 'single', diff: 2, point: '标识符合法性',
      stem: '下列各组标识符中，**全部合法**的一组是：',
      opts: [
        '`_tmp`、`Sum_1`、`int`',
        '`_tmp`、`Sum_1`、`max2`',
        '`2nd`、`a-b`、`$price`',
        '`float`、`_`、`x1`'
      ],
      ans: 'B',
      why: '标识符只能由字母、数字、下划线组成，且不能以数字开头，不能是关键字，区分大小写。<code>int</code>、<code>float</code> 是关键字（A、D 错）；<code>2nd</code> 以数字开头、<code>a-b</code> 含减号、<code>$price</code> 含 <code>$</code>（C 错）。B 组三个都合法；<code>_</code> 单独使用虽然合法，但同组有 <code>float</code> 所以不选。'
    },
    {
      n: 6, type: 'multi', diff: 3, point: 'C 程序结构',
      stem: '关于 C 程序的结构与执行，下列说法正确的有：',
      opts: [
        '一个 C 程序可以由多个源文件组成，每个源文件可以包含多个函数',
        'C 程序总是从 `main` 函数开始执行',
        'C99 及以后，`main` 函数末尾不写 `return 0;` 也会隐式返回 0',
        '函数可以定义在其他函数内部，形成嵌套定义',
        '预处理指令（如 `#include`）必须以分号结尾'
      ],
      ans: 'ABC',
      why: 'A 对：多文件、多函数是常态；B 对：入口是 <code>main</code>；C 对：C99 规定到达 <code>main</code> 末尾等价于 <code>return 0;</code>。D 错：C 不允许函数嵌套<strong>定义</strong>，只允许嵌套<strong>调用</strong>；E 错：预处理指令独占一行，<strong>不加分号</strong>，加了分号反而会把分号带进替换结果。'
    },
    {
      n: 7, type: 'single', diff: 2, point: '#include 查找顺序',
      stem: '关于 `#include <stdio.h>` 与 `#include "my.h"` 的查找顺序，正确的是：',
      opts: [
        '双引号形式只查找系统目录',
        '尖括号形式先查找当前源文件所在目录',
        '双引号形式先查找当前源文件所在目录，找不到再查找系统目录',
        '两种形式完全等价，只是书写习惯不同'
      ],
      ans: 'C',
      why: '尖括号 <code>&lt;...&gt;</code> 只在系统头文件目录（编译器配置的标准目录）中查找；双引号 <code>"..."</code> 先在<strong>当前源文件所在目录</strong>查找，找不到再按系统目录查找。自己写的头文件用双引号，标准库用尖括号。'
    },
    {
      n: 8, type: 'blank', diff: 4, point: '续行符与字符串字面量',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    printf("ab\\\ncd\\n");\n    return 0;\n}',
      expect: 'abcd',
      ans: ['abcd'],
      accept: [['abcd']],
      why: '字符串里行末的反斜杠是<strong>续行符</strong>：翻译阶段会把反斜杠和换行一起删掉，把两行拼成一个物理行，所以字面量实际是 <code>"abcd\\n"</code>，输出 <code>abcd</code>。它不是转义字符，只是行拼接；拼接后字符串里没有任何换行。'
    },
    {
      n: 9, type: 'code', diff: 3, point: '完整程序与递归函数',
      stem: '编写一个完整的 C 程序：读入两个正整数 a、b（1 ≤ a, b ≤ 10^9），输出它们的最大公约数与最小公倍数（用一个空格分隔）。要求自定义函数 `long long gcd(long long a, long long b)` 用**递归**实现，并在 `main` 中调用。',
      hint: '辗转相除法：`gcd(a, b) = gcd(b, a % b)`，递归出口是 `b == 0` 时返回 `a`。最小公倍数 = `a / gcd * b`，先除后乘防止溢出。',
      solution: '#include <stdio.h>\n\nlong long gcd(long long a, long long b)\n{\n    return b == 0 ? a : gcd(b, a % b);\n}\n\nint main(void)\n{\n    long long a, b;\n    if (scanf("%lld%lld", &a, &b) != 2) return 0;\n    long long g = gcd(a, b);\n    printf("%lld %lld\\n", g, a / g * b);\n    return 0;\n}',
      keypoints: [
        '递归出口正确：`b == 0` 时返回 `a`',
        '先除后乘 `a / g * b`，避免 `a * b` 溢出',
        '使用 `long long`，`scanf` 用 `%lld`',
        '完整的程序结构：`#include`、函数定义、`main` 返回 `int`'
      ],
      why: '考点：完整程序结构 + 函数定义与调用。常见失分：① 写成 <code>a * b / g</code>，a、b 接近 10<sup>9</sup> 时 <code>a * b</code> 在 32 位 <code>int</code> 中溢出；② <code>scanf("%d")</code> 读 <code>long long</code>；③ 递归没有出口或出口写错。'
    }
  ]
});
