/* 第 6 章 · 排序（大纲六） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 6,
  glyph: '06',
  hue: '#ea580c',
  title: '排序',
  outlineNo: '六',
  subtitle: '插入 · 交换 · 选择 · 归并 · 基数',
  tagline: '稳定性、时间 / 空间复杂度、过程手算、快速排序与堆排序',
  lead: '排序这一章的考点非常固定：各类排序的基本思想、时间 / 空间复杂度、稳定性，以及给定实例写出排序过程（尤其是直接插入、快速排序、建堆、归并、基数排序）。最后要能根据数据规模、初始状态、稳定性要求选出合适的排序方法。',
  exam: { note: '稳定性与复杂度是选择题高频考点；过程题按每趟结果一步步写，不要跳步。快排最坏 O(n²) 出现在基本有序且取端点为基准时；堆排序建堆 O(n)、排序 O(n log n)。' },
  outline: [
    '排序方法的「稳定」性含义。',
    '排序方法的分类及算法好坏的评判标准。',
    '直接插入排序的基本思想和算法实现，以及最好、最坏和平均情况下的时间性能分析；哨兵的作用。',
    '针对给定的输入实例，写出直接插入排序的排序过程。',
    '冒泡排序的基本思想；快速排序的基本思想和算法实现，以及最坏和平均情况下的时间性能分析；算法的稳定性。',
    '基准元素对划分是否平衡的影响；针对给定的输入实例，写出快速排序的排序过程。',
    '堆、小顶堆、大顶堆、堆顶等概念和定义；堆性质及堆与完全二叉树的关系。',
    '直接选择排序和堆排序的基本思想和算法实现，以及时间性能分析；写出堆排序的排序过程。',
    '归并排序的基本思想和算法实现，以及时间性能分析；写出归并排序的排序过程。',
    '基数排序的基本思想和算法实现，以及时间性能分析；写出基数排序的排序过程。',
    '基数排序与其它几类排序的区别。',
    '通过对记录数目、记录信息量、关键字结构及初始状态、稳定性要求、辅助空间、时间性能等方面的比较，掌握各种排序的优缺点；根据实际问题选择合适的排序方法。'
  ],
  sections: [
    {
      id: 'insert', kicker: '插入排序', title: '直接插入排序与希尔排序',
      html: `
<p><strong>直接插入排序</strong>：把待排序的记录按其关键字大小逐个插入到已经排好序的有序序列中，直到全部记录插入完。常把 <code>a[0]</code> 作为<strong>哨兵</strong>，暂存待插入记录并充当循环终止条件，省去下标越界判断。</p>
<div class="note note--key"><strong>性能：</strong>最好情况（初始有序）只需 n−1 次比较、不移动，O(n)；最坏情况（初始逆序）需要 n(n−1)/2 次比较和移动，O(n²)；平均约 n²/4 次，O(n²)。空间 O(1)，<strong>稳定</strong>。对<strong>基本有序</strong>的数据非常高效。</div>
<p><strong>希尔排序（缩小增量排序）</strong>：按增量 d 把记录分成 d 组分别做直接插入排序，再缩小 d 重复，最后 d = 1 做一次整体插入排序。时间复杂度依赖增量序列，平均约 O(n^1.3)～O(n^1.5)，最坏 O(n²)，空间 O(1)，<strong>不稳定</strong>。</p>`
    },
    {
      id: 'swap', kicker: '交换排序', title: '冒泡排序与快速排序',
      html: `
<p><strong>冒泡排序</strong>：相邻元素两两比较，逆序则交换，每趟把最大（或最小）元素「冒」到末尾。带交换标志时，若某趟没有发生交换则说明已有序，可提前结束——最好 O(n)，最坏 O(n²)，平均 O(n²)，空间 O(1)，<strong>稳定</strong>。</p>
<p><strong>快速排序</strong>：在待排序列中选一个基准（pivot），通过一趟划分把序列分成两部分，左边都不大于基准、右边都不小于基准，基准落在最终位置；再对左右两部分递归。划分通常用双指针从两端向中间扫描。</p>
<div class="note note--key"><strong>性能：</strong>平均时间复杂度 O(n log n)，平均空间 O(log n)（递归栈深度）；<strong>最坏 O(n²)</strong>，空间 O(n)，出现在每次划分极不平衡时——例如序列已经有序而基准总取第一个或最后一个元素。基准选择影响划分平衡：取首元素、尾元素、中间元素或随机选取，<strong>三数取中</strong>可显著降低最坏情况概率。快速排序<strong>不稳定</strong>。</div>`
    },
    {
      id: 'select', kicker: '选择排序', title: '直接选择排序与堆排序',
      html: `
<p><strong>直接选择排序</strong>：每趟从无序区选出最小（大）元素，与无序区第一个元素交换。比较次数恒为 n(n−1)/2，<strong>与初始状态无关</strong>；时间 O(n²)，空间 O(1)，<strong>不稳定</strong>。</p>
<p><strong>堆</strong>：满足「任一结点关键字大于等于（或小于等于）其左右孩子」的完全二叉树。大顶堆的堆顶是最大值；用数组按层序存储，下标 i 的左右孩子为 2i 和 2i+1，双亲为 ⌊i/2⌋（从 1 开始编号）。</p>
<div class="note note--key"><strong>堆排序：</strong>① 把数组建成初始大顶堆，时间 <strong>O(n)</strong>；② 每次把堆顶与末尾元素交换，堆大小减 1，对新堆顶向下调整（sift down），O(log n)；③ 重复 n−1 次。总时间 O(n log n)，空间 O(1)，<strong>不稳定</strong>。<br><strong>建堆过程：</strong>从最后一个非叶子结点（下标 ⌊n/2⌋）开始，依次向前对每个结点向下调整。</div>`
    },
    {
      id: 'merge', kicker: '归并与基数', title: '归并排序、基数排序与比较',
      html: `
<p><strong>归并排序</strong>：把两个或两个以上的有序表合并成一个有序表。二路归并排序采用分治：把序列递归分成两半分别排序，再合并两个有序段。每趟归并 O(n)，共 ⌈log₂n⌉ 趟，时间 <strong>O(n log n)</strong>（最好、最坏、平均相同），辅助空间 <strong>O(n)</strong>，<strong>稳定</strong>。</p>
<p><strong>基数排序</strong>：不比较关键字大小，按关键字的各位进行「分配」和「收集」。最低位优先（LSD）：先按个位分配到 r 个桶再收集，再按十位……共 d 趟（d 为关键字位数，r 为基数）。时间 <strong>O(d(n+r))</strong>，空间 O(n+r)，<strong>稳定</strong>，与初始序列无关。</p>
<div class="tbl"><table>
<thead><tr><th>排序方法</th><th>平均时间</th><th>最坏时间</th><th>空间</th><th>稳定性</th></tr></thead>
<tbody>
<tr><td>直接插入</td><td class="mono">O(n²)</td><td class="mono">O(n²)（最好 O(n)）</td><td class="mono">O(1)</td><td>稳定</td></tr>
<tr><td>希尔</td><td class="mono">O(n^1.3)</td><td class="mono">O(n²)</td><td class="mono">O(1)</td><td>不稳定</td></tr>
<tr><td>冒泡</td><td class="mono">O(n²)</td><td class="mono">O(n²)（最好 O(n)）</td><td class="mono">O(1)</td><td>稳定</td></tr>
<tr><td>快速</td><td class="mono">O(n log n)</td><td class="mono">O(n²)</td><td class="mono">O(log n)</td><td>不稳定</td></tr>
<tr><td>直接选择</td><td class="mono">O(n²)</td><td class="mono">O(n²)</td><td class="mono">O(1)</td><td>不稳定</td></tr>
<tr><td>堆</td><td class="mono">O(n log n)</td><td class="mono">O(n log n)</td><td class="mono">O(1)</td><td>不稳定</td></tr>
<tr><td>归并</td><td class="mono">O(n log n)</td><td class="mono">O(n log n)</td><td class="mono">O(n)</td><td>稳定</td></tr>
<tr><td>基数</td><td class="mono">O(d(n+r))</td><td class="mono">O(d(n+r))</td><td class="mono">O(n+r)</td><td>稳定</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>选择原则：</strong>n 较小 → 直接插入；基本有序 → 直接插入 / 冒泡；n 较大且要求最坏 O(n log n) 且空间 O(1) → 堆排序；要求稳定 → 归并排序；关键字是整数且位数少 → 基数排序；基于比较的排序下界是 Ω(n log n)。</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 2, point: '排序的稳定性',
      stem: '排序方法的「稳定性」是指：',
      opts: [
        '排序后所有元素的位置都不变',
        '关键字相等的记录在排序后的相对次序与排序前相同',
        '排序算法在任何输入下都得到相同结果',
        '排序算法的时间复杂度不随输入变化'
      ],
      ans: 'B',
      why: '稳定性的定义：若排序前记录 Rᵢ 与 Rⱼ 的关键字相等且 Rᵢ 在 Rⱼ 之前，排序后 Rᵢ 仍在 Rⱼ 之前，则该排序方法稳定。稳定性与「结果正确」是两回事，例如多关键字排序时需要利用稳定性。'
    },
    {
      n: 2, type: 'multi', diff: 3, point: '稳定排序的判定',
      stem: '下列排序方法中，属于**稳定**排序的有：',
      opts: ['直接插入排序', '冒泡排序', '快速排序', '归并排序', '堆排序', '基数排序'],
      ans: 'ABDF',
      why: '稳定：直接插入、冒泡、归并、基数（以及带相等不交换的直接选择可以做到稳定，但教材通常记直接选择为不稳定）。不稳定：希尔、快速、堆、简单选择。记忆口诀：「快希选堆」不稳定。'
    },
    {
      n: 3, type: 'blank', diff: 4, point: '直接插入排序过程',
      stem: '对序列 `5 2 4 6 1 3` 做直接插入排序（升序），当把前 4 个元素 `5 2 4 6` 处理完后，数组的状态是 ______（用空格分隔）。',
      ans: ['2 4 5 6 1 3'],
      accept: [['2 4 5 6 1 3']],
      why: '插入 5：<code>[5]</code>；插入 2：<code>[2,5]</code>；插入 4：<code>[2,4,5]</code>；插入 6：比 5 大，直接放末尾 <code>[2,4,5,6]</code>。后两个元素 1、3 尚未处理，所以原数组为 <code>2 4 5 6 1 3</code>。'
    },
    {
      n: 4, type: 'single', diff: 4, point: '快速排序的最坏情况',
      stem: '对 n 个元素进行快速排序，若每次都以第一个元素为基准，则最坏情况下的时间复杂度为：',
      opts: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
      ans: 'C',
      why: '当序列已经有序（或逆序）时，取第一个元素为基准，每次划分只能分出一个元素，递归深度 n，每趟划分 O(n)，总时间 O(n²)。此时空间复杂度也退化为 O(n)。平均情况为 O(n log n)。'
    },
    {
      n: 5, type: 'single', diff: 4, point: '建初始堆的时间复杂度',
      stem: '对 n 个元素建立初始大顶堆，使用自底向上的「向下调整」算法，时间复杂度为：',
      opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      ans: 'C',
      why: '从最后一个非叶子结点开始向前依次向下调整。虽然每次调整最坏 O(log n)，但越靠上的结点越少、越靠下的结点越多，求和后总复杂度为 O(n)，不是 O(n log n)。整个堆排序的时间为 O(n) + (n−1)·O(log n) = O(n log n)。'
    },
    {
      n: 6, type: 'blank', diff: 4, point: '建大顶堆的过程',
      stem: '对序列 `3 1 5 2 4` 建大顶堆（数组按层序存储，下标从 1 开始），建堆完成后的序列是 ______（用空格分隔）。',
      ans: ['5 4 3 2 1'],
      accept: [['5 4 3 2 1']],
      why: '初始：a = [3,1,5,2,4]。从 i = ⌊5/2⌋ = 2 开始调整：a[2]=1 的孩子是 2、4，最大孩子 4 > 1，交换得 [3,4,5,2,1]。再调整 i=1：a[1]=3 的孩子是 4、5，最大孩子 5 > 3，交换得 [5,4,3,2,1]。结束。'
    },
    {
      n: 7, type: 'single', diff: 3, point: '比较排序的下界',
      stem: '基于关键字比较的排序算法，在最坏情况下至少需要多少次比较？',
      opts: ['Ω(n)', 'Ω(n log n)', 'Ω(n²)', 'Ω(log n)'],
      ans: 'B',
      why: 'n 个元素共有 n! 种排列，每次比较最多区分两种结果，决策树高度至少为 ⌈log₂(n!)⌉ = Ω(n log n)。因此任何基于比较的排序最坏情况下都做不到低于 O(n log n)。'
    },
    {
      n: 8, type: 'single', diff: 4, point: '比较次数与初始状态无关',
      stem: '下列排序方法中，关键字比较次数与记录的初始排列次序**无关**的是：',
      opts: ['直接插入排序', '冒泡排序', '快速排序', '直接选择排序'],
      ans: 'D',
      why: '直接选择排序每趟都要在剩余元素中找最小值，比较次数恒为 n(n−1)/2，与初始排列无关。直接插入、冒泡在初始有序时比较次数大幅减少；快速排序的比较次数取决于划分是否平衡，与初始排列密切相关。'
    },
    {
      n: 9, type: 'single', diff: 4, point: '基数排序的特点',
      stem: '关于基数排序，下列说法正确的是：',
      opts: [
        '基数排序是基于关键字比较的排序方法',
        '基数排序的时间复杂度为 O(n log n)',
        '基数排序是稳定的，时间复杂度为 O(d(n+r))，其中 d 为关键字位数、r 为基数',
        '基数排序的辅助空间为 O(1)'
      ],
      ans: 'C',
      why: '基数排序按关键字的每一位分配和收集，不做关键字之间的比较，A 错；d 趟、每趟 O(n+r)，总时间 O(d(n+r))，B 错、C 对；需要 r 个桶和 n 个记录的辅助空间 O(n+r)，不是 O(1)，D 错。LSD 基数排序稳定。'
    },
    {
      n: 10, type: 'single', diff: 3, point: '基本有序时的最佳排序',
      stem: '若待排序序列已基本有序（只有少数元素位置不对），则下列算法中效率最高的是：',
      opts: ['直接插入排序', '快速排序', '堆排序', '归并排序'],
      ans: 'A',
      why: '直接插入排序在初始基本有序时，每个元素只需向前移动很少的位置，比较与移动次数接近 O(n)，是「基本有序」场景的最佳选择。快速排序此时反而可能因划分不平衡而退化。'
    },
    {
      n: 11, type: 'single', diff: 4, point: '排序方法的选择',
      stem: '若要求排序算法稳定，且最坏时间复杂度为 O(n log n)，则最适合的是：',
      opts: ['堆排序', '快速排序', '归并排序', '直接选择排序'],
      ans: 'C',
      why: '归并排序稳定，最好 / 最坏 / 平均都是 O(n log n)，代价是 O(n) 辅助空间。堆排序 O(n log n)、O(1) 空间但不稳定；快速排序平均 O(n log n)、最坏 O(n²) 且不稳定；直接选择 O(n²) 且不稳定。'
    },
    {
      n: 12, type: 'single', diff: 3, point: '冒泡排序的最好情况',
      stem: '对 n 个元素做冒泡排序（带「本趟是否发生交换」标志），若初始序列已经有序，则比较次数为：',
      opts: ['0', 'n − 1', 'n(n − 1)/2', 'n log n'],
      ans: 'B',
      why: '第一趟比较 n−1 次，没有发生任何交换，标志位为假，算法提前结束。因此最好情况时间复杂度 O(n)，比较次数 n−1。'
    },
    {
      n: 13, type: 'code', diff: 4, point: '快速排序实现',
      stem: '输入 n（1 ≤ n ≤ 10^5）个整数，将它们按从小到大排序后输出。要求使用**快速排序**实现，输出一行，空格分隔。\n\n输入：第一行 n；第二行 n 个整数。\n输出：排序后的 n 个整数。',
      hint: '取区间第一个元素为基准 `pivot`，用 `i`、`j` 双指针从两端向中间扫描：`j` 向左找小于 pivot 的元素，`i` 向右找大于 pivot 的元素，交换；当 `i == j` 时把 pivot 放到 `i` 位置，再递归左右子区间。',
      solution: '#include <stdio.h>\n\n#define MAXN 100005\nstatic int a[MAXN];\n\nvoid qsort(int l, int r)\n{\n    if (l >= r) return;\n    int pivot = a[l], i = l, j = r;\n    while (i < j) {\n        while (i < j && a[j] >= pivot) j--;\n        while (i < j && a[i] <= pivot) i++;\n        if (i < j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n    }\n    a[l] = a[i];\n    a[i] = pivot;\n    qsort(l, i - 1);\n    qsort(i + 1, r);\n}\n\nint main(void)\n{\n    int n, i;\n    if (scanf("%d", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf("%d", &a[i]);\n    qsort(0, n - 1);\n    for (i = 0; i < n; i++) printf("%d%c", a[i], i == n - 1 ? \'\\n\' : \' \');\n    return 0;\n}',
      keypoints: [
        '基准暂存在 `pivot`，双指针从两端向中间扫描',
        '`j` 先动，保证最终 `a[i] <= pivot` 且左侧不大于 pivot',
        '划分后基准归位到 `i`，递归 `[l, i-1]` 与 `[i+1, r]`',
        '平均 O(n log n)，最坏 O(n²)（可用三数取中或随机基准优化）'
      ],
      why: '考点：快速排序划分。常见失分：① 基准没有暂存，交换时被覆盖；② 内层循环忘记 `i < j` 条件导致越界；③ 递归区间写成 `[l, i]` 造成死循环。对已有序序列，取首元素为基准会退化到 O(n²)。'
    },
    {
      n: 14, type: 'code', diff: 4, point: '归并排序求逆序对',
      stem: '给定 n（1 ≤ n ≤ 10^5）个整数，求其中逆序对的总数。逆序对指满足 i < j 且 a[i] > a[j] 的数对 (i, j)。\n\n输入：第一行 n；第二行 n 个整数。\n输出：一个整数，表示逆序对总数。',
      hint: '在归并排序的合并阶段统计：左右两半各自有序，当右半元素 `a[j]` 小于左半当前元素 `a[i]` 时，左半从 `i` 到 `mid` 的所有元素都与 `a[j]` 构成逆序对，累加 `mid - i + 1`。',
      solution: '#include <stdio.h>\n\n#define MAXN 100005\nstatic int a[MAXN], tmp[MAXN];\nstatic long long ans;\n\nvoid msort(int l, int r)\n{\n    if (l >= r) return;\n    int mid = (l + r) / 2, i = l, j = mid + 1, k = l;\n    msort(l, mid);\n    msort(mid + 1, r);\n    while (i <= mid && j <= r) {\n        if (a[i] <= a[j]) tmp[k++] = a[i++];\n        else { ans += mid - i + 1; tmp[k++] = a[j++]; }\n    }\n    while (i <= mid) tmp[k++] = a[i++];\n    while (j <= r) tmp[k++] = a[j++];\n    for (i = l; i <= r; i++) a[i] = tmp[i];\n}\n\nint main(void)\n{\n    int n, i;\n    if (scanf("%d", &n) != 1) return 0;\n    for (i = 0; i < n; i++) scanf("%d", &a[i]);\n    msort(0, n - 1);\n    printf("%lld\\n", ans);\n    return 0;\n}',
      keypoints: [
        '分治：递归排序左右两半，再合并',
        '合并时若 `a[i] > a[j]`，累加 `mid - i + 1`',
        '相等时先取左半元素，保证稳定性且不重复计数',
        '答案用 `long long`，最多约 n(n−1)/2 ≈ 5×10^9'
      ],
      why: '考点：归并排序的应用。常见失分：① 累加公式写成 `mid - i`（差一）；② 相等时取右边元素导致相等元素被误计为逆序；③ `ans` 用 `int` 溢出。时间复杂度 O(n log n)，空间 O(n)。'
    },
    {
      n: 15, type: 'single', diff: 4, point: '堆排序的特点',
      stem: '下列排序方法中，最坏时间复杂度为 O(n log n) 且辅助空间为 O(1) 的是：',
      opts: ['归并排序', '快速排序', '堆排序', '希尔排序'],
      ans: 'C',
      why: '堆排序最好 / 最坏 / 平均都是 O(n log n)，原地排序只需 O(1) 辅助空间（不稳定）。归并排序空间 O(n)；快速排序最坏 O(n²)、平均空间 O(log n)；希尔排序最坏 O(n²)。'
    },
    {
      n: 16, type: 'blank', diff: 3, point: '快速排序平均复杂度',
      stem: '用大 O 记号写出快速排序的平均时间复杂度：______。',
      ans: ['O(n log n)'],
      accept: [['O(n log n)', 'O(nlogn)', 'O(n*log n)', 'nlogn']],
      why: '平均情况下每次划分较平衡，递归深度 O(log n)，每层划分 O(n)，总时间 O(n log n)。最坏情况（每次划分极不平衡）为 O(n²)。'
    }
  ]
});
