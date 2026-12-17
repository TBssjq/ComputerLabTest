/* 配套 LeetCode 题单（中文站 leetcode.cn），按六章分组
   diff: 1 简单 / 2 中等 / 3 困难；id 为页面显示的题号；slug 与 leetcode.cn/problems/<slug>/ 一致 */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.leetcode = {
  chapters: [
    {
      ch: 1, note: '算法入门：从枚举、递推、贪心到动态规划，先把手写循环与复杂度意识建立起来。',
      items: [
        { id: 1, slug: 'two-sum', title: '两数之和', diff: 1, point: '枚举与哈希', hint: '暴力 O(n²) 能过；用哈希表存「值 → 下标」可做到 O(n)。' },
        { id: 53, slug: 'maximum-subarray', title: '最大子数组和', diff: 2, point: 'Kadane 动态规划', hint: '`cur = max(a[i], cur + a[i])`，同时维护全局最大值。' },
        { id: 121, slug: 'best-time-to-buy-and-sell-stock', title: '买卖股票的最佳时机', diff: 1, point: '一次遍历维护最小值', hint: '边扫边记录历史最低价，用当前价减最低价更新答案。' },
        { id: 122, slug: 'best-time-to-buy-and-sell-stock-ii', title: '买卖股票的最佳时机 II', diff: 2, point: '贪心', hint: '只要今天比昨天高就累加差值，等价于抓住所有上升段。' },
        { id: 70, slug: 'climbing-stairs', title: '爬楼梯', diff: 1, point: '递推', hint: '`f(n) = f(n-1) + f(n-2)`，滚动变量 O(1) 空间。' },
        { id: 509, slug: 'fibonacci-number', title: '斐波那契数', diff: 1, point: '递推与递归', hint: '朴素递归 O(2ⁿ) 会超时，改用迭代。' },
        { id: 50, slug: 'powx-n', title: 'Pow(x, n)', diff: 2, point: '快速幂与边界', hint: '指数为负先转 long long，`n = INT_MIN` 直接取负会溢出。' },
        { id: 136, slug: 'single-number', title: '只出现一次的数字', diff: 1, point: '异或性质', hint: '`a ^ a = 0`、`a ^ 0 = a`，全部异或。' }
      ]
    },
    {
      ch: 2, note: '顺序表、链表、栈与队列的基本操作：双指针、原地修改、虚拟头结点是高频技巧。',
      items: [
        { id: 26, slug: 'remove-duplicates-from-sorted-array', title: '删除有序数组中的重复项', diff: 1, point: '快慢指针', hint: '慢指针指向已去重末尾，快指针扫描，不同则写入。' },
        { id: 27, slug: 'remove-element', title: '移除元素', diff: 1, point: '快慢指针', hint: '把不等于 val 的元素依次写到前面，返回新长度。' },
        { id: 88, slug: 'merge-sorted-array', title: '合并两个有序数组', diff: 1, point: '逆向双指针', hint: '从 nums1 末尾向前填，避免覆盖未处理元素。' },
        { id: 283, slug: 'move-zeroes', title: '移动零', diff: 1, point: '双指针原地交换', hint: '慢指针指向下一个非零位置，遇非零就交换。' },
        { id: 206, slug: 'reverse-linked-list', title: '反转链表', diff: 1, point: '三指针迭代', hint: '`pre`、`cur`、`nxt`，先存后继再改指针。' },
        { id: 92, slug: 'reverse-linked-list-ii', title: '反转链表 II', diff: 2, point: '虚拟头结点 + 局部反转', hint: '找到 left 前驱，反转 [left, right] 后再接回。' },
        { id: 141, slug: 'linked-list-cycle', title: '环形链表', diff: 1, point: '快慢指针', hint: '快指针每次走两步，相遇则有环。' },
        { id: 142, slug: 'linked-list-cycle-ii', title: '环形链表 II', diff: 2, point: '快慢指针 + 数学推导', hint: '相遇后一个指针回头结点，两指针同步走再次相遇即入口。' },
        { id: 20, slug: 'valid-parentheses', title: '有效的括号', diff: 1, point: '栈', hint: '左括号入栈，右括号与栈顶匹配；最后栈空才合法。' },
        { id: 232, slug: 'implement-queue-using-stacks', title: '用栈实现队列', diff: 1, point: '双栈', hint: '入队进 in 栈；出队时若 out 空，把 in 全部倒入 out。' },
        { id: 225, slug: 'implement-stack-using-queues', title: '用队列实现栈', diff: 1, point: '队列模拟栈', hint: '入栈后把队列前面 size−1 个元素移到队尾。' },
        { id: 28, slug: 'find-the-index-of-the-first-occurrence-in-a-string', title: '找出字符串中第一个匹配项的下标', diff: 1, point: 'KMP', hint: '先求 next 数组，失配时 j 回退，主串指针不回退。' },
        { id: 239, slug: 'sliding-window-maximum', title: '滑动窗口最大值', diff: 3, point: '单调队列', hint: '用双端队列维护窗口内下标，值单调递减，队头即最大值。' }
      ]
    },
    {
      ch: 3, note: '树是递归定义的：遍历、重构、深度、路径和公共祖先，几乎所有题都能用「递归处理左右子树」解决。',
      items: [
        { id: 94, slug: 'binary-tree-inorder-traversal', title: '二叉树的中序遍历', diff: 1, point: '递归 / 栈', hint: '递归按左—根—右；迭代用栈模拟。' },
        { id: 102, slug: 'binary-tree-level-order-traversal', title: '二叉树的层序遍历', diff: 2, point: '队列 BFS', hint: '每轮记录当前队列大小，一次处理一整层。' },
        { id: 104, slug: 'maximum-depth-of-binary-tree', title: '二叉树的最大深度', diff: 1, point: '递归', hint: '`1 + max(depth(left), depth(right))`。' },
        { id: 105, slug: 'construct-binary-tree-from-preorder-and-inorder-traversal', title: '从前序与中序遍历序列构造二叉树', diff: 2, point: '先序 + 中序重构', hint: '先序首元素为根，在中序中定位后递归划分左右子树。' },
        { id: 236, slug: 'lowest-common-ancestor-of-a-binary-tree', title: '二叉树的最近公共祖先', diff: 2, point: '后序递归', hint: '左右子树分别返回找到的结点；左右都非空则当前结点为答案。' },
        { id: 543, slug: 'diameter-of-binary-tree', title: '二叉树的直径', diff: 1, point: '后序求高度', hint: '边数 = 左子树高度 + 右子树高度，递归返回单侧最大高度。' },
        { id: 199, slug: 'binary-tree-right-side-view', title: '二叉树的右视图', diff: 2, point: 'BFS 层序', hint: '每层最后一个结点就是右视图看到的结点。' },
        { id: 208, slug: 'implement-trie-prefix-tree', title: '实现 Trie (前缀树)', diff: 2, point: '字典树', hint: '每个结点 26 个孩子指针 + 结束标记。' },
        { id: 297, slug: 'serialize-and-deserialize-binary-tree', title: '二叉树的序列化与反序列化', diff: 3, point: '先序遍历 + 空标记', hint: '先序输出并用特殊符号表示空结点，反序列化按同样顺序递归建树。' },
        { id: 124, slug: 'binary-tree-maximum-path-sum', title: '二叉树中的最大路径和', diff: 3, point: '树形 DP', hint: '递归返回单侧最大贡献（负数取 0），用「左 + 根 + 右」更新答案。' }
      ]
    },
    {
      ch: 4, note: '图的遍历、拓扑排序、最短路与最小生成树：先把邻接表建图写熟，再套模板。',
      items: [
        { id: 200, slug: 'number-of-islands', title: '岛屿数量', diff: 2, point: 'DFS / BFS 连通块', hint: '遇到 1 就计数并淹没整块。' },
        { id: 207, slug: 'course-schedule', title: '课程表', diff: 2, point: '拓扑排序判环', hint: 'Kahn 算法输出顶点数小于 n 则有环。' },
        { id: 210, slug: 'course-schedule-ii', title: '课程表 II', diff: 2, point: '拓扑排序求序列', hint: '在判环基础上直接返回出队顺序。' },
        { id: 547, slug: 'number-of-provinces', title: '省份数量', diff: 2, point: '连通分量 / 并查集', hint: '邻接矩阵 DFS 计数，或并查集合并后统计根个数。' },
        { id: 743, slug: 'network-delay-time', title: '网络延迟时间', diff: 2, point: 'Dijkstra', hint: '从 k 出发求单源最短路，答案是所有最短路的最大值。' },
        { id: 1584, slug: 'min-cost-to-connect-all-points', title: '连接所有点的最小费用', diff: 2, point: 'Prim / Kruskal', hint: '完全图边权为曼哈顿距离，Prim O(n²) 即可。' },
        { id: 785, slug: 'is-graph-bipartite', title: '判断二分图', diff: 2, point: 'BFS / DFS 染色', hint: '相邻顶点染不同颜色，冲突则不是二分图。' },
        { id: 133, slug: 'clone-graph', title: '克隆图', diff: 2, point: 'DFS / BFS + 哈希表', hint: '用哈希表记录「原结点 → 克隆结点」，递归克隆邻居。' },
        { id: 994, slug: 'rotting-oranges', title: '腐烂的橘子', diff: 2, point: '多源 BFS', hint: '所有腐烂橘子同时入队，按层扩展，最后检查是否还有新鲜橘子。' }
      ]
    },
    {
      ch: 5, note: '二分查找、二叉搜索树与边界处理：先想清楚「查找什么、区间怎么收缩」。',
      items: [
        { id: 704, slug: 'binary-search', title: '二分查找', diff: 1, point: '二分模板', hint: '`while (l <= r)`，注意 mid 防溢出与边界收缩。' },
        { id: 35, slug: 'search-insert-position', title: '搜索插入位置', diff: 1, point: '二分下界', hint: '找第一个 ≥ target 的位置，返回 l。' },
        { id: 34, slug: 'find-first-and-last-position-of-element-in-sorted-array', title: '在排序数组中查找元素的第一个和最后一个位置', diff: 2, point: '二分左右边界', hint: '分别写「第一个 ≥ x」和「第一个 > x」两个二分。' },
        { id: 33, slug: 'search-in-rotated-sorted-array', title: '搜索旋转排序数组', diff: 2, point: '二分 + 区间有序性判断', hint: '每次判断哪一半有序，再决定 target 是否落在有序半边。' },
        { id: 69, slug: 'sqrtx', title: 'x 的平方根', diff: 1, point: '二分答案', hint: '二分 [0, x]，用 `mid <= x / mid` 防止乘法溢出。' },
        { id: 162, slug: 'find-peak-element', title: '寻找峰值', diff: 2, point: '二分斜率', hint: '`nums[mid] < nums[mid+1]` 则峰值在右侧，否则在左侧。' },
        { id: 278, slug: 'first-bad-version', title: '第一个错误的版本', diff: 1, point: '二分下界', hint: '找第一个 isBadVersion 为真的版本，注意 mid 计算溢出。' },
        { id: 108, slug: 'convert-sorted-array-to-binary-search-tree', title: '将有序数组转换为二叉搜索树', diff: 1, point: '二分 + 递归建树', hint: '取中点作根，左右区间递归建左右子树，自然平衡。' }
      ]
    },
    {
      ch: 6, note: '排序算法与排序思想的应用：手写快排 / 归并 / 堆，以及用排序或堆解决 Top K、逆序对、区间问题。',
      items: [
        { id: 912, slug: 'sort-an-array', title: '排序数组', diff: 2, point: '手写快排 / 归并 / 堆', hint: '快排注意基准选择与最坏情况；归并稳定 O(n log n)。' },
        { id: 215, slug: 'kth-largest-element-in-an-array', title: '数组中的第K个最大元素', diff: 2, point: '快速选择 / 小顶堆', hint: '快速选择平均 O(n)；或用大小为 k 的小顶堆 O(n log k)。' },
        { id: 347, slug: 'top-k-frequent-elements', title: '前 K 个高频元素', diff: 2, point: '哈希 + 堆 / 桶排序', hint: '统计频率后用大小为 k 的小顶堆，或按频率桶排序。' },
        { id: 75, slug: 'sort-colors', title: '颜色分类', diff: 2, point: '三指针分区（荷兰国旗）', hint: '维护 0 区、2 区边界，一次遍历完成。' },
        { id: 148, slug: 'sort-list', title: '排序链表', diff: 2, point: '归并排序（链表）', hint: '快慢指针找中点，递归排序两半后合并。' },
        { id: 56, slug: 'merge-intervals', title: '合并区间', diff: 2, point: '排序 + 贪心', hint: '按左端点排序，依次合并有重叠的区间。' },
        { id: 493, slug: 'reverse-pairs', title: '翻转对', diff: 3, point: '归并排序计数', hint: '在归并合并前统计左右两半之间满足 `a[i] > 2 * a[j]` 的对数。' },
        { id: 315, slug: 'count-of-smaller-numbers-after-self', title: '计算右侧小于当前元素的个数', diff: 3, point: '归并排序 / 树状数组', hint: '归并时记录每个元素右侧比它小的个数，注意随元素下标记录答案。' },
        { id: 179, slug: 'largest-number', title: '最大数', diff: 2, point: '自定义排序', hint: '比较 `a+b` 与 `b+a` 的字典序决定 a、b 的先后；全 0 特判。' }
      ]
    }
  ]
};
