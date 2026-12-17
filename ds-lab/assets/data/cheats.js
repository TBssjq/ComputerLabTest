/* 速查手册数据 · 数据结构与算法 */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.cheats = [
  {
    id: 'complexity', kicker: 'COMPLEXITY', title: '复杂度量级与循环识别', hue: '#f5a524',
    html: `
<p>复杂度只保留最高次项、忽略系数与低阶项；嵌套循环相乘，顺序语句取最大项。</p>
<div class="tbl"><table>
<thead><tr><th>量级</th><th>典型循环 / 算法</th></tr></thead>
<tbody>
<tr><td class="mono">O(1)</td><td>数组下标访问、栈顶操作、哈希查找（理想）</td></tr>
<tr><td class="mono">O(log n)</td><td><code>for (i = 1; i &lt;= n; i *= 2)</code>、<code>i /= 2</code>、二分查找、堆调整</td></tr>
<tr><td class="mono">O(n)</td><td>单层循环、顺序查找、一次遍历</td></tr>
<tr><td class="mono">O(n log n)</td><td>归并 / 堆排序、快排平均、<code>i *= 2</code> 外层套线性内层</td></tr>
<tr><td class="mono">O(n²)</td><td>双层循环、<code>for (j = 1; j &lt;= i; j++)</code> 求和、冒泡 / 插入 / 选择</td></tr>
<tr><td class="mono">O(n³)</td><td>三重循环、Floyd</td></tr>
<tr><td class="mono">O(2ⁿ)</td><td>朴素递归斐波那契、子集枚举</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>常见求和：</strong>1+2+…+n = n(n+1)/2 = O(n²)；1+2+4+…+2^k = 2^(k+1)−1 = O(n)；调和级数 1 + 1/2 + … + 1/n = O(log n)。<br><strong>空间复杂度：</strong>递归算法至少为递归深度；原地工作指 O(1) 辅助空间。</div>`
  },
  {
    id: 'linear', kicker: 'LINEAR', title: '线性表、栈与队列公式', hue: '#3d5afe',
    html: `
<div class="tbl"><table>
<thead><tr><th>场景</th><th>结论</th></tr></thead>
<tbody>
<tr><td>顺序表插入（n 个元素，等概率）</td><td>平均移动 <strong>n/2</strong> 个元素</td></tr>
<tr><td>顺序表删除（n 个元素，等概率）</td><td>平均移动 <strong>(n−1)/2</strong> 个元素</td></tr>
<tr><td>顺序表第 i 个元素地址（1 起始）</td><td class="mono">base + (i − 1) × k</td></tr>
<tr><td>单链表按序号查找 / 插入删除定位</td><td>O(n)；已知前驱时插入删除 O(1)</td></tr>
<tr><td>双向链表删除 p</td><td class="mono">p-&gt;prior-&gt;next = p-&gt;next; p-&gt;next-&gt;prior = p-&gt;prior;</td></tr>
<tr><td>带头结点循环单链表判空</td><td class="mono">head-&gt;next == head</td></tr>
<tr><td>顺序栈空 / 满（top 初值 −1）</td><td class="mono">空：top == −1；满：top == MAX−1</td></tr>
<tr><td>共享栈（top1=−1，top2=m）满</td><td class="mono">top1 + 1 == top2</td></tr>
<tr><td>循环队列队空 / 队满（牺牲一单元）</td><td class="mono">空：front == rear；满：(rear+1)%M == front</td></tr>
<tr><td>循环队列元素个数</td><td class="mono">(rear − front + M) % M</td></tr>
<tr><td>串朴素匹配 / KMP</td><td class="mono">O(n×m) / O(n+m)</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>出栈序列判定：</strong>若第一个出栈的是 k，则 k 之后所有小于 k 的元素必须按<strong>递减</strong>顺序出现；否则不可能是合法出栈序列。<br><strong>KMP：</strong><code>next[i]</code> 是 p[0..i] 的最长相等真前后缀长度；失配时 <code>j = next[j−1]</code>（0 起始写法），主串指针不回退。</div>`
  },
  {
    id: 'tree', kicker: 'TREE', title: '二叉树、哈夫曼与并查集', hue: '#16a34a',
    html: `
<div class="tbl"><table>
<thead><tr><th>性质</th><th>公式</th></tr></thead>
<tbody>
<tr><td>第 i 层最多结点（根为第 1 层）</td><td class="mono">2^(i−1)</td></tr>
<tr><td>深度 k 最多结点</td><td class="mono">2^k − 1</td></tr>
<tr><td>叶子与度 2 结点</td><td class="mono">n₀ = n₂ + 1</td></tr>
<tr><td>n 个结点的完全二叉树高度</td><td class="mono">⌊log₂n⌋ + 1</td></tr>
<tr><td>完全二叉树叶子数</td><td class="mono">n − ⌊n/2⌋ = ⌈n/2⌉</td></tr>
<tr><td>完全二叉树编号关系</td><td class="mono">左 2i、右 2i+1、父 ⌊i/2⌋</td></tr>
<tr><td>n 个结点的二叉链表空指针域</td><td class="mono">n + 1</td></tr>
<tr><td>n 个叶子的哈夫曼树总结点</td><td class="mono">2n − 1（没有度为 1 的结点）</td></tr>
<tr><td>AVL 最少结点（高度 h）</td><td class="mono">N(h) = N(h−1) + N(h−2) + 1，N(0)=0，N(1)=1</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>遍历与重构：</strong>先序 + 中序、后序 + 中序、层序 + 中序可唯一确定二叉树；<strong>先序 + 后序不能</strong>。<br><strong>树 / 森林 ↔ 二叉树：</strong>左孩子右兄弟；树的先根遍历 = 二叉树先序，树的后根遍历 = 二叉树中序。<br><strong>哈夫曼：</strong>WPL = 所有合并产生的新结点权值之和；编码是前缀码，方案不唯一，平均码长最短。<br><strong>并查集：</strong>路径压缩 + 按秩合并均摊 O(α(n)) ≈ O(1)。</div>`
  },
  {
    id: 'graph', kicker: 'GRAPH', title: '图算法复杂度与要点', hue: '#e11d48',
    html: `
<div class="tbl"><table>
<thead><tr><th>算法</th><th>时间复杂度</th><th>要点</th></tr></thead>
<tbody>
<tr><td>邻接矩阵存储</td><td class="mono">O(n²)</td><td>稠密图；无向图矩阵对称；行和 = 出度</td></tr>
<tr><td>邻接表存储</td><td class="mono">O(n + e)</td><td>稀疏图；无向图需 2e 个表结点</td></tr>
<tr><td>DFS</td><td class="mono">矩阵 O(n²)；表 O(n+e)</td><td>栈 / 递归</td></tr>
<tr><td>BFS</td><td class="mono">矩阵 O(n²)；表 O(n+e)</td><td>队列；生成树高度最小</td></tr>
<tr><td>Prim</td><td class="mono">O(n²)</td><td>稠密图；从起点逐步扩展</td></tr>
<tr><td>Kruskal</td><td class="mono">O(e log e)</td><td>稀疏图；边排序 + 并查集</td></tr>
<tr><td>拓扑排序（Kahn）</td><td class="mono">O(n + e)</td><td>入度为 0 入队；输出不足 n 个则有环</td></tr>
<tr><td>Dijkstra</td><td class="mono">O(n²) / 堆 O(e log n)</td><td>单源；不能有负权边</td></tr>
<tr><td>Floyd</td><td class="mono">O(n³)</td><td>任意两点；可有负权（无负环）</td></tr>
<tr><td>Warshall</td><td class="mono">O(n³)</td><td>传递闭包（可达性）</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>MST：</strong>n 个顶点的生成树恰有 n−1 条边；MST 权值和唯一，树形可能不唯一。<br><strong>AOE：</strong><code>ve(j)=max{ve(i)+w}</code> 正推；<code>vl(i)=min{vl(j)−w}</code> 逆推；活动 <code>e=ve(起点)</code>、<code>l=vl(终点)−w</code>；<strong>l == e 为关键活动</strong>，关键路径是源点到汇点的最长路径。</div>`
  },
  {
    id: 'search', kicker: 'SEARCH', title: '查找 ASL 与 AVL 旋转', hue: '#7c3aed',
    html: `
<div class="tbl"><table>
<thead><tr><th>方法</th><th>ASL（等概率成功）</th><th>前提</th></tr></thead>
<tbody>
<tr><td>顺序查找</td><td class="mono">(n + 1) / 2</td><td>无</td></tr>
<tr><td>二分查找</td><td>判定树按层计数；最多 ⌊log₂n⌋ + 1 次</td><td>有序 + 顺序存储</td></tr>
<tr><td>分块查找</td><td class="mono">ASL = L_I + L_S</td><td>块间有序，块内可无序</td></tr>
<tr><td>二叉排序树</td><td>平均 O(log n)，最坏 O(n)（退化成单支）</td><td>中序遍历递增</td></tr>
<tr><td>AVL 树</td><td class="mono">O(log n)</td><td>|平衡因子| ≤ 1</td></tr>
<tr><td>散列表</td><td>取决于散列函数、冲突方法、装填因子 α = n/m</td><td>—</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>AVL 四种旋转：</strong>LL → 右单旋；RR → 左单旋；LR → 先左旋后右旋；RL → 先右旋后左旋。<br><strong>冲突处理：</strong>线性探测 <code>Hᵢ = (H + i) mod m</code>，易堆积、删除需标记；拉链法同地址挂链表，α 可大于 1、无堆积。</div>`
  },
  {
    id: 'sort', kicker: 'SORT', title: '排序方法对比表', hue: '#ea580c',
    html: `
<div class="tbl"><table>
<thead><tr><th>方法</th><th>平均</th><th>最坏</th><th>最好</th><th>空间</th><th>稳定</th></tr></thead>
<tbody>
<tr><td>直接插入</td><td class="mono">O(n²)</td><td class="mono">O(n²)</td><td class="mono">O(n)</td><td class="mono">O(1)</td><td>稳定</td></tr>
<tr><td>希尔</td><td class="mono">O(n^1.3)</td><td class="mono">O(n²)</td><td class="mono">—</td><td class="mono">O(1)</td><td>不稳定</td></tr>
<tr><td>冒泡</td><td class="mono">O(n²)</td><td class="mono">O(n²)</td><td class="mono">O(n)</td><td class="mono">O(1)</td><td>稳定</td></tr>
<tr><td>快速</td><td class="mono">O(n log n)</td><td class="mono">O(n²)</td><td class="mono">O(n log n)</td><td class="mono">O(log n)</td><td>不稳定</td></tr>
<tr><td>直接选择</td><td class="mono">O(n²)</td><td class="mono">O(n²)</td><td class="mono">O(n²)</td><td class="mono">O(1)</td><td>不稳定</td></tr>
<tr><td>堆</td><td class="mono">O(n log n)</td><td class="mono">O(n log n)</td><td class="mono">O(n log n)</td><td class="mono">O(1)</td><td>不稳定</td></tr>
<tr><td>归并</td><td class="mono">O(n log n)</td><td class="mono">O(n log n)</td><td class="mono">O(n log n)</td><td class="mono">O(n)</td><td>稳定</td></tr>
<tr><td>基数</td><td class="mono">O(d(n+r))</td><td class="mono">O(d(n+r))</td><td class="mono">O(d(n+r))</td><td class="mono">O(n+r)</td><td>稳定</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>记忆：</strong>「快希选堆」不稳定；比较排序下界 Ω(n log n)；直接选择比较次数恒为 n(n−1)/2；堆排序建堆 O(n)、整体 O(n log n)；归并稳定但费 O(n) 空间；基本有序用直接插入；n 大且要 O(1) 空间用堆。</div>`
  },
  {
    id: 'template', kicker: 'TEMPLATE', title: '手写算法易错点清单', hue: '#0f766e',
    html: `
<div class="tbl"><table>
<thead><tr><th>算法</th><th>必须检查的细节</th></tr></thead>
<tbody>
<tr><td>快速排序</td><td>基准暂存；内层循环带 <code>i &lt; j</code>；<code>j</code> 先动；递归区间 <code>[l, i−1]</code> 与 <code>[i+1, r]</code>；递归出口 <code>l &gt;= r</code></td></tr>
<tr><td>归并排序 / 逆序对</td><td>相等时取左半（稳定）；逆序数累加 <code>mid − i + 1</code>；<code>long long</code> 计数；合并后拷回原数组</td></tr>
<tr><td>堆排序</td><td>从 <code>n/2</code> 向下调整建堆；交换堆顶后堆大小减 1；孩子下标 <code>2i</code>、<code>2i+1</code></td></tr>
<tr><td>二分查找</td><td><code>mid = lo + (hi − lo) / 2</code>；下界 / 上界收缩方向；循环条件与返回值一致</td></tr>
<tr><td>Dijkstra</td><td>只从未访问顶点中选最小；松弛前判可达；重边取最小；不可达输出 −1</td></tr>
<tr><td>拓扑排序</td><td>入度数组统计；队列存所有入度 0 顶点；输出数不足 n 则有环</td></tr>
<tr><td>KMP</td><td><code>next[0] = 0</code>；失配 <code>j = next[j−1]</code>；匹配成功返回 <code>i − m + 1</code></td></tr>
<tr><td>并查集</td><td><code>find</code> 路径压缩递归 / 迭代；<code>union</code> 按秩合并；下标初始化 <code>p[i] = i</code></td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>输入输出与边界：</strong>多组数据要清空数组；n = 0 / n = 1 单独检查；累加用 <code>long long</code>；数组大小按上限 + 5 开，防止越界。</div>`
  }
];
