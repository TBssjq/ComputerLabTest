/* 第 2 章 · 线性表（大纲二） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 2,
  glyph: '02',
  hue: '#3d5afe',
  title: '线性表',
  outlineNo: '二',
  subtitle: '顺序表 · 链表 · 栈 · 队列 · 串 · 数组 · 广义表',
  tagline: '顺序与链式、栈与队列、KMP、地址计算与压缩存储——大纲条目最多的一章',
  lead: '线性表是大纲里内容最杂的一章：顺序表与链表是两种基本存储方式，栈和队列是操作受限的线性表，串、数组、特殊矩阵、稀疏矩阵和广义表则是线性表思想的延伸。考点集中在平均移动次数、指针操作、循环队列边界、KMP 的 next 数组和地址公式。',
  exam: { note: '计算题务必先写公式再代数：顺序表插入移动 n/2、删除移动 (n-1)/2；循环队列元素个数 (rear-front+M)%M；矩阵压缩存储先判断是上三角还是下三角、下标从 0 还是从 1 开始。' },
  outline: [
    '线性表的逻辑结构特征。',
    '线性表上定义的基本操作，并能利用基本操作构造较复杂的操作。',
    '顺序表的含义及特点；顺序表上的插入、删除操作及其平均时间性能分析；利用顺序表设计算法解决简单的应用问题。',
    '链表如何表示线性表中元素之间的逻辑关系；头指针和头结点的使用；单链表、双链表、循环链表的区别及基本算法与复杂度。',
    '顺序表和链表的主要优缺点。',
    '顺序栈和链栈上进栈、退栈算法；栈的上溢、下溢概念及判别条件；利用栈设计算法解决简单应用问题。',
    '队列的逻辑结构特点；循环队列和链队列的入队、出队算法；队列的上溢、下溢；循环队列边界条件的处理；利用队列设计算法解决简单应用问题。',
    '串的有关概念及基本操作；串的两种存储表示；模式匹配算法及其时间性能分析。',
    '多维数组的逻辑结构特征与顺序存储地址计算；数组是随机存取结构的原因。',
    '特殊矩阵和稀疏矩阵的概念；压缩存储时的下标变换；稀疏矩阵的三元组表表示及有关算法。',
    '广义表的有关概念及其与线性表的关系；广义表的性质。'
  ],
  sections: [
    {
      id: 'list', kicker: '线性表', title: '顺序表与链表',
      html: `
<p class="lead">线性表是 n 个<strong>类型相同</strong>的数据元素的有限序列，元素之间是一对一的线性关系：除第一个元素外每个元素有且仅有一个直接前驱，除最后一个元素外有且仅有一个直接后继。</p>
<div class="tbl"><table>
<thead><tr><th>操作（长度 n）</th><th>顺序表</th><th>单链表</th></tr></thead>
<tbody>
<tr><td>查找第 i 个元素</td><td class="mono">O(1) 随机存取</td><td class="mono">O(n) 顺链扫描</td></tr>
<tr><td>插入 / 删除（已知位置）</td><td class="mono">O(n)，平均移动 n/2 或 (n−1)/2 个元素</td><td class="mono">O(1) 改指针（查找位置仍要 O(n)）</td></tr>
<tr><td>按值查找</td><td class="mono">O(n)（有序时可二分 O(log n)）</td><td class="mono">O(n)</td></tr>
<tr><td>存储密度</td><td>高（只存数据）</td><td>较低（每个结点额外存指针）</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>头结点的作用：</strong>在单链表第一个结点之前附设一个不存数据的头结点，使<strong>第一个数据结点和其他结点的插入、删除操作一致</strong>，无需特判「是否在表头操作」，空表和非空表的处理也统一了。头指针指向头结点（或首元结点），是链表的标识。</div>
<p><strong>单链表、双链表与循环链表：</strong>单链表每个结点只有一个 <code>next</code> 指针，只能向后遍历；双链表有 <code>prior</code> 和 <code>next</code> 两个指针，可双向遍历，删除结点 <code>p</code> 时：</p>
<div class="code"><pre><code>p-&gt;prior-&gt;next = p-&gt;next;
p-&gt;next-&gt;prior = p-&gt;prior;</code></pre></div>
<p>循环单链表的最后一个结点指向头结点，判空条件为 <code>head-&gt;next == head</code>（带头结点）；循环双链表判空为 <code>head-&gt;next == head</code> 且 <code>head-&gt;prior == head</code>。带尾指针的循环单链表可以 O(1) 在表头、表尾插入。</p>
<script type="text/c" data-title="头插法建表：输入顺序与链表顺序相反">
#include <stdio.h>
#include <stdlib.h>

struct Node { int v; struct Node *next; };

int main(void)
{
    struct Node *head = NULL, *p;
    int i;
    for (i = 1; i <= 5; i++) {          /* 头插法：新结点总在表头 */
        p = (struct Node *)malloc(sizeof(struct Node));
        p->v = i;
        p->next = head;
        head = p;
    }
    for (p = head; p; p = p->next) printf("%d ", p->v);
    return 0;
}
</script>`
    },
    {
      id: 'stack', kicker: '栈与队列', title: '栈、队列与循环队列',
      html: `
<p><strong>栈</strong>是只允许在表的一端（栈顶）进行插入和删除的线性表，后进先出（LIFO）。<strong>队列</strong>是只允许在一端（队尾）插入、另一端（队头）删除的线性表，先进先出（FIFO）。两者都是<strong>操作受限的线性表</strong>，既可顺序存储也可链式存储。</p>
<div class="note note--key"><strong>栈的边界：</strong>顺序栈用 <code>top</code> 指向栈顶，空栈 <code>top == -1</code>；进栈前判断 <code>top == MAX-1</code> 为<strong>上溢</strong>，退栈前判断 <code>top == -1</code> 为<strong>下溢</strong>。链栈一般不会上溢（除非内存耗尽），空栈条件为 <code>top == NULL</code>。</div>
<p><strong>循环队列</strong>（数组大小 M，front 指向队头元素，rear 指向队尾元素的下一个位置）：</p>
<div class="tbl"><table>
<thead><tr><th>状态</th><th>条件</th><th>说明</th></tr></thead>
<tbody>
<tr><td>队空</td><td class="mono">front == rear</td><td>初始 front = rear = 0</td></tr>
<tr><td>队满</td><td class="mono">(rear + 1) % M == front</td><td>牺牲一个单元区分队空与队满</td></tr>
<tr><td>元素个数</td><td class="mono">(rear - front + M) % M</td><td>通式，队空得 0、队满得 M−1</td></tr>
<tr><td>入队</td><td class="mono">rear = (rear + 1) % M</td><td>先放元素再移指针（或反之，需统一约定）</td></tr>
<tr><td>出队</td><td class="mono">front = (front + 1) % M</td><td>—</td></tr>
</tbody></table></div>
<p>普通顺序队列会出现「假溢出」：队尾指针到达数组末端而队头前仍有空位却无法入队。循环队列用取模把数组首尾相接，解决了假溢出。若另设计数器 <code>count</code> 或设置标志位，也可不牺牲单元，此时队满条件为 <code>count == M</code>。</p>
<div class="note note--warn"><strong>出栈序列判断题：</strong>若出栈序列第一个是 k，说明 1…k 已依次入栈、k 先弹出，此时栈内从顶到底为 k−1, …, 1，因此 k 之后比 k 小的元素<strong>必须按递减顺序</strong>出现。例如入栈 1,2,3,4，序列 4,1,3,2 不可能：4 先出后栈内为 3,2,1，下一个只能是 3。</div>`
    },
    {
      id: 'string', kicker: '串', title: '串、存储表示与模式匹配',
      html: `
<p><strong>串</strong>是由零个或多个字符组成的有限序列，是元素为字符的线性表。空串长度为 0（记作 <code>""</code>），空格串是由一个或多个空格组成的非空串；<strong>子串</strong>要求字符连续出现，主串中任意连续字符组成的子序列叫子串。</p>
<div class="tbl"><table>
<thead><tr><th>存储表示</th><th>做法</th><th>特点</th></tr></thead>
<tbody>
<tr><td>定长顺序存储</td><td>固定长度字符数组，可用 <code>\0</code> 或长度字段结尾</td><td>实现简单；超长会被截断</td></tr>
<tr><td>堆分配存储</td><td>动态分配一片连续空间，用长度字段记录</td><td>长度可变；仍是顺序存储</td></tr>
<tr><td>块链存储</td><td>链表每个结点存若干字符（块）</td><td>插入删除方便；存储密度取决于块大小</td></tr>
</tbody></table></div>
<p><strong>朴素模式匹配（BF）</strong>：主串长 n、模式串长 m，最坏情况下每趟比较到最后一个字符才失配，共比较 (n−m+1)·m 次，时间复杂度 <strong>O(n·m)</strong>；平均情况接近 O(n+m)。</p>
<p><strong>KMP 算法</strong>：利用模式串自身的<strong>前缀函数 next</strong>，失配时主串指针不回退，只把模式串指针 j 回退到 next[j]，总时间复杂度 <strong>O(n+m)</strong>，额外空间 O(m)。</p>
<script type="text/c" data-title="next 数组（前缀函数）递推：模式串 ababa">
#include <stdio.h>
#include <string.h>

int main(void)
{
    const char *p = "ababa";
    int m = (int)strlen(p), next[16], i, j;
    next[0] = 0;
    for (i = 1, j = 0; i < m; i++) {
        while (j > 0 && p[i] != p[j]) j = next[j - 1];
        if (p[i] == p[j]) j++;
        next[i] = j;
    }
    for (i = 0; i < m; i++) printf("%d ", next[i]);
    return 0;
}
</script>
<div class="note note--key"><strong>next 数组读法（下标从 0 开始）：</strong><code>next[i]</code> 表示子串 <code>p[0..i]</code> 的最长相等真前缀与真后缀的长度。模式串 <code>ababa</code> 的 next 为 <code>0 0 1 2 3</code>；下标从 1 开始的教材写法会整体右移一位、首项记 0，得到 <code>0 1 1 2 3 4</code>，做题时先看清约定。</div>`
    },
    {
      id: 'array', kicker: '数组与广义表', title: '多维数组、压缩存储与广义表',
      html: `
<p><strong>数组</strong>是定长线性表的推广：一维数组是线性表，二维数组可看作每个元素又是一个线性表的线性表。数组一旦建立，元素个数和元素间关系不再改变，因此一般只做存取，不做插入删除——这正是数组能采用顺序存储并<strong>随机存取</strong>的原因。</p>
<div class="note note--key"><strong>二维数组地址公式</strong>（行优先，行下标 0..m−1，列下标 0..n−1，每元素占 k 字节，首地址 base）：<br><code>LOC(i, j) = base + (i * n + j) * k</code><br>列优先则为 <code>base + (j * m + i) * k</code>。做题时先把 i、j 的起始下标确认清楚。</div>
<p><strong>对称矩阵压缩存储</strong>：n 阶对称矩阵满足 <code>a[i][j] = a[j][i]</code>，只需存下三角（含对角线）共 n(n+1)/2 个元素。按行优先存入一维数组（下标从 0 开始），当 i ≥ j 时：</p>
<div class="code"><pre><code>index(i, j) = i * (i + 1) / 2 + j        /* i &gt;= j */
index(i, j) = j * (j + 1) / 2 + i        /* i &lt; j，交换行列 */</code></pre></div>
<p><strong>稀疏矩阵</strong>：非零元素远少于零元素且分布无规律。三元组表 <code>(row, col, value)</code> 按行优先顺序存储非零元素；普通转置需按列扫描，时间复杂度 O(nnz × cols)，快速转置先统计每列非零元素个数并求出列起始位置，时间复杂度 O(nnz + cols)。</p>
<p><strong>广义表</strong>是线性表的推广，元素可以是原子也可以是子表，记作 <code>LS = (a1, a2, …, an)</code>。表头 <code>head(LS) = a1</code>，表尾 <code>tail(LS) = (a2, …, an)</code>（<strong>表尾一定是表</strong>）。广义表的长度是<strong>最外层</strong>元素个数，深度是括号嵌套的最大层数。</p>
<div class="note note--warn"><strong>例子：</strong><code>L = (a, (b, c), d)</code>：长度 3，深度 2，<code>head(L) = a</code>，<code>tail(L) = ((b, c), d)</code>。空表 <code>()</code> 长度为 0、深度为 1；原子 <code>a</code> 长度为 0（不是表）、深度为 0（按教材约定）。</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 2, point: '顺序表插入平均移动次数',
      stem: '在长度为 n 的顺序表中，等概率地在第 i 个位置（1 ≤ i ≤ n+1）插入一个元素，平均需要移动的元素个数是：',
      opts: ['n/2', '(n−1)/2', '(n+1)/2', 'n'],
      ans: 'A',
      why: '在第 i 个位置插入需把第 i 到第 n 个元素后移，共移动 n−i+1 个。等概率取 i=1…n+1，总移动次数 Σ(n−i+1) = n(n+1)/2，平均为 [n(n+1)/2]/(n+1) = <strong>n/2</strong>。删除操作平均移动 (n−1)/2 个元素，注意区分。'
    },
    {
      n: 2, type: 'single', diff: 3, point: '顺序表地址计算',
      stem: '顺序表的第一个元素存放在地址 1000 处，每个元素占 4 个字节，则第 5 个元素的存储地址是：',
      opts: ['1016', '1019', '1020', '1004'],
      ans: 'A',
      why: '若下标从 1 开始，第 i 个元素地址为 base + (i−1)×k = 1000 + (5−1)×4 = 1016。顺序表支持随机存取，计算地址是 O(1) 的。'
    },
    {
      n: 3, type: 'single', diff: 3, point: '单链表头结点的作用',
      stem: '在单链表中设置头结点的主要作用是：',
      opts: [
        '加快查找结点的速度',
        '使第一个数据结点和其他结点的插入、删除操作统一，简化边界处理',
        '标识链表的最后一个结点',
        '减少指针域占用的存储空间'
      ],
      ans: 'B',
      why: '不带头结点时，在表头插入或删除第一个结点需要修改头指针，要单独处理；带头结点后，表头操作与表中其他位置的操作完全一致，空表与非空表也统一了。头结点不存有效数据，不会加快查找，也不会减少空间。'
    },
    {
      n: 4, type: 'single', diff: 4, point: '双向链表删除结点',
      stem: '在双向链表中删除指针 p 所指结点（p 不是首尾结点），正确的指针操作是：',
      opts: [
        '`p->prior->next = p->next; p->next->prior = p->prior;`',
        '`p->prior = p->next; p->next->prior = p->prior;`',
        '`p->next->prior = p->prior; p->prior->next = p->next;` 但必须先释放 p',
        '`p->prior->prior = p->next; p->next->next = p->prior;`'
      ],
      ans: 'A',
      why: '删除 p 要让 p 的前驱和后继互相指向：<code>p-&gt;prior-&gt;next = p-&gt;next;</code> 与 <code>p-&gt;next-&gt;prior = p-&gt;prior;</code>，两句的顺序可以交换（先保存 p 的前驱后继更稳妥），最后再 <code>free(p)</code>。B 改错了指针方向，C 先释放 p 后无法再访问 p 的指针域，D 指向了错误结点。'
    },
    {
      n: 5, type: 'single', diff: 4, point: '循环单链表判空',
      stem: '带头结点的循环单链表 L 为空表的判定条件是：',
      opts: ['`L == NULL`', '`L->next == NULL`', '`L->next == L`', '`L->next->next == L`'],
      ans: 'C',
      why: '循环单链表中最后一个结点的 next 指回头结点，空表时头结点的 next 指向自己，即 <code>L-&gt;next == L</code>。若是不带头结点的循环单链表，空表条件为 <code>L == NULL</code>。'
    },
    {
      n: 6, type: 'single', diff: 2, point: '单链表按序号查找',
      stem: '在长度为 n 的单链表中查找第 i 个元素（1 ≤ i ≤ n），时间复杂度和顺序表相比：',
      opts: [
        '单链表 O(1)，顺序表 O(n)',
        '单链表 O(n)，顺序表 O(1)',
        '两者都是 O(1)',
        '两者都是 O(n)'
      ],
      ans: 'B',
      why: '顺序表按 <code>base + (i−1)×k</code> 直接计算地址，随机存取 O(1)；单链表必须从头指针沿 next 逐个走到第 i 个结点，O(n)。链表的优势在已知位置时的插入删除，而不是按序号查找。'
    },
    {
      n: 7, type: 'multi', diff: 3, point: '顺序表与链表的比较',
      stem: '关于顺序表和链表，下列说法正确的有：',
      opts: [
        '顺序表可以随机存取，单链表不能随机存取',
        '在已知插入位置指针的前提下，链表插入元素不需要移动其他元素',
        '顺序表的存储密度比链表高',
        '链表占用的存储空间一定比顺序表少',
        '顺序表插入和删除的平均移动次数约为表长的一半'
      ],
      ans: 'ABCE',
      why: 'A 对：顺序表按下标 O(1) 存取；B 对：链表只改指针；C 对：链表每个结点要额外存指针域，存储密度低于顺序表；D 错：链表还要为指针付出额外空间，并不一定更省；E 对：插入平均移动 n/2、删除平均移动 (n−1)/2。'
    },
    {
      n: 8, type: 'single', diff: 4, point: '头插法建表',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node { int v; struct Node *next; };\n\nint main(void)\n{\n    struct Node *head = NULL, *p;\n    int i;\n    for (i = 1; i <= 5; i++) {\n        p = (struct Node *)malloc(sizeof(struct Node));\n        p->v = i;\n        p->next = head;\n        head = p;\n    }\n    for (p = head; p; p = p->next) printf("%d ", p->v);\n    return 0;\n}',
      expect: '5 4 3 2 1',
      opts: ['1 2 3 4 5', '5 4 3 2 1', '1 2 3 4 5 的逆序但少一个', '程序运行错误'],
      ans: 'B',
      why: '头插法每次都把新结点插在表头：插入 1 后为 1，插入 2 后为 2→1，……插入 5 后为 5→4→3→2→1，所以输出 <code>5 4 3 2 1</code>。若要保持输入顺序，应使用尾插法（维护尾指针）。'
    },
    {
      n: 9, type: 'single', diff: 4, point: '循环队列元素个数',
      stem: '循环队列存储在数组 `Q[0..M-1]` 中，front 指向队头元素，rear 指向队尾元素的下一个位置，则队列中元素个数为：',
      opts: [
        '`rear - front`',
        '`(rear - front + M) % M`',
        '`(front - rear + M) % M`',
        '`rear + M - front + 1`'
      ],
      ans: 'B',
      why: 'rear 与 front 都在 0..M−1 内循环移动，直接相减可能为负，加上 M 再对 M 取模得到非负的元素个数：<code>(rear - front + M) % M</code>。队空时 rear == front 得 0；队满（牺牲一个单元）时得 M−1。'
    },
    {
      n: 10, type: 'blank', diff: 4, point: '循环队列计数',
      stem: '循环队列存储在数组 `Q[0..9]` 中（M = 10），front 指向队头元素，rear 指向队尾元素的下一个位置。某时刻 front = 6、rear = 2，则队列中共有 ______ 个元素。',
      ans: ['6'],
      accept: [['6']],
      why: '元素个数 = (rear − front + M) % M = (2 − 6 + 10) % 10 = 6。也可以按顺序数：6,7,8,9,0,1 共 6 个位置有元素。'
    },
    {
      n: 11, type: 'single', diff: 4, point: '出栈序列的合法性',
      stem: '入栈序列为 1, 2, 3, 4，下列**不可能**出现的出栈序列是：',
      opts: ['1, 2, 3, 4', '4, 3, 2, 1', '3, 2, 4, 1', '4, 1, 3, 2'],
      ans: 'D',
      why: '若 4 第一个出栈，说明 1、2、3 已依次入栈，此时栈内从顶到底为 3、2、1，接下来只能按 3、2、1 的顺序出栈，不可能先出 1。故 4,1,3,2 不可能。A 可边入边出；B 全入栈后依次弹出；C 入 1,2,3 出 3,2，入 4 出 4，再出 1，可行。'
    },
    {
      n: 12, type: 'single', diff: 4, point: '共享栈的栈满条件',
      stem: '两个栈共享数组 `s[0..m-1]`，栈 1 的栈顶指针 top1 初值为 −1（向右增长），栈 2 的栈顶指针 top2 初值为 m（向左增长），则栈满的条件是：',
      opts: ['`top1 == top2`', '`top1 + 1 == top2`', '`top1 == top2 + 1`', '`top1 == m - 1`'],
      ans: 'B',
      why: 'top1 指向栈 1 栈顶元素，top2 指向栈 2 栈顶元素。两栈相邻时栈 1 的栈顶下一个位置就是栈 2 的栈顶，即 <code>top1 + 1 == top2</code> 时没有空位，栈满。'
    },
    {
      n: 13, type: 'blank', diff: 4, point: '栈模拟退格',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\n\nint main(void)\n{\n    char s[] = "ab#c#", st[10];\n    int top = 0, i;\n    for (i = 0; s[i]; i++) {\n        if (s[i] == \'#\') { if (top > 0) top--; }\n        else st[top++] = s[i];\n    }\n    st[top] = \'\\0\';\n    printf("%s\\n", st);\n    return 0;\n}',
      expect: 'a',
      ans: ['a'],
      accept: [['a']],
      why: '把栈当作编辑器的撤销缓冲区：读 a 入栈 <code>[a]</code>；读 b 入栈 <code>[a,b]</code>；读 # 退栈 <code>[a]</code>；读 c 入栈 <code>[a,c]</code>；读 # 退栈 <code>[a]</code>。最后栈内只剩 a，输出 <code>a</code>。'
    },
    {
      n: 14, type: 'single', diff: 3, point: '朴素匹配与 KMP 复杂度',
      stem: '设主串长度为 n、模式串长度为 m（n ≥ m），朴素模式匹配算法与 KMP 算法的最坏时间复杂度分别是：',
      opts: ['O(n+m)、O(n+m)', 'O(n×m)、O(n+m)', 'O(n×m)、O(n×m)', 'O(n)、O(m)'],
      ans: 'B',
      why: '朴素匹配每趟失配后主串指针回退，最坏比较 (n−m+1)×m 次，即 O(n×m)；KMP 利用 next 数组在失配时只回退模式串指针，主串指针不回退，预处理 O(m) + 匹配 O(n)，总计 O(n+m)。'
    },
    {
      n: 15, type: 'blank', diff: 4, point: 'KMP 的 next 数组',
      stem: '写出模式串 `ababa` 的 next 数组（下标从 0 开始，next[i] 为 p[0..i] 的最长相等真前后缀长度，用空格分隔）。',
      ans: ['0 0 1 2 3'],
      accept: [['0 0 1 2 3', '00123', '0,0,1,2,3']],
      why: '逐位求前缀函数：<code>a</code> → 0；<code>ab</code> → 0；<code>aba</code> → 1（a）；<code>abab</code> → 2（ab）；<code>ababa</code> → 3（aba）。故 next = 0 0 1 2 3。若采用下标从 1 开始的教材写法，next[1]=0，其余整体右移，得到 0 1 1 2 3 4。'
    },
    {
      n: 16, type: 'single', diff: 4, point: '二维数组地址计算',
      stem: '二维数组 `A[0..4][0..3]` 按行优先顺序存储，每个元素占 4 个字节，首地址为 1000，则 `A[3][2]` 的地址是：',
      opts: ['1056', '1052', '1060', '1014'],
      ans: 'A',
      why: '行优先地址公式：LOC(i, j) = base + (i × 列数 + j) × k = 1000 + (3 × 4 + 2) × 4 = 1000 + 14 × 4 = 1056。若按列优先，则为 1000 + (2 × 5 + 3) × 4 = 1052，注意审题。'
    },
    {
      n: 17, type: 'blank', diff: 3, point: '对称矩阵压缩存储',
      stem: '将 10 阶对称矩阵 A 的下三角部分（含对角线）按行优先顺序存入一维数组 `sa`（下标从 0 开始），则 `A[5][2]` 在 `sa` 中的下标是 ______。',
      ans: ['17'],
      accept: [['17']],
      why: '对称矩阵只需存下三角。因为 5 ≥ 2，直接套用下三角公式：index = i(i+1)/2 + j = 5×6/2 + 2 = 15 + 2 = 17。若题目改为存上三角或下标从 1 开始，公式要相应调整。'
    },
    {
      n: 18, type: 'single', diff: 4, point: '稀疏矩阵的三元组表',
      stem: '关于稀疏矩阵的三元组表表示，下列说法正确的是：',
      opts: [
        '三元组表的元素个数等于矩阵的行数',
        '每个三元组记录非零元素的行号、列号和值，通常按行优先顺序存放',
        '三元组表可以直接 O(1) 随机访问矩阵的任意元素',
        '稀疏矩阵转置后三元组表的长度会改变'
      ],
      ans: 'B',
      why: '三元组表只存非零元素，每个元素为 <code>(row, col, value)</code>，按行优先排列，元素个数等于非零元素个数 nnz。转置后只是行列互换、重新按行排序，nnz 不变。三元组表是顺序存储的非零元素列表，查找任意元素需遍历或借助辅助结构，不能 O(1) 随机访问。'
    },
    {
      n: 19, type: 'single', diff: 4, point: '广义表的表头、表尾与深度',
      stem: '设广义表 `L = (a, (b, c), d)`，则下列结论正确的是：',
      opts: [
        '`head(L) = a`，`tail(L) = (b, c), d`，L 的深度为 2',
        '`head(L) = a`，`tail(L) = ((b, c), d)`，L 的深度为 2',
        '`head(L) = (a)`，`tail(L) = ((b, c), d)`，L 的深度为 3',
        '`head(L) = a`，`tail(L) = ((b, c), d)`，L 的长度为 2'
      ],
      ans: 'B',
      why: '表头是第一个元素 <code>a</code>；表尾是<strong>去掉表头后剩下的元素组成的表</strong>，必须加一层括号：<code>((b, c), d)</code>。最外层有 3 个元素，长度 3；最大嵌套层数为 2（<code>(b, c)</code> 那一层），深度 2。'
    },
    {
      n: 20, type: 'code', diff: 4, point: '单链表原地反转',
      stem: '读入 n（1 ≤ n ≤ 10^5）个整数，用单链表存储，将其**原地反转**后输出。要求额外空间 O(1)。\n\n输入：第一行 n，第二行 n 个整数。\n输出：反转后的 n 个整数，空格分隔。',
      hint: '三指针法：`pre` 指向已反转部分的头，`p` 指向待处理结点，`nxt` 暂存 `p->next`；每次把 `p->next` 指向 `pre`，再整体后移。',
      solution: '#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node { int v; struct Node *next; };\n\nint main(void)\n{\n    int n, i, x;\n    struct Node *head = NULL, *tail = NULL, *p, *pre = NULL, *nxt;\n    if (scanf("%d", &n) != 1) return 0;\n    for (i = 0; i < n; i++) {\n        scanf("%d", &x);\n        p = (struct Node *)malloc(sizeof(struct Node));\n        p->v = x; p->next = NULL;\n        if (!head) head = p; else tail->next = p;\n        tail = p;\n    }\n    for (p = head; p; p = nxt) {\n        nxt = p->next;\n        p->next = pre;\n        pre = p;\n    }\n    for (p = pre; p; p = p->next)\n        printf("%d%c", p->v, p->next ? \' \' : \'\\n\');\n    return 0;\n}',
      keypoints: [
        '先保存 `p->next` 再改指针，避免断链',
        '三个指针 `pre`、`p`、`nxt` 同步后移',
        '尾插法建立原序链表，反转后 `pre` 成为新的头',
        '只改指针，不新建结点：额外空间 O(1)'
      ],
      why: '考点：单链表指针操作。常见失分：① 改 <code>p-&gt;next</code> 之前没有保存后继，链表断裂；② 循环条件写成 <code>p-&gt;next</code> 漏掉最后一个结点；③ 输出时多打一个空格（多数 OJ 容忍行末空格，但格式题要注意）。'
    },
    {
      n: 21, type: 'code', diff: 4, point: '栈：括号匹配',
      stem: '输入一个只包含 `()[]{}` 的字符串（长度不超过 10^4），判断括号是否合法匹配。合法输出 `YES`，否则输出 `NO`。\n\n要求使用栈实现。',
      hint: '遇左括号入栈；遇右括号时若栈空或不匹配则失败，否则弹出栈顶。扫描结束后栈空才合法。',
      solution: '#include <stdio.h>\n\nint main(void)\n{\n    char s[10005], st[10005];\n    int top = 0, i;\n    if (scanf("%s", s) != 1) return 0;\n    for (i = 0; s[i]; i++) {\n        char c = s[i], t;\n        if (c == \'(\' || c == \'[\' || c == \'{\') st[top++] = c;\n        else {\n            if (top == 0) { printf("NO\\n"); return 0; }\n            t = st[--top];\n            if ((c == \')\' && t != \'(\') || (c == \']\' && t != \'[\') || (c == \'}\' && t != \'{\')) {\n                printf("NO\\n"); return 0;\n            }\n        }\n    }\n    printf("%s\\n", top == 0 ? "YES" : "NO");\n    return 0;\n}',
      keypoints: [
        '左括号入栈，右括号与栈顶配对',
        '栈空时遇到右括号直接判非法',
        '扫描结束后栈必须为空',
        '用数组 + top 模拟顺序栈，时间 O(n)、空间 O(n)'
      ],
      why: '考点：栈的后进先出特性。常见失分：① 只判断左右括号数量相等，忽略顺序（如 <code>([)]</code>）；② 忘记检查扫描结束时栈非空（如 <code>((</code>）；③ 右括号匹配时先弹栈再判断，导致栈空访问越界。'
    },
    {
      n: 22, type: 'code', diff: 4, point: '循环链表：约瑟夫环',
      stem: 'n 个人（编号 1..n）围成一圈，从 1 号开始报数，报到 k 的人出圈，下一个人重新从 1 开始报数，求最后剩下的人的编号（1 ≤ k, n ≤ 10^5）。\n\n要求用循环链表实现，输入 `n k`，输出幸存者编号。',
      hint: '先用尾插法建立循环单链表（尾结点指回头结点）；每次从当前位置向后走 k−1 步，删除下一个结点，重复 n−1 次。',
      solution: '#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node { int id; struct Node *next; };\n\nint main(void)\n{\n    int n, k, i, cnt;\n    struct Node *head = NULL, *tail = NULL, *p, *pre;\n    if (scanf("%d%d", &n, &k) != 2) return 0;\n    for (i = 1; i <= n; i++) {\n        p = (struct Node *)malloc(sizeof(struct Node));\n        p->id = i; p->next = NULL;\n        if (!head) head = p; else tail->next = p;\n        tail = p;\n    }\n    tail->next = head;\n    pre = tail; p = head;\n    for (cnt = 0; cnt < n - 1; cnt++) {\n        for (i = 1; i < k; i++) { pre = p; p = p->next; }\n        pre->next = p->next;\n        free(p);\n        p = pre->next;\n    }\n    printf("%d\\n", p->id);\n    return 0;\n}',
      keypoints: [
        '尾结点 `next` 指向头结点构成循环链表',
        '用 `pre` 和 `p` 同步移动，便于删除 `p`',
        '每轮删除后 `p` 指向被删结点的后继，继续报数',
        '时间复杂度 O(nk)，k 很大时可改用数学递推 O(n)'
      ],
      why: '考点：循环单链表的建立与删除。常见失分：① 删除结点后没有让 <code>p</code> 指向下一个有效结点；② 报数步数算错（从 1 报到 k，只需走 k−1 步）；③ n = 1 时直接输出 1，注意循环边界。数学解法：<code>f(1)=0, f(i)=(f(i-1)+k)%i</code>，答案为 <code>f(n)+1</code>。'
    }
  ]
});
