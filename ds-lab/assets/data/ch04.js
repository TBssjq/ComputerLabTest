/* 第 4 章 · 图（大纲四） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 4,
  glyph: '04',
  hue: '#e11d48',
  title: '图',
  outlineNo: '四',
  subtitle: '存储 · 遍历 · 最小生成树 · 拓扑与关键路径 · 最短路径',
  tagline: '邻接矩阵与邻接表、DFS/BFS、Prim/Kruskal、AOE、Dijkstra/Floyd',
  lead: '图是线性表和树的推广，元素之间是多对多的关系。这一章算法多、过程题多：要会按邻接矩阵 / 邻接表写出 DFS、BFS 序列，会手工执行 Prim、Kruskal、Dijkstra、Floyd，会算 AOE 网的 ve、vl、e、l 并找出关键路径。',
  exam: { note: '过程题一定要画表跟踪数组变化：Dijkstra 的 dist / visited、Floyd 的每一轮矩阵、拓扑排序的入度队列。复杂度要分清邻接矩阵 O(V²) 与邻接表 O(V+E)。' },
  outline: [
    '图的逻辑结构特征；图的常用术语及含义。',
    '邻接矩阵和邻接表两种存储结构的特点及适用范围；图的存储结构的建立。',
    '连通图及非连通图的深度优先搜索和广度优先搜索两种遍历算法、执行过程及时间复杂性分析。',
    '确定两种遍历所得到的顶点访问序列；图的遍历与树的遍历之间的关系；栈或队列在遍历过程中的作用。',
    '利用图的两种遍历设计算法解决简单应用问题。',
    '生成树和最小生成树的概念；画出深度优先和广度优先生成树或生成森林。',
    'Prim 和 Kruskal 算法的基本思想、时间性能及各自特点；对给定的连通图构造最小生成树。',
    '拓扑排序的基本思想和步骤；对给定的有向图写出一个或多个拓扑序列。',
    'AOE 网的源点、汇点、关键路径和关键活动；关键路径和关键活动分析；求关键路径的算法。',
    '最短路径的含义；Dijkstra 算法的基本思想和时间性能；根据 Dijkstra 算法画出求单源最短路径的过程示意图。',
    'Floyd 算法的基本思想和时间性能；根据 Floyd 算法画出求任意两点间最短路径的过程示意图。',
    'Warshall 算法实质是求有向图邻接矩阵的传递闭包；利用 Floyd 算法求有向图的中心点。'
  ],
  sections: [
    {
      id: 'store', kicker: '存储结构', title: '图的概念与存储结构',
      html: `
<p><strong>图</strong> G = (V, E)：V 是顶点集合，E 是边集合。按边有无方向分为<strong>有向图</strong>与<strong>无向图</strong>；任意两顶点间都有边的图为<strong>完全图</strong>（无向完全图有 n(n−1)/2 条边，有向完全图有 n(n−1) 条弧）。</p>
<div class="tbl"><table>
<thead><tr><th>术语</th><th>含义</th></tr></thead>
<tbody>
<tr><td>度、入度、出度</td><td>无向图顶点 v 的度 TD(v) = 关联边数；有向图分为入度 ID(v) 与出度 OD(v)，TD = ID + OD</td></tr>
<tr><td>握手定理</td><td>无向图所有顶点度数之和 = 2e；有向图所有顶点入度之和 = 出度之和 = e</td></tr>
<tr><td>路径、回路</td><td>顶点序列；首尾相同的路径为回路（环）</td></tr>
<tr><td>连通图</td><td>无向图中任意两顶点都有路径；有向图中任意两顶点互相可达时称<strong>强连通图</strong></td></tr>
<tr><td>连通分量</td><td>无向图的极大连通子图；有向图的强连通分量是极大强连通子图</td></tr>
<tr><td>网</td><td>边上带权的图</td></tr>
</tbody></table></div>
<div class="tbl"><table>
<thead><tr><th>存储结构</th><th>空间</th><th>特点</th><th>适用</th></tr></thead>
<tbody>
<tr><td><strong>邻接矩阵</strong></td><td class="mono">O(n²)</td><td>判断两点间是否有边 O(1)；无向图的矩阵对称；第 i 行之和 = 顶点 i 的出度（有向图），第 j 列之和 = 入度</td><td>稠密图</td></tr>
<tr><td><strong>邻接表</strong></td><td class="mono">O(n + e)</td><td>顶点的出边挂在同一链表；求有向图入度需遍历全部链表或另建逆邻接表</td><td>稀疏图</td></tr>
</tbody></table></div>`
    },
    {
      id: 'traverse', kicker: '遍历', title: '深度优先搜索与广度优先搜索',
      html: `
<p><strong>深度优先搜索（DFS）</strong>：访问起点 v，依次从 v 的未访问邻接点出发递归地深度优先遍历，直到所有与 v 有路径的顶点都被访问。借助<strong>栈</strong>（或递归调用栈）实现。</p>
<p><strong>广度优先搜索（BFS）</strong>：访问起点 v，依次访问 v 的所有未访问邻接点，再依次访问这些邻接点的未访问邻接点……按层次向外扩展。借助<strong>队列</strong>实现。</p>
<div class="tbl"><table>
<thead><tr><th>算法</th><th>邻接矩阵</th><th>邻接表</th><th>辅助结构</th></tr></thead>
<tbody>
<tr><td>DFS</td><td class="mono">O(n²)</td><td class="mono">O(n + e)</td><td>栈 / 递归栈</td></tr>
<tr><td>BFS</td><td class="mono">O(n²)</td><td class="mono">O(n + e)</td><td>队列</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>生成树：</strong>连通图的生成树是包含全部 n 个顶点、仅有 n−1 条边的极小连通子图；非连通图的每个连通分量各有一棵生成树，合称生成森林。对图做 DFS 或 BFS 时，由经过的边构成的树分别叫深度优先生成树、广度优先生成树。BFS 生成树的高度最小（无权图意义下）。</div>`
    },
    {
      id: 'mst', kicker: '最小生成树', title: 'Prim 与 Kruskal 算法',
      html: `
<p><strong>最小生成树（MST）</strong>：带权连通无向图中，所有生成树里边权之和最小的那棵。MST 可能不唯一，但权值和唯一。</p>
<div class="tbl"><table>
<thead><tr><th>算法</th><th>基本思想</th><th>时间复杂度</th><th>适用</th></tr></thead>
<tbody>
<tr><td><strong>Prim</strong></td><td>从任一顶点出发，每次把「连接已选顶点集与未选顶点集的权值最小边」加入生成树，重复 n−1 次</td><td class="mono">O(n²)（邻接矩阵）；堆优化 O(e log n)</td><td>稠密图</td></tr>
<tr><td><strong>Kruskal</strong></td><td>把所有边按权值从小到大排序，依次选边，若两端点不在同一连通分量则加入，用并查集判断，直到选满 n−1 条</td><td class="mono">O(e log e)</td><td>稀疏图</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>手算提示：</strong>Prim 从指定起点开始，每轮只加一条边，结果是一棵不断「长大」的树；Kruskal 全局贪心选最小边，可能同时形成多棵树再合并。两种算法都是贪心法，对负权边同样适用（只要无向连通）。</div>`
    },
    {
      id: 'topo', kicker: '拓扑与关键路径', title: '拓扑排序与 AOE 网关键路径',
      html: `
<p><strong>AOV 网</strong>：顶点表示活动、弧表示活动间的先后关系。拓扑排序是把所有顶点排成一个线性序列，使每条弧 (u, v) 中 u 都排在 v 之前。步骤（Kahn 算法）：① 选出所有入度为 0 的顶点入队；② 输出队头顶点，并把它的所有邻接点入度减 1，减到 0 的入队；③ 重复直到队空。若输出顶点数小于 n，说明图中有环，不存在拓扑序列。时间复杂度 O(n + e)。</p>
<p><strong>AOE 网</strong>：顶点表示事件、弧表示活动，弧上的权表示活动持续时间。源点入度为 0（工程开始），汇点出度为 0（工程结束）。关键路径是源点到汇点的<strong>最长路径</strong>，其长度等于工程最短完成时间。</p>
<div class="note note--key"><strong>四个量（按拓扑序正推、逆推）：</strong><br>· 事件最早发生时间 <code>ve(j) = max{ ve(i) + w(i, j) }</code>，源点 ve = 0；<br>· 事件最迟发生时间 <code>vl(i) = min{ vl(j) − w(i, j) }</code>，汇点 vl = ve；<br>· 活动最早开始时间 <code>e(a) = ve(起点)</code>；<br>· 活动最迟开始时间 <code>l(a) = vl(终点) − w</code>。<br><strong>关键活动：l(a) == e(a)</strong>；关键活动组成关键路径。缩短关键活动可能缩短工期，但若存在多条关键路径，必须同时缩短所有关键路径上的活动才有效。</div>`
    },
    {
      id: 'shortest', kicker: '最短路径', title: 'Dijkstra、Floyd 与 Warshall',
      html: `
<p><strong>Dijkstra 算法</strong>（单源最短路径，贪心）：维护已确定最短路的顶点集合 S 与距离数组 dist。每轮从未确定顶点中选 dist 最小者 u 加入 S，用 u 松弛它的所有邻接点：<code>if (dist[u] + w(u,v) &lt; dist[v]) dist[v] = dist[u] + w(u,v);</code>。要求边权<strong>非负</strong>；邻接矩阵实现 O(n²)，堆优化 O(e log n)。</p>
<p><strong>Floyd 算法</strong>（多源 / 任意两点间最短路径，动态规划）：<code>d[i][j] = min(d[i][j], d[i][k] + d[k][j])</code>，k 从 1 到 n 依次作为中转点，时间复杂度 O(n³)，空间 O(n²)。允许负权边（只要没有负权回路）。</p>
<div class="note note--key"><strong>Warshall 算法</strong>：把 Floyd 中的「+ 取最小」换成「逻辑或」、把初始化换成邻接关系，即求有向图邻接矩阵的<strong>传递闭包</strong>（任意两点间是否可达），同样是 O(n³)。<br><strong>有向图的中心点：</strong>先用 Floyd 求出每对顶点间的最大距离（偏心度），偏心度最小的顶点就是中心点。</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 2, point: '握手定理',
      stem: '无向图有 n 个顶点、e 条边，则所有顶点的度数之和为：',
      opts: ['e', '2e', 'e + n', 'n²'],
      ans: 'B',
      why: '每条无向边对两个端点各贡献 1 度，所以所有顶点度数之和为 2e。有向图则是所有顶点入度之和 = 出度之和 = e。'
    },
    {
      n: 2, type: 'single', diff: 3, point: '邻接矩阵与度数',
      stem: '有向图的邻接矩阵为 A，则顶点 vᵢ 的出度是：',
      opts: ['A 的第 i 行元素之和', 'A 的第 i 列元素之和', 'A 的第 i 行与第 i 列之和', 'A 中所有元素之和'],
      ans: 'A',
      why: '邻接矩阵 A[i][j] 表示从 vᵢ 到 vⱼ 是否有弧（或权值）。固定 i 对 j 求和，就是 vᵢ 发出的弧数即出度；第 i 列求和是入度。无向图的邻接矩阵对称，第 i 行之和等于顶点 i 的度。'
    },
    {
      n: 3, type: 'single', diff: 2, point: 'BFS 的辅助结构',
      stem: '图的广度优先搜索（BFS）算法中使用的辅助数据结构是：',
      opts: ['栈', '队列', '优先队列', '散列表'],
      ans: 'B',
      why: 'BFS 按层次向外扩展，先访问的顶点先扩展其邻接点，符合先进先出，使用<strong>队列</strong>。DFS 使用栈（或递归调用栈）。'
    },
    {
      n: 4, type: 'single', diff: 3, point: '生成树的边数',
      stem: '一个有 n 个顶点的连通图，其任意一棵生成树包含的边数是：',
      opts: ['n − 1', 'n', 'n + 1', '2n − 1'],
      ans: 'A',
      why: '生成树包含图中全部 n 个顶点，且是极小连通子图：恰好 n−1 条边，再少一条就不连通，再多一条就有回路。'
    },
    {
      n: 5, type: 'single', diff: 4, point: 'Prim 与 Kruskal 的适用场景',
      stem: '关于最小生成树的 Prim 算法和 Kruskal 算法，下列说法正确的是：',
      opts: [
        'Prim 算法时间复杂度 O(n²)（邻接矩阵实现），更适合稠密图',
        'Kruskal 算法必须从指定源点开始扩展',
        'Prim 算法按边权全局排序后依次选边',
        '两种算法都不能处理带负权的边'
      ],
      ans: 'A',
      why: 'Prim 从一个顶点开始逐条加入最小边，邻接矩阵实现 O(n²)，适合稠密图；Kruskal 对所有边排序后用并查集筛选，O(e log e)，适合稀疏图，不需要指定源点。两者都是贪心算法，对负权边同样正确（只要无向连通）。'
    },
    {
      n: 6, type: 'blank', diff: 4, point: '最小生成树权值',
      stem: '一个带权无向图有 4 个顶点，边及权值为：1—2：1，1—3：3，2—3：2，2—4：4，3—4：5。其最小生成树的权值是 ______。',
      ans: ['7'],
      accept: [['7']],
      why: '按 Kruskal 排序选边：1—2（权 1）、2—3（权 2）、2—4（权 4），共 3 条边连接 4 个顶点，权值和 = 1+2+4 = 7。若选 3—4（5）会超过。'
    },
    {
      n: 7, type: 'single', diff: 4, point: '拓扑序列的判定',
      stem: '有向图的顶点为 1..4，弧为 <1,2>、<1,3>、<2,3>、<2,4>、<3,4>，下列序列中是合法拓扑序列的是：',
      opts: ['1, 2, 3, 4', '1, 3, 2, 4', '2, 1, 3, 4', '1, 2, 4, 3'],
      ans: 'A',
      why: '拓扑序列要求每条弧的起点都排在终点之前。弧 <2,3> 要求 2 在 3 前，排除 B；弧 <1,2> 要求 1 在 2 前，排除 C；弧 <3,4> 要求 3 在 4 前，排除 D。只有 1,2,3,4 满足全部约束。'
    },
    {
      n: 8, type: 'single', diff: 4, point: '关键活动与关键路径',
      stem: '关于 AOE 网与关键路径，下列说法正确的是：',
      opts: [
        '关键路径是源点到汇点的最短路径',
        '关键活动的最早开始时间等于最迟开始时间',
        '缩短任意一个关键活动的持续时间，工期一定缩短',
        '一个 AOE 网的关键路径只有一条'
      ],
      ans: 'B',
      why: '关键路径是源点到汇点的<strong>最长</strong>路径（决定最短工期），A 错。关键活动满足 l(a) = e(a)，即最早开始时间等于最迟开始时间，没有机动时间，B 对。若存在多条关键路径，只缩短其中一条上的活动，另一条仍是瓶颈，工期不变，C 错；关键路径可能不唯一，D 错。'
    },
    {
      n: 9, type: 'blank', diff: 4, point: 'AOE 网的最早完成时间',
      stem: '一个 AOE 网有 4 个事件：1 为源点，4 为汇点；活动及持续时间为 1→2：3，1→3：2，2→4：2，3→4：4。该工程的最早完成时间是 ______。',
      ans: ['6'],
      accept: [['6']],
      why: 've(1) = 0；ve(2) = 3；ve(3) = 2；ve(4) = max{ve(2)+2, ve(3)+4} = max{5, 6} = 6。所以最早完成时间为 6，关键路径是 1→3→4（长度 6）。'
    },
    {
      n: 10, type: 'single', diff: 4, point: 'Dijkstra 的适用范围',
      stem: 'Dijkstra 算法用于求单源最短路径，下列哪种情况它**不能**保证得到正确结果？',
      opts: ['图中存在权值为 0 的边', '图中存在负权边', '图是有向图', '图是稠密图'],
      ans: 'B',
      why: 'Dijkstra 基于贪心：一旦顶点加入已确定集合就认为其最短路不会再被更新。若存在负权边，后加入的顶点可能通过负权边让已确定顶点的路径更短，贪心前提被破坏。0 权边、有向图、稠密图都可以处理（稠密图用邻接矩阵 O(n²) 反而合适）。'
    },
    {
      n: 11, type: 'blank', diff: 4, point: 'Dijkstra 手算',
      stem: '有向图各边权值为：1→2：4，1→3：1，3→2：2，3→4：5，2→4：1。从顶点 1 出发到顶点 4 的最短路径长度是 ______。',
      ans: ['4'],
      accept: [['4']],
      why: 'dist 初始：dist[2]=4，dist[3]=1，dist[4]=∞。先选 3（dist=1），松弛 3→2 得 dist[2]=3，松弛 3→4 得 dist[4]=6；再选 2（dist=3），松弛 2→4 得 dist[4]=3+1=4；最后选 4。最短路为 1→3→2→4，长度 4。'
    },
    {
      n: 12, type: 'single', diff: 4, point: 'Floyd 算法复杂度',
      stem: '使用 Floyd 算法求有向图中任意两点间的最短路径，其时间复杂度为：',
      opts: ['O(n)', 'O(n²)', 'O(n³)', 'O(n + e)'],
      ans: 'C',
      why: 'Floyd 是三重循环：枚举中转点 k（n 次）、起点 i（n 次）、终点 j（n 次），每次做一次松弛，时间 O(n³)，空间 O(n²)。'
    },
    {
      n: 13, type: 'multi', diff: 4, point: '图的遍历与存储性质',
      stem: '关于图的存储与遍历，下列说法正确的有：',
      opts: [
        '无向图的邻接矩阵一定是对称矩阵',
        '有向图的邻接矩阵不一定是对称矩阵',
        '有向图邻接矩阵第 i 行元素之和等于顶点 i 的出度',
        'BFS 使用队列，DFS 使用栈（或递归）',
        '连通图的生成树包含全部 n 个顶点和 n−1 条边'
      ],
      ans: 'ABCDE',
      why: 'A 对：无向边 (u,v) 与 (v,u) 同时存在，矩阵对称；B 对：有向图弧有方向，矩阵一般不对称；C 对：行和即出度；D 对：BFS 先进先出用队列，DFS 后进先出用栈；E 对：生成树定义。'
    },
    {
      n: 14, type: 'single', diff: 3, point: '邻接表的空间复杂度',
      stem: '用邻接表存储一个有 n 个顶点、e 条边的无向图，所需的空间复杂度为：',
      opts: ['O(n²)', 'O(n + e)', 'O(n + 2e)', 'O(e²)'],
      ans: 'C',
      why: '邻接表有 n 个头结点，每条无向边要存两个表结点（分别挂在两个端点的链表中），共 2e 个表结点，所以空间为 O(n + 2e) = O(n + e)。邻接矩阵需要 O(n²)。稀疏图用邻接表更省空间。'
    },
    {
      n: 15, type: 'code', diff: 4, point: '连通分量计数',
      stem: '给定一个无向图，顶点编号 1..n（1 ≤ n ≤ 1000），m 条边（0 ≤ m ≤ 10^4，无重边、无自环）。求该图的连通分量个数。\n\n输入：第一行 n m，接下来 m 行每行两个整数 u v。\n输出：一个整数，表示连通分量个数。',
      hint: '用邻接矩阵存图，对每个未访问顶点做一次 DFS/BFS，把能到达的顶点全部标记，计数加一。',
      solution: '#include <stdio.h>\n\nstatic int g[1005][1005];\nstatic int vis[1005];\nstatic int n;\n\nvoid dfs(int u)\n{\n    int v;\n    vis[u] = 1;\n    for (v = 1; v <= n; v++)\n        if (g[u][v] && !vis[v]) dfs(v);\n}\n\nint main(void)\n{\n    int m, u, v, i, cnt = 0;\n    if (scanf("%d%d", &n, &m) != 2) return 0;\n    for (i = 0; i < m; i++) {\n        scanf("%d%d", &u, &v);\n        g[u][v] = g[v][u] = 1;\n    }\n    for (i = 1; i <= n; i++)\n        if (!vis[i]) { cnt++; dfs(i); }\n    printf("%d\\n", cnt);\n    return 0;\n}',
      keypoints: [
        '枚举每个未访问顶点，启动一次 DFS 并计数',
        'DFS 标记所有可达顶点',
        '无向边在邻接矩阵中双向置 1',
        '时间 O(n²)，空间 O(n²)'
      ],
      why: '考点：图的遍历应用。常见失分：① 只从 1 号顶点 DFS 一次；② 忘记无向图要存双向边；③ n 较大时邻接矩阵会超内存，可改邻接表 O(n+e)。'
    },
    {
      n: 16, type: 'code', diff: 5, point: '拓扑排序（Kahn 算法）',
      stem: '给定一个有向图，顶点编号 1..n（1 ≤ n ≤ 10^5），m 条有向边（0 ≤ m ≤ 2×10^5）。输出该图的任意一个拓扑序列；若图中有环，输出 `-1`。\n\n输入：第一行 n m，接下来 m 行每行两个整数 u v，表示弧 u→v。\n输出：一行 n 个整数，空格分隔；或输出 -1。',
      hint: '统计每个顶点入度，把入度为 0 的顶点入队；不断取队头输出，并把其邻接点入度减 1，减到 0 则入队；最后若输出个数小于 n，说明有环。',
      solution: '#include <stdio.h>\n\n#define MAXN 100005\n#define MAXM 200005\n\nstatic int head[MAXN], nxt[MAXM], to[MAXM], ecnt;\nstatic int indeg[MAXN], q[MAXN];\n\nint main(void)\n{\n    int n, m, i, u, v, h = 0, t = 0, cnt = 0;\n    if (scanf("%d%d", &n, &m) != 2) return 0;\n    for (i = 1; i <= n; i++) head[i] = -1;\n    for (i = 0; i < m; i++) {\n        scanf("%d%d", &u, &v);\n        to[ecnt] = v; nxt[ecnt] = head[u]; head[u] = ecnt++;\n        indeg[v]++;\n    }\n    for (i = 1; i <= n; i++) if (indeg[i] == 0) q[t++] = i;\n    while (h < t) {\n        int x = q[h++];\n        cnt++;\n        printf("%d%c", x, cnt == n ? \'\\n\' : \' \');\n        for (i = head[x]; i != -1; i = nxt[i]) {\n            int y = to[i];\n            if (--indeg[y] == 0) q[t++] = y;\n        }\n    }\n    if (cnt < n) printf("-1\\n");\n    return 0;\n}',
      keypoints: [
        '邻接表存图，入度数组统计',
        '入度为 0 的顶点入队，队列用数组模拟',
        '每输出一个顶点，其邻接点入度减 1',
        '输出个数少于 n 说明存在环，输出 -1'
      ],
      why: '考点：拓扑排序与队列。常见失分：① 忘记处理有环的情况；② 多条弧重复计数入度（本题无重边，但一般图要注意）；③ 输出格式多打空格（可接受但建议规范）。时间复杂度 O(n + m)。'
    },
    {
      n: 17, type: 'code', diff: 5, point: 'Dijkstra 单源最短路',
      stem: '给定一个有向带权图，n 个顶点（1 ≤ n ≤ 1000），m 条边（0 ≤ m ≤ 10^4），边权为非负整数（≤ 10^4）。求从顶点 1 到其余各顶点的最短路径长度；不可达输出 -1。\n\n输入：第一行 n m，接下来 m 行 u v w 表示弧 u→v 权值为 w。\n输出：一行 n 个整数，第 i 个数表示 1 到 i 的最短距离（到 1 自身为 0）。',
      hint: '邻接矩阵存最小边权，dist 初始为 INF、dist[1]=0；每轮选未访问且 dist 最小的顶点 u，标记后对所有未访问顶点 v 松弛 `dist[v] = min(dist[v], dist[u] + g[u][v])`。',
      solution: '#include <stdio.h>\n\n#define INF 1000000000\nstatic int g[1005][1005], dist[1005], vis[1005];\n\nint main(void)\n{\n    int n, m, i, j, u, v, w;\n    if (scanf("%d%d", &n, &m) != 2) return 0;\n    for (i = 1; i <= n; i++) {\n        dist[i] = INF; vis[i] = 0;\n        for (j = 1; j <= n; j++) g[i][j] = INF;\n    }\n    for (i = 0; i < m; i++) {\n        scanf("%d%d%d", &u, &v, &w);\n        if (w < g[u][v]) g[u][v] = w;\n    }\n    dist[1] = 0;\n    for (i = 1; i <= n; i++) {\n        int best = 0;\n        for (j = 1; j <= n; j++)\n            if (!vis[j] && (best == 0 || dist[j] < dist[best])) best = j;\n        if (best == 0 || dist[best] == INF) break;\n        vis[best] = 1;\n        for (j = 1; j <= n; j++)\n            if (!vis[j] && g[best][j] < INF && dist[best] + g[best][j] < dist[j])\n                dist[j] = dist[best] + g[best][j];\n    }\n    for (i = 1; i <= n; i++)\n        printf("%d%c", dist[i] == INF ? -1 : dist[i], i == n ? \'\\n\' : \' \');\n    return 0;\n}',
      keypoints: [
        '每轮选未访问且 dist 最小的顶点加入已确定集合',
        '用已确定顶点松弛其余顶点',
        '重边取最小权值；不可达保持 INF，输出 -1',
        '邻接矩阵实现时间 O(n²)，适合稠密图'
      ],
      why: '考点：Dijkstra 贪心过程。常见失分：① 选最小顶点时把已访问顶点也纳入；② 松弛时忘记判断 `g[u][v] < INF` 导致溢出；③ 有重边时直接覆盖而不是取最小值。边权非负是 Dijkstra 正确的前提。'
    }
  ]
});
