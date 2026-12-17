/* 第 1 章 · 数据结构中常用的各种基本概念和术语（大纲一） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 1,
  glyph: '01',
  hue: '#f5a524',
  title: '基本概念与复杂度',
  outlineNo: '一',
  subtitle: '数据 · 逻辑与存储 · 算法复杂度',
  tagline: '数据结构的三要素、四种存储方法、大 O 记号与最坏 / 平均复杂度',
  lead: '这一章是整门课的语言基础：逻辑结构决定「元素之间是什么关系」，存储结构决定「在内存里怎么放」，运算决定「能对它做什么」。复杂度分析则是后面每一章算法比较的尺子。',
  exam: { note: '概念题最爱在「数据项 vs 数据元素」「逻辑结构 vs 存储结构」上设陷阱；复杂度题注意看循环变量的变化方式，以及输入初始状态对最坏 / 平均情况的影响。' },
  outline: [
    '数据、数据元素、数据项、数据结构等基本概念。',
    '数据结构的逻辑结构、存储结构及数据操作的含义及其相互关系。',
    '数据结构的两大类逻辑结构和四种常用的存储表示方法。',
    '数据结构在各种软件系统中所起的作用。',
    '选择合适的数据结构是解决应用问题的关键步骤。',
    '算法、算法的时间复杂度和空间复杂度、最坏的和平均的时间复杂度等概念。',
    '算法的时间复杂度不仅仅依赖于问题的规模，也取决于输入实例的初始状态。'
  ],
  sections: [
    {
      id: 'concept', kicker: '基本概念', title: '数据、数据元素与数据结构',
      html: `
<p class="lead">数据结构是研究<strong>数据</strong>的组织方式以及在其上施加<strong>操作</strong>的学科。考试中常把「数据项、数据元素、数据对象」拆开考，务必分清层级。</p>
<div class="tbl"><table>
<thead><tr><th>术语</th><th>含义</th><th>例子</th></tr></thead>
<tbody>
<tr><td><strong>数据</strong></td><td>所有能输入计算机并被程序处理的符号总称</td><td>整数、字符串、图像、声音</td></tr>
<tr><td><strong>数据元素</strong></td><td>数据的<strong>基本单位</strong>，在程序中通常作为一个整体处理</td><td>一条学生记录</td></tr>
<tr><td><strong>数据项</strong></td><td>构成数据元素的<strong>不可分割的最小单位</strong></td><td>学号、姓名、成绩</td></tr>
<tr><td><strong>数据对象</strong></td><td>性质相同的<strong>数据元素的集合</strong></td><td>全体学生记录</td></tr>
<tr><td><strong>数据结构</strong></td><td>相互之间存在一种或多种特定关系的<strong>数据元素集合</strong>，包含逻辑结构、存储结构和运算三要素</td><td>线性表、树、图</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>三要素：</strong><br>① <strong>逻辑结构</strong>——数据元素之间的抽象关系，独立于计算机，分为<strong>线性结构</strong>（线性表、栈、队列、串）和<strong>非线性结构</strong>（树、图、集合）。<br>② <strong>存储结构</strong>（物理结构）——逻辑结构在计算机中的实现，是逻辑结构的映像。<br>③ <strong>数据的运算</strong>——施加在数据上的操作，定义在逻辑结构上，实现依赖于存储结构。</div>
<p>四种常用存储方法：</p>
<div class="tbl"><table>
<thead><tr><th>存储方法</th><th>核心思想</th><th>特点</th></tr></thead>
<tbody>
<tr><td><strong>顺序存储</strong></td><td>逻辑相邻的元素放在物理位置相邻的单元</td><td>支持随机存取；插入删除要移动元素；可能产生碎片</td></tr>
<tr><td><strong>链式存储</strong></td><td>每个结点附加指针，用指针表示逻辑关系</td><td>不要求物理相邻；插入删除方便；不能随机存取，指针占额外空间</td></tr>
<tr><td><strong>索引存储</strong></td><td>存储结点信息的同时建立索引表（关键字 → 地址）</td><td>检索快；索引表占额外空间，增删要维护索引</td></tr>
<tr><td><strong>散列存储</strong></td><td>由关键字通过散列函数直接计算存储地址</td><td>查找、插入、删除都快；可能冲突，需处理</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>易错：</strong>「顺序存储」对应线性结构，但链式存储既能表示线性结构（链表），也能表示非线性结构（孩子兄弟表示法的树、十字链表表示法的图）。存储结构不等于逻辑结构。</div>`
    },
    {
      id: 'complexity', kicker: '复杂度', title: '时间复杂度与空间复杂度',
      html: `
<p><strong>时间复杂度</strong>：算法中基本操作重复执行的次数是问题规模 n 的某个函数 f(n)，记 T(n) = O(f(n))，表示存在正常数 c 和 n₀，使 n ≥ n₀ 时 T(n) ≤ c·f(n)。分析时只保留<strong>最高次项</strong>并忽略系数。</p>
<div class="tbl"><table>
<thead><tr><th>量级</th><th>名称</th><th>典型场景</th></tr></thead>
<tbody>
<tr><td class="mono">O(1)</td><td>常数阶</td><td>数组按下标访问、栈顶操作</td></tr>
<tr><td class="mono">O(log n)</td><td>对数阶</td><td>二分查找、堆调整、循环变量每次乘 2 / 除 2</td></tr>
<tr><td class="mono">O(n)</td><td>线性阶</td><td>一次遍历、顺序查找</td></tr>
<tr><td class="mono">O(n log n)</td><td>线性对数阶</td><td>归并排序、堆排序、快速排序平均、分治</td></tr>
<tr><td class="mono">O(n²)</td><td>平方阶</td><td>双层循环、冒泡 / 插入 / 选择排序</td></tr>
<tr><td class="mono">O(n³)</td><td>立方阶</td><td>Floyd、三重循环</td></tr>
<tr><td class="mono">O(2ⁿ)、O(n!)</td><td>指数 / 阶乘阶</td><td>递归求斐波那契（朴素）、全排列</td></tr>
</tbody></table></div>
<script type="text/c" data-title="循环变量成倍变化：O(log n)">
#include <stdio.h>

int main(void)
{
    int n = 1024, i, count = 0;
    for (i = 1; i <= n; i *= 2)   /* 1, 2, 4, ..., 1024：共 11 次 */
        count++;
    printf("%d\\n", count);
    return 0;
}
</script>
<div class="note note--key"><strong>算复杂度的三个动作：</strong>① 找<strong>基本操作</strong>（执行次数最多的那条语句）；② 看循环变量怎么变——<code>i++</code> 是 O(n)，<code>i *= 2</code> 是 O(log n)，<code>i += i</code> 同理；③ 嵌套循环相乘，顺序语句相加后取最大项。</div>
<p><strong>最好、最坏与平均时间复杂度</strong>：三者都是问题规模 n 的函数。<strong>最坏</strong>给出运行时间的上界，最常用；<strong>平均</strong>需要假设输入分布，通常是加权平均。例：直接插入排序在初始<strong>有序</strong>时只需 n−1 次比较（最好 O(n)），<strong>逆序</strong>时需要 n(n−1)/2 次比较与移动（最坏 O(n²)），平均约 O(n²)。</p>
<div class="note note--warn"><strong>空间复杂度：</strong>算法运行过程中<strong>临时</strong>占用的存储空间（不含输入数据本身）。原地工作指辅助空间为 O(1)；递归算法的空间复杂度至少是递归栈深度，如递归求阶乘为 O(n)，递归二分查找为 O(log n)。</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 2, point: '数据项与数据元素',
      stem: '下列关于数据结构的说法中，正确的是：',
      opts: [
        '数据项是数据的基本单位，数据元素是数据的最小单位',
        '数据元素是数据的基本单位，数据项是构成数据元素的不可分割的最小单位',
        '数据结构只研究数据元素之间的逻辑关系，与存储方式无关',
        '数据对象是数据元素的集合，数据元素是数据项的集合'
      ],
      ans: 'B',
      why: '数据元素是数据的<strong>基本单位</strong>（程序中作为一个整体处理，如一条学生记录）；数据项是构成数据元素的<strong>最小单位</strong>（如学号、成绩），所以 B 对、A 反了。数据结构包含逻辑结构、存储结构和运算三要素，C 错。数据元素由数据项组成而不是反过来，D 错。'
    },
    {
      n: 2, type: 'single', diff: 3, point: '逻辑结构与存储结构',
      stem: '关于数据结构的逻辑结构与存储结构，下列说法正确的是：',
      opts: [
        '逻辑结构依赖于计算机的存储方式，存储方式不同逻辑结构也不同',
        '顺序存储结构中，逻辑上相邻的元素在物理位置上也相邻',
        '链式存储结构中，逻辑上相邻的元素在物理位置上也必须相邻',
        '逻辑结构和存储结构都分为顺序、链式、索引、散列四种'
      ],
      ans: 'B',
      why: '逻辑结构是数据元素之间抽象的关系，<strong>独立于计算机</strong>；存储结构才是逻辑结构在内存中的映像，A 错。顺序存储用相邻物理位置表示相邻逻辑关系，B 对；链式存储靠指针建立逻辑关系，物理位置可以任意，C 错。只有<strong>存储结构</strong>分四种基本方法，逻辑结构只分线性与非线性，D 错。'
    },
    {
      n: 3, type: 'multi', diff: 3, point: '四种存储方法',
      stem: '关于四种基本存储方法，下列说法正确的有：',
      opts: [
        '顺序存储把逻辑上相邻的元素存放在物理位置相邻的存储单元中',
        '链式存储用指针表示元素之间的逻辑关系，不要求物理位置相邻',
        '索引存储需要额外建立索引表，检索快但占用额外空间',
        '散列存储通过散列函数由关键字直接计算存储地址',
        '链式存储可以像数组一样按下标随机存取任意元素'
      ],
      ans: 'ABCD',
      why: 'A、B、C、D 分别是顺序、链式、索引、散列存储的定义与特点，均正确。链式存储必须从头指针沿指针逐个访问，<strong>不能随机存取</strong>，E 错。'
    },
    {
      n: 4, type: 'single', diff: 2, point: '算法的五个特性',
      stem: '下列哪一项**不是**算法的基本特性？',
      opts: ['有穷性', '确定性', '可行性', '可移植性'],
      ans: 'D',
      why: '算法有五个基本特性：<strong>有穷性</strong>（有限步后结束）、<strong>确定性</strong>（每条指令含义明确、无二义）、<strong>可行性</strong>（可通过已实现的基本运算执行有限次完成）、<strong>输入</strong>（零个或多个）、<strong>输出</strong>（一个或多个）。可移植性是程序或语言的性质，不是算法的特性。'
    },
    {
      n: 5, type: 'single', diff: 3, point: '嵌套循环复杂度',
      stem: '下列程序段的时间复杂度是：',
      code: 'for (i = 1; i <= n; i *= 2)\n    for (j = 1; j <= n; j++)\n        x++;',
      opts: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
      ans: 'B',
      why: '外层循环中 i 依次取 1, 2, 4, …, 2^k ≤ n，执行次数为 ⌊log₂n⌋+1 = O(log n)；内层循环每次执行 n 次，与 i 无关。内外相乘得 O(n log n)。'
    },
    {
      n: 6, type: 'blank', diff: 3, point: '求和循环的复杂度',
      stem: '用大 O 记号写出下列程序段的时间复杂度（例如 `O(n)`）。',
      code: 'for (i = 1; i <= n; i++)\n    for (j = 1; j <= i; j++)\n        x++;',
      ans: ['O(n^2)'],
      accept: [['O(n^2)', 'O(n²)', 'O(n*n)', 'n^2', 'O(n^2)']],
      why: '基本操作执行次数为 1 + 2 + … + n = n(n+1)/2，取最高次项并忽略系数，得 O(n²)。这类「内层上界依赖外层变量」的循环，用求和公式算出精确次数再化简最稳妥。'
    },
    {
      n: 7, type: 'blank', diff: 4, point: '成倍变化循环的读数',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    int i, s = 0;\n    for (i = 1; i <= 100; i *= 3)\n        s += i;\n    printf("%d\\n", s);\n    return 0;\n}',
      expect: '121',
      ans: ['121'],
      accept: [['121']],
      why: 'i 依次取 1、3、9、27、81，下一次 243 > 100 结束循环，s = 1+3+9+27+81 = 121。循环次数为 ⌊log₃100⌋+1 = 5，正是 O(log n) 的来源。'
    },
    {
      n: 8, type: 'single', diff: 4, point: '初始状态对复杂度的影响',
      stem: '算法的时间复杂度不仅与问题规模有关，还取决于输入实例的初始状态。下列最能说明这一点的是：',
      opts: [
        '在 n 个数中求最大值，无论数据如何排列都要比较 n−1 次',
        '直接插入排序在初始有序时只需 n−1 次比较，初始逆序时需要 n(n−1)/2 次比较',
        '顺序查找的时间复杂度是 O(n)',
        '数组按下标访问元素的时间复杂度是 O(1)'
      ],
      ans: 'B',
      why: 'B 中问题规模同为 n，但最好情况与最坏情况的比较次数相差一个量级（O(n) vs O(n²)），说明复杂度依赖输入实例的初始状态。A 的比较次数与初始排列无关；C、D 只是给出固定量级，没有体现初始状态差异。'
    },
    {
      n: 9, type: 'single', diff: 3, point: '递归空间复杂度',
      stem: '下列递归函数计算 n!（n ≥ 1），其空间复杂度为：',
      code: 'long long fact(int n)\n{\n    if (n <= 1) return 1;\n    return n * fact(n - 1);\n}',
      opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      ans: 'C',
      why: '每次递归调用都要在栈上保存返回地址、参数 n 和临时结果，最大递归深度为 n，因此辅助空间为 O(n)。虽然每层只占常数空间，但层数随 n 线性增长。'
    },
    {
      n: 10, type: 'single', diff: 2, point: 'O(1) 的含义',
      stem: '时间复杂度 O(1) 指的是：',
      opts: [
        '算法只需要执行 1 条语句',
        '算法的执行时间是一个常数，不随问题规模 n 增长',
        '算法只需要 1 次比较',
        '算法的空间复杂度也是 O(1)'
      ],
      ans: 'B',
      why: 'O(1) 表示基本操作的执行次数相对于问题规模 n 是常数（如数组下标访问、栈顶入栈出栈），并不意味着只执行一条语句或只花 1 秒。时间 O(1) 与空间 O(1) 没有必然联系。'
    },
    {
      n: 11, type: 'multi', diff: 4, point: '渐进复杂度性质',
      stem: '下列关于渐进复杂度的说法，正确的有：',
      opts: [
        '2n² + 3n + 1 = O(n²)',
        'O(1) 表示算法执行时间固定为 1 秒',
        'O(log n) 的增长率低于 O(n)',
        'O(2ⁿ) 的增长率高于 O(n²)',
        '若 f(n) = O(g(n))，则一定有 g(n) = O(f(n))'
      ],
      ans: 'ACD',
      why: 'A 对：忽略低阶项和系数；B 错：O(1) 只表示与 n 无关的常数级；C 对：对数增长慢于线性；D 对：指数增长快于任何多项式；E 错：大 O 只给出上界，例如 n = O(n²)，但 n² ≠ O(n)。'
    },
    {
      n: 12, type: 'code', diff: 3, point: '最大连续子段和（Kadane）',
      stem: '给定 n（1 ≤ n ≤ 10^5）个整数 a[i]（|a[i]| ≤ 10^4），求**最大连续子段和**（子段至少包含一个元素）。要求时间复杂度 O(n)、空间复杂度 O(1)。\n\n输入：第一行一个整数 n；第二行 n 个整数。\n输出：一个整数，表示最大连续子段和。',
      hint: '设 `cur` 为「以当前元素结尾的最大子段和」：`cur = max(a[i], cur + a[i])`，也就是 `cur = (cur > 0 ? cur : 0) + a[i]`；每次用 `cur` 更新答案 `best`。',
      solution: '#include <stdio.h>\n\nint main(void)\n{\n    int n, i;\n    long long x, cur, best;\n    if (scanf("%d", &n) != 1 || n <= 0) return 0;\n    scanf("%lld", &x);\n    cur = best = x;\n    for (i = 1; i < n; i++) {\n        scanf("%lld", &x);\n        cur = (cur > 0 ? cur : 0) + x;\n        if (cur > best) best = cur;\n    }\n    printf("%lld\\n", best);\n    return 0;\n}',
      keypoints: [
        '状态定义正确：`cur` 表示以当前元素结尾的最大子段和',
        '`best` 初始化为第一个元素，保证「至少选一个」',
        '使用 `long long` 防止累加溢出',
        '一次遍历完成：时间 O(n)，额外空间 O(1)'
      ],
      why: '考点：在 O(n) 时间内解决最大子段和。常见失分：① 把 `best` 初始化为 0，遇到全负数数组时输出 0（应为最大负数）；② 双重循环枚举 O(n²) 超时；③ 用 `int` 存累加和溢出。变式：输出子段起止下标时，在更新 `best` 时同时记录起点和当前位置。'
    }
  ]
});
