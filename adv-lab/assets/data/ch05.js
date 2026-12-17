/* 第 5 章 · 循环结构程序设计（大纲五） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 5,
  glyph: '05',
  hue: '#16c784',
  title: '循环结构程序设计',
  outlineNo: '五',
  subtitle: 'for · while · do-while · continue / break · 循环嵌套',
  tagline: '空语句循环、逗号步进、continue 的位置、浮点循环的精度——循环题的每一分都藏在边界里',
  lead: '循环是读程序题的主战场。本章集中训练：for 三个表达式的执行顺序、continue 与 break 的区别、嵌套循环的跳出、循环体里再次自增时的序列点问题，以及用浮点数做循环变量的经典坑。',
  exam: { note: '做读程序题时建议画一张「变量表」，逐轮记录 i、j、s 的值。' },
  outline: [
    'for 循环结构。',
    'while 和 do-while 循环结构。',
    'continue 语句和 break 语句。',
    '循环的嵌套。'
  ],
  sections: [
    {
      id: 'three', kicker: '三种循环', title: 'for / while / do-while 的执行顺序',
      html: `
<p class="lead"><code>for (表达式1; 表达式2; 表达式3) 循环体</code> 的执行顺序：表达式 1（只执行一次）→ 判断表达式 2 → 循环体 → 表达式 3 → 再判断表达式 2 …</p>
<div class="tbl"><table>
<thead><tr><th>循环</th><th>先判断还是先执行</th><th>最少执行次数</th><th>适用场景</th></tr></thead>
<tbody>
<tr><td class="mono">for</td><td>先判断</td><td class="num">0</td><td>次数已知或有明确初值/步进</td></tr>
<tr><td class="mono">while</td><td>先判断</td><td class="num">0</td><td>次数未知，由条件控制</td></tr>
<tr><td class="mono">do-while</td><td>先执行一次再判断</td><td class="num">1</td><td>至少执行一次（如菜单、输入校验）</td></tr>
</tbody></table></div>
<script type="text/c" data-title="continue 与 break">
for (i = 0; i < 5; i++) {
    if (i == 2) continue;   /* 跳过本次循环体剩余语句，直接去做 i++ */
    if (i == 4) break;      /* 立即结束整个循环 */
    printf("%d", i);        /* 输出 0 1 3 */
}
</script>
<div class="note note--warn"><strong>while 里的 continue：</strong><code>continue</code> 会直接跳回条件判断，如果 i++ 写在 continue 之后就会被跳过，可能造成死循环。建议把 i++ 写在循环体最前面，或改用 for。<br><strong>浮点循环：</strong><code>for (x = 0; x != 1; x += 0.1)</code> 可能永远结束不了，因为 0.1 不能精确表示。</div>`
    },
    {
      id: 'nested', kicker: '嵌套', title: '嵌套循环与跳出',
      html: `
<p>嵌套循环的执行次数是外层每轮执行一次完整的内层循环，总次数 = 外层次数 × 内层次数（当内层次数与外层无关时）。<code>break</code> 和 <code>continue</code> 只作用于<strong>最近的一层</strong>循环。</p>
<script type="text/c" data-title="break 只跳出一层；goto 可以跳出多层">
for (i = 1; i <= 3; i++) {
    for (j = 1; j <= 3; j++) {
        if (j == 2) break;      /* 只跳出内层 for(j) */
        printf("(%d,%d)", i, j); /* 每轮外层只输出一个 */
    }
}
/* 想一次跳出两层：在循环外设标号 done:，用 goto done; */
</script>
<div class="note note--key"><strong>循环体里的 i++：</strong><code>for (i = 0; i < 3; i++) s += i++;</code> 中循环体的 i++ 与步进的 i++ 之间有序列点，不是 UB，只是每轮 i 实际增加 2；但 <code>a[i] = i++;</code> 在同一个表达式里既读又改 i，没有序列点，是<strong>未定义行为</strong>。</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 3, point: 'for 循环次数',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    int i, c = 0;\n    for (i = 0; i < 5; i += 2)\n        c++;\n    printf("%d\\n", c);\n    return 0;\n}',
      expect: '3',
      opts: ['2', '3', '4', '5'],
      ans: 'B',
      why: 'i 依次取 0、2、4 时执行循环体，共 3 次；i=6 时条件不成立，输出 3。'
    },
    {
      n: 2, type: 'blank', diff: 4, point: 'for 中的逗号表达式',
      stem: '写出下面程序循环结束时 i 与 j 的值（空格分隔）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int i, j;\n    for (i = 0, j = 10; i < j; i++, j--)\n        ;\n    printf("%d %d\\n", i, j);\n    return 0;\n}',
      expect: '5 5',
      ans: ['5 5'],
      accept: [['5 5']],
      why: '每轮 i 加 1、j 减 1，从 (0, 10) 出发，5 轮后变为 (5, 5)，条件 <code>i &lt; j</code> 不再成立，循环结束，输出 <code>5 5</code>。注意循环体是一条空语句。'
    },
    {
      n: 3, type: 'single', diff: 4, point: 'do-while 至少执行一次',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    int i = 0;\n    do {\n        i++;\n    } while (i < 0);\n    printf("%d\\n", i);\n    return 0;\n}',
      expect: '1',
      opts: ['0', '1', '-1', '死循环'],
      ans: 'B',
      why: '<code>do-while</code> 先执行一次循环体再判断条件：i 从 0 变成 1，条件 <code>1 &lt; 0</code> 为假，结束，输出 1。'
    },
    {
      n: 4, type: 'blank', diff: 4, point: 'while 中的 continue',
      stem: '写出下面程序的输出（两个整数，空格分隔）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int i = 0, s = 0;\n    while (i < 5) {\n        i++;\n        if (i % 2 == 0) continue;\n        s += i;\n    }\n    printf("%d %d\\n", i, s);\n    return 0;\n}',
      expect: '5 9',
      ans: ['5 9'],
      accept: [['5 9']],
      why: '每轮先 <code>i++</code> 再判断，<code>continue</code> 跳过 <code>s += i</code>。i 取 1~5，奇数累加：1 + 3 + 5 = 9，结束时 i = 5。注意 i++ 写在 continue 之前，否则会死循环。'
    },
    {
      n: 5, type: 'blank', diff: 5, point: '嵌套循环中的 break',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int i, j, c = 0;\n    for (i = 1; i <= 3; i++)\n        for (j = 1; j <= 3; j++) {\n            if (j == 2) break;\n            c++;\n        }\n    printf("%d\\n", c);\n    return 0;\n}',
      expect: '3',
      ans: ['3'],
      accept: [['3']],
      why: '内层 j 从 1 开始：j=1 时 c++，j=2 时 break 跳出内层循环。外层每轮只贡献 1 次，共 3 轮，c=3。<code>break</code> 只跳出最近的一层循环。'
    },
    {
      n: 6, type: 'single', diff: 4, point: '循环语句辨析',
      stem: '下列关于循环的说法，**错误**的是：',
      opts: [
        '`for (;;)` 与 `while (1)` 都是死循环的写法',
        '`for` 循环的三个表达式都可以省略',
        '`do-while` 的循环体至少执行一次',
        '`while` 循环的循环体至少执行一次'
      ],
      ans: 'D',
      why: 'while 先判断条件，条件一开始就为假时循环体一次也不执行；只有 do-while 保证至少执行一次。A、B、C 都正确。'
    },
    {
      n: 7, type: 'blank', diff: 4, point: '负数除法与循环',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int n = -123, c = 0;\n    while (n) {\n        c++;\n        n /= 10;\n    }\n    printf("%d\\n", c);\n    return 0;\n}',
      expect: '3',
      ans: ['3'],
      accept: [['3']],
      why: '整数除法向零截断：-123 → -12 → -1 → 0，共循环 3 次；n 为 0 时结束，输出 3。'
    },
    {
      n: 8, type: 'single', diff: 4, point: '浮点循环的精度陷阱',
      stem: '下面这段代码的运行结果是：',
      code: 'double x;\nfor (x = 0; x != 1; x += 0.1)\n    printf("%.1f ", x);',
      opts: [
        '输出 0.0 到 0.9 后结束',
        '输出 0.0 到 1.0 后结束',
        '循环无法正常结束（0.1 无法精确表示，x 永远不会恰好等于 1）',
        '编译错误'
      ],
      ans: 'C',
      why: '0.1 在二进制中不能精确表示，累加 10 次后的 x 是 0.9999999999999999 而不是 1，<code>x != 1</code> 始终为真，循环不会因条件结束（最终因浮点精度停滞而无限输出）。浮点循环应使用整数计数或范围比较。'
    },
    {
      n: 9, type: 'blank', diff: 5, point: '循环体与步进的自增',
      stem: '写出下面程序的输出（两个整数，空格分隔）。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int i = 0, s = 0;\n    for (i = 0; i < 3; i++)\n        s += i++;\n    printf("%d %d\\n", i, s);\n    return 0;\n}',
      expect: '4 2',
      ans: ['4 2'],
      accept: [['4 2']],
      why: '循环体 <code>s += i++</code> 与步进 <code>i++</code> 之间有序列点（完整表达式结束），不是 UB。i=0：s+=0（s=0），i 变 1；步进 i→2；条件 2&lt;3 成立：s+=2（s=2），i 变 3；步进 i→4；条件 4&lt;3 不成立。输出 <code>4 2</code>。'
    },
    {
      n: 10, type: 'single', diff: 4, point: 'goto 的作用域',
      stem: '关于 `goto` 语句，下列说法正确的是：',
      opts: [
        '`goto` 只能在同一函数内跳转',
        '`goto` 可以跳转到其他函数',
        '`goto` 不能用于跳出多层循环',
        '`goto` 会终止程序'
      ],
      ans: 'A',
      why: '<code>goto</code> 只能在同一个函数内跳转到标号处，不能跨函数；它常用于一次性跳出多层嵌套循环（跳到循环外的标号）。滥用 goto 会破坏结构化，但它是 C 的合法语句。'
    },
    {
      n: 11, type: 'blank', diff: 4, point: '双重循环累加',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int i, j, s = 0;\n    for (i = 1; i <= 4; i++)\n        for (j = i; j <= 4; j++)\n            s += j;\n    printf("%d\\n", s);\n    return 0;\n}',
      expect: '30',
      ans: ['30'],
      accept: [['30']],
      why: 'i=1：1+2+3+4=10；i=2：2+3+4=9；i=3：3+4=7；i=4：4。合计 10+9+7+4=30。'
    },
    {
      n: 12, type: 'single', diff: 5, point: '循环中的未定义行为',
      stem: '下面哪一段循环存在**未定义行为（UB）**？',
      opts: [
        '`for (i = 0; i < 5; i++) a[i] = i;`',
        '`for (i = 0; i < 5; i++) a[i] = i++;`',
        '`for (i = 0; i < 5; i++) sum += a[i];`',
        '`for (i = 4; i >= 0; i--) sum += a[i];`'
      ],
      ans: 'B',
      why: 'B 中循环体 <code>a[i] = i++</code> 在同一个完整表达式里既读 i 又修改 i，且中间没有序列点，属于未定义行为。其他三项都是正常循环；注意 A 与 B 的区别只在 <code>i++</code> 的位置。'
    },
    {
      n: 13, type: 'blank', diff: 4, point: '输出格式与换行控制',
      stem: '下面程序输出 1~12，每行 5 个数。第一空填一共输出几行（含最后一个不完整行）；第二空填最后一行去掉前导空格后的内容。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int i;\n    for (i = 1; i <= 12; i++) {\n        printf("%3d", i);\n        if (i % 5 == 0) printf("\\n");\n    }\n    return 0;\n}',
      ans: ['3', '11 12'],
      accept: [['3'], ['11 12', '1112']],
      why: '1~5 第一行，6~10 第二行（i%5==0 时换行），11~12 第三行，共 3 行。最后一行按 <code>%3d</code> 输出是 <code>" 11 12"</code>，去掉前导空格为 <code>11 12</code>。'
    },
    {
      n: 14, type: 'code', diff: 4, point: '循环级数求 π',
      stem: '编写程序：用莱布尼茨级数 π/4 = 1 − 1/3 + 1/5 − 1/7 + … 计算 π 的近似值，直到最后一项的绝对值小于 10⁻⁶ 为止（该项仍计入累加），输出 π 的值（保留 6 位小数）。',
      hint: '用 `sign` 控制正负号，分母 i 每次加 2，项为 `1.0 / i`（必须写 1.0，写 1 / i 会整除为 0）。用 `do-while` 保证最后一项先累加再判断是否继续。',
      solution: '#include <stdio.h>\n\nint main(void)\n{\n    double sum = 0.0, term;\n    int i = 1, sign = 1;\n    do {\n        term = 1.0 / i;\n        sum += sign * term;\n        sign = -sign;\n        i += 2;\n    } while (term >= 1e-6);\n    printf("%.6f\\n", sum * 4);\n    return 0;\n}',
      keypoints: [
        '`1.0 / i` 而不是 `1 / i`（整数除法会得 0）',
        '正负号交替：`sign = -sign`',
        '最后一项小于 1e-6 时仍要累加，用 do-while 最自然',
        '输出 `%.6f` 保留 6 位小数'
      ],
      why: '考点：循环与浮点运算。常见错误：<code>1 / i</code> 整除恒为 0；循环条件写成 <code>while (term &gt; 1e-6)</code> 时漏掉最后一项；累加次数不足导致精度不够。参考实现输出 <code>3.141591</code>。'
    }
  ]
});
