/* 第 4 章 · 选择结构程序设计（大纲四） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 4,
  glyph: '04',
  hue: '#ff2d78',
  title: '选择结构程序设计',
  outlineNo: '四',
  subtitle: 'if / else 配对 · switch 穿透 · 短路副作用',
  tagline: '悬挂 else 跟谁配对？switch 少了 break 会怎样？条件里的赋值和自增才是真正的考点',
  lead: '选择结构本身不难，难在细节：else 永远与最近的未配对 if 配对；switch 的 case 只是入口标签，没有 break 就一路穿透；条件表达式里的 ++ 与赋值会被短路规则决定是否执行。',
  exam: { note: '本章读程序题多与循环、switch 穿透结合，建议列表跟踪变量。' },
  outline: [
    '用 if 语句实现选择结构。',
    '用 switch 语句实现多分支选择结构。',
    '选择结构的嵌套。'
  ],
  sections: [
    {
      id: 'if', kicker: 'if', title: 'if 与悬挂 else',
      html: `
<p class="lead"><code>if (表达式) 语句1 else 语句2</code>：表达式为非 0 就执行语句 1。C99 没有布尔类型（C99 起有 <code>_Bool</code>），任何标量（整数、浮点、指针）都能作条件，0 为假，非 0 为真。</p>
<script type="text/c" data-title="悬挂 else：else 与最近的 if 配对">
if (a)
    if (b) x = 1;
    else   x = 2;   /* 这个 else 属于内层 if (b) */
/* 等价于：if (a) { if (b) x = 1; else x = 2; } */
</script>
<div class="note note--warn"><strong>两个高频陷阱：</strong>① <code>if (x = 0)</code> 是赋值，表达式的值为 0（假），x 被改成 0；判断相等必须写 <code>==</code>。② <code>if (x);</code> 多出的分号让 if 的语句体变成空语句，后面的语句无条件执行。</div>`
    },
    {
      id: 'switch', kicker: 'switch', title: 'switch 的入口与穿透',
      html: `
<p><code>switch (整型表达式)</code> 后面是一组 <code>case 整型常量:</code> 与可选的 <code>default:</code>。<strong>case 只是入口标签</strong>：匹配到某个 case 后从那里开始顺序往下执行，直到遇到 <code>break</code> 或 switch 结束。</p>
<script type="text/c" data-title="穿透：没有 break 会继续执行下一个 case">
int x = 2;
switch (x) {
case 1: printf("1");
case 2: printf("2");   /* 从这里进入 */
case 3: printf("3"); break;  /* 穿透到这里，遇到 break 才跳出 */
default: printf("d");
}
/* 输出：23 */
</script>
<div class="cards">
<div class="card"><span class="card-k">合法</span><h4 class="card-t">case 标签</h4><p class="card-b">必须是整型常量表达式：<code>case 1:</code>、<code>case 'a':</code>、<code>case 1+2:</code>、枚举常量。各 case 值不能重复。</p></div>
<div class="card"><span class="card-k">非法</span><h4 class="card-t">常见错误</h4><p class="card-b"><code>case 1.5:</code>（浮点）、<code>case x:</code>（变量）、<code>case "a":</code>（字符串）、重复的 case 值。</p></div>
<div class="card"><span class="card-k">default</span><h4 class="card-t">位置任意</h4><p class="card-b">可以写在最前面、中间或最后；只有在没有任何 case 匹配时才进入。放在中间且无 break 时同样会穿透。</p></div>
<div class="card"><span class="card-k">嵌套</span><h4 class="card-t">switch 与 if / 循环</h4><p class="card-b">switch 可以嵌套，也可以放在循环里；break 只跳出最近的 switch 或循环。</p></div>
</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 3, point: '悬挂 else 配对',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a = 0, b = 1, x = 0;\n    if (a)\n        if (b) x = 1;\n        else x = 2;\n    printf("%d\\n", x);\n    return 0;\n}',
      expect: '0',
      opts: ['0', '1', '2', '编译错误'],
      ans: 'A',
      why: '<code>else</code> 与<strong>最近的未配对 if</strong> 配对（内层 <code>if (b)</code>），结构是 <code>if (a) { if (b) x = 1; else x = 2; }</code>。a 为 0，外层不进入，x 保持 0。缩进不改变配对关系。'
    },
    {
      n: 2, type: 'single', diff: 4, point: '赋值表达式作条件',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    int x = 5;\n    if (x = 0)\n        printf("yes");\n    else\n        printf("no %d", x);\n    return 0;\n}',
      expect: 'no 0',
      opts: ['yes', 'no 0', 'no 5', '编译错误'],
      ans: 'B',
      why: '<code>x = 0</code> 是赋值表达式：把 0 赋给 x，整个表达式的值为 0（假），执行 else 分支，输出 <code>no 0</code>。与 <code>x == 0</code> 完全不同。'
    },
    {
      n: 3, type: 'single', diff: 4, point: 'switch 穿透',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    int x = 2;\n    switch (x) {\n    case 1: printf("1");\n    case 2: printf("2");\n    case 3: printf("3"); break;\n    default: printf("d");\n    }\n    return 0;\n}',
      expect: '23',
      opts: ['2', '23', '23d', '123'],
      ans: 'B',
      why: '从匹配的 <code>case 2</code> 进入，执行 <code>printf("2")</code> 后没有 break，继续穿透执行 <code>case 3</code> 的 <code>printf("3")</code>，遇到 break 跳出，输出 <code>23</code>。'
    },
    {
      n: 4, type: 'single', diff: 4, point: 'case 标签的合法性',
      stem: '下列 `case` 标签中，**合法**的是：',
      opts: ["`case 'a':`", '`case 1.5:`', '`case x:`（x 是 int 变量）', '`case "a":`'],
      ans: 'A',
      why: 'case 后面必须是<strong>整型常量表达式</strong>：<code>\'a\'</code> 是字符常量（int 类型），合法；<code>1.5</code> 是浮点常量，不合法；<code>x</code> 是变量；<code>"a"</code> 是字符串字面量，都不是整型常量表达式。'
    },
    {
      n: 5, type: 'blank', diff: 4, point: 'switch 穿透累加',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int i, s = 0;\n    for (i = 0; i < 4; i++) {\n        switch (i) {\n        case 0: s += 1;\n        case 1: s += 2; break;\n        case 2: s += 3;\n        default: s += 4;\n        }\n    }\n    printf("%d\\n", s);\n    return 0;\n}',
      expect: '16',
      ans: ['16'],
      accept: [['16']],
      why: 'i=0：case 0 后 s=1，穿透 case 1，s=3，break；i=1：case 1，s=5，break；i=2：case 2，s=8，穿透 default，s=12；i=3：default，s=16。输出 16。'
    },
    {
      n: 6, type: 'single', diff: 4, point: '条件运算符右结合',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a = 1, b = 2;\n    int m = a > b ? a : b > 0 ? b : 0;\n    printf("%d\\n", m);\n    return 0;\n}',
      expect: '2',
      opts: ['0', '1', '2', '3'],
      ans: 'C',
      why: '条件运算符右结合：<code>a &gt; b ? a : (b &gt; 0 ? b : 0)</code>。a &gt; b 为假，取 <code>b &gt; 0 ? b : 0</code> = 2。'
    },
    {
      n: 7, type: 'single', diff: 4, point: '短路求值与副作用',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a = 1;\n    if (a++ > 1 && a++ > 2)\n        printf("yes");\n    printf("%d\\n", a);\n    return 0;\n}',
      expect: '2',
      opts: ['1', '2', '3', 'yes2'],
      ans: 'B',
      why: '先算 <code>a++ &gt; 1</code>：取旧值 1，1 &gt; 1 为假，a 自增为 2；<code>&amp;&amp;</code> 左边为假，右侧 <code>a++ &gt; 2</code> 被短路不执行。if 不成立，输出 2。'
    },
    {
      n: 8, type: 'multi', diff: 4, point: 'if / switch 规则',
      stem: '关于选择结构，下列说法正确的有：',
      opts: [
        '`if` 的条件可以是任意标量表达式（整型、字符、浮点、指针）',
        '`switch` 的表达式必须是整型（含 char、枚举）',
        '同一个 `switch` 中两个 `case` 的值可以相同',
        '`default` 子句可以出现在 switch 中的任意位置',
        '`switch` 可以嵌套'
      ],
      ans: 'ABDE',
      why: 'A 对：条件只看是否为非 0；B 对：switch 表达式必须是整型；C 错：case 值必须互不相同；D 对：default 位置任意，只在没有 case 匹配时进入；E 对：switch 可以嵌套，也可与循环互相嵌套。'
    },
    {
      n: 9, type: 'blank', diff: 5, point: '逻辑表达式副作用',
      stem: '写出下面程序的输出（四个整数，空格分隔）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int a = 3, b = 4, c = 5;\n    int r = !(a > b) && (c || (a = 0)) || (b = 0);\n    printf("%d %d %d %d\\n", a, b, c, r);\n    return 0;\n}',
      expect: '3 4 5 1',
      ans: ['3 4 5 1'],
      accept: [['3 4 5 1']],
      why: '<code>!(3 &gt; 4)</code> = 1；<code>&amp;&amp;</code> 右边 <code>(c || (a = 0))</code>：c=5 为真，<code>||</code> 短路，<code>a = 0</code> 不执行；<code>1 &amp;&amp; 1</code> = 1；外层 <code>||</code> 左边为真，<code>b = 0</code> 不执行。所以 a、b、c 都没变，r = 1。'
    },
    {
      n: 10, type: 'code', diff: 3, point: 'switch 多分支编程',
      stem: '编写程序：读入年份 `year` 和月份 `month`（1~12），输出该月的天数。要求用 `switch` 实现；闰年判断规则：能被 4 整除且不能被 100 整除，或者能被 400 整除。输入 `2024 2`，输出 `29`。',
      hint: '把 4、6、9、11 月合并为 30 天；2 月单独判断闰年；其余月份合并为 31 天。多个 case 共用同一段代码时利用穿透写法。',
      solution: '#include <stdio.h>\n\nint is_leap(int y)\n{\n    return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;\n}\n\nint main(void)\n{\n    int year, month, days;\n    if (scanf("%d%d", &year, &month) != 2) return 0;\n    switch (month) {\n    case 1: case 3: case 5: case 7: case 8: case 10: case 12:\n        days = 31; break;\n    case 4: case 6: case 9: case 11:\n        days = 30; break;\n    case 2:\n        days = is_leap(year) ? 29 : 28; break;\n    default:\n        days = -1;\n    }\n    printf("%d\\n", days);\n    return 0;\n}',
      keypoints: [
        '多个 case 合并（穿透到同一分支）的写法',
        '闰年条件：`(y % 4 == 0 && y % 100 != 0) || y % 400 == 0`',
        '每个分支以 break 结束',
        '2 月单独处理'
      ],
      why: '考点：switch 多分支与 case 合并。常见错误：闰年条件漏掉 `% 400` 或 `% 100`；case 分支忘记 break；把 2 月混进 31 天的分支。'
    }
  ]
});
