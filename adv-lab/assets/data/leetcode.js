/* 配套 LeetCode 题单（中文站 leetcode.cn），按本站十一章分组
   diff: 1 简单 / 2 中等 / 3 困难；id 为页面显示的题号；slug 与 leetcode.cn/problems/<slug>/ 一致 */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.leetcode = {
  chapters: [
    {
      ch: 1, note: 'LeetCode 的 C 题就是一个个最小的 C 程序：函数定义、参数与返回值。先把这 6 道热身题写顺。',
      items: [
        { id: 2235, slug: 'add-two-integers', title: '两整数相加', diff: 1, point: '函数定义与返回值', hint: '定义 `int sum(int num1, int num2)`，最基础的热身。' },
        { id: 2413, slug: 'smallest-even-multiple', title: '最小偶倍数', diff: 1, point: '函数与条件表达式', hint: '返回 `n % 2 == 0 ? n : 2 * n`。' },
        { id: 2469, slug: 'convert-the-temperature', title: '温度转换', diff: 1, point: '返回数组（指针）', hint: '返回 `double*`，需要 malloc 或静态数组，并写 `*returnSize = 2`。' },
        { id: 2011, slug: 'final-value-of-variable-after-performing-operations', title: '执行操作后的变量值', diff: 1, point: '字符串遍历与分支', hint: '统计 `"++X"` / `"X++"` 的出现次数。' },
        { id: 1929, slug: 'concatenation-of-array', title: '数组串联', diff: 1, point: '数组与返回长度', hint: '`ans[i] = ans[i + n] = nums[i]`，注意 `*returnSize` 的写法。' },
        { id: 1662, slug: 'check-if-two-string-arrays-are-equivalent', title: '检查两个字符串数组是否相等', diff: 1, point: '字符数组比较', hint: '逐字符比较两个数组拼接后的结果，不要真的拼出大字符串。' }
      ]
    },
    {
      ch: 2, note: '整数溢出、位运算、快速幂、大数——LeetCode 的 C 题会逼你正面处理 `INT_MIN` 与 `long long`。',
      items: [
        { id: 7, slug: 'reverse-integer', title: '整数反转', diff: 2, point: '整数溢出边界', hint: '反转后超出 int 范围返回 0；`INT_MIN` 直接取负会溢出，先转 long long。' },
        { id: 9, slug: 'palindrome-number', title: '回文数', diff: 1, point: '整数取位', hint: '反转一半数字即可，负数与末尾为 0 的非零数直接返回 false。' },
        { id: 136, slug: 'single-number', title: '只出现一次的数字', diff: 1, point: '异或性质', hint: '`a ^ a = 0`、`a ^ 0 = a`，全部异或。' },
        { id: 191, slug: 'number-of-1-bits', title: '位1的个数', diff: 1, point: '位运算 `n & (n-1)`', hint: '循环清除最低位 1；输入按无符号处理。' },
        { id: 231, slug: 'power-of-two', title: '2 的幂', diff: 1, point: '`n & (n-1)`', hint: '正整数且 `(n & (n - 1)) == 0`。' },
        { id: 338, slug: 'counting-bits', title: '比特位计数', diff: 1, point: '位运算 + 递推', hint: '`dp[i] = dp[i >> 1] + (i & 1)` 或 `dp[i & (i - 1)] + 1`。' },
        { id: 461, slug: 'hamming-distance', title: '汉明距离', diff: 1, point: '异或 + 统计 1', hint: '`x ^ y` 后数 1 的个数。' },
        { id: 50, slug: 'powx-n', title: 'Pow(x, n)', diff: 2, point: '快速幂与 INT_MIN', hint: '指数为负时 `-n` 会溢出（`n = INT_MIN`），先把指数转成 long long。' },
        { id: 29, slug: 'divide-two-integers', title: '两数相除', diff: 2, point: '位运算 + 边界', hint: '不允许乘除取模：用移位倍增；`INT_MIN / -1` 溢出要单独处理。' },
        { id: 371, slug: 'sum-of-two-integers', title: '两整数之和', diff: 2, point: '位运算加法', hint: '`a ^ b` 与 `(a & b) << 1` 循环；C 里有符号左移溢出是 UB，转成 unsigned 再移。' },
        { id: 43, slug: 'multiply-strings', title: '字符串相乘', diff: 2, point: '大数乘法与进位', hint: '用 int 数组存每一位的乘积（长度 m+n），从后往前统一处理进位。' },
        { id: 172, slug: 'factorial-trailing-zeroes', title: '阶乘后的零', diff: 2, point: '数学 + 溢出', hint: '统计因子 5 的个数：`n/5 + n/25 + …`，不要真的算阶乘。' },
        { id: 204, slug: 'count-primes', title: '计数质数', diff: 2, point: '埃氏筛', hint: '用 `bool` 数组筛掉合数；`i * i` 用 long long 防溢出。' }
      ]
    },
    {
      ch: 3, note: '循环、累加、条件计数——把 `for`、`while`、`if` 写顺手的入门题。',
      items: [
        { id: 1480, slug: 'running-sum-of-1d-array', title: '一维数组的动态和', diff: 1, point: '循环累加', hint: '`nums[i] += nums[i - 1]`，注意 `*returnSize`。' },
        { id: 1470, slug: 'shuffle-the-array', title: '重新排列数组', diff: 1, point: '双指针循环', hint: '`res[2i] = nums[i]`、`res[2i+1] = nums[i + n]`。' },
        { id: 1512, slug: 'number-of-good-pairs', title: '好数对的数目', diff: 1, point: '双重循环', hint: '`O(n²)` 枚举，或用计数数组做到 `O(n)`。' },
        { id: 1732, slug: 'find-the-highest-altitude', title: '找到最高海拔', diff: 1, point: '循环累加最值', hint: '维护当前海拔与最大海拔。' },
        { id: 1920, slug: 'build-array-from-permutation', title: '基于排列构建数组', diff: 1, point: '循环与下标', hint: '`ans[i] = nums[nums[i]]`。' },
        { id: 2114, slug: 'maximum-number-of-words-found-in-sentences', title: '句子中的最多单词数', diff: 1, point: '字符遍历计数', hint: '数空格数 + 1，取最大值。' }
      ]
    },
    {
      ch: 4, note: '分支与查表——罗马数字、Fizz Buzz 这类题是 `switch` 与条件判断的练兵场。',
      items: [
        { id: 13, slug: 'roman-to-integer', title: '罗马数字转整数', diff: 1, point: '分支 / 查表', hint: '前一个字符比当前小则减去，否则加上；可用 `switch` 或查找表。' },
        { id: 412, slug: 'fizz-buzz', title: 'Fizz Buzz', diff: 1, point: '多分支', hint: '先判断 15 的倍数，再判断 3 和 5。' },
        { id: 2427, slug: 'number-of-common-factors', title: '公因子的数目', diff: 1, point: '循环 + 条件', hint: '枚举 `1..min(a, b)`，或枚举因子对到 `sqrt`。' },
        { id: 2535, slug: 'difference-between-element-sum-and-digit-sum-of-an-array', title: '数组元素和与数字和的绝对差', diff: 1, point: '循环取位', hint: '同时累加元素和与各位数字和。' },
        { id: 1502, slug: 'can-make-arithmetic-progression-from-sequence', title: '判断能否形成等差数列', diff: 1, point: '排序 + 条件', hint: '`qsort` 后检查相邻差是否相等。' },
        { id: 2236, slug: 'root-equals-sum-of-children', title: '判断根结点是否等于子结点之和', diff: 1, point: '结构体成员访问', hint: '题目已给 `struct TreeNode`，直接访问 `val`。' },
        { id: 12, slug: 'integer-to-roman', title: '整数转罗马数字', diff: 2, point: '查表 + 循环分支', hint: '从大到小枚举 13 个「值-符号」对，循环减去。' }
      ]
    },
    {
      ch: 5, note: '数位循环、递推、二分——`while` 与 `for` 的边界控制。',
      items: [
        { id: 509, slug: 'fibonacci-number', title: '斐波那契数', diff: 1, point: '递推循环', hint: '滚动两个变量，`O(n)` 时间 `O(1)` 空间。' },
        { id: 70, slug: 'climbing-stairs', title: '爬楼梯', diff: 1, point: '递推', hint: '与斐波那契同构。' },
        { id: 202, slug: 'happy-number', title: '快乐数', diff: 1, point: 'while + 数位平方和', hint: '用快慢指针或记录出现过的数判断是否进入循环。' },
        { id: 258, slug: 'add-digits', title: '各位相加', diff: 1, point: '数位循环', hint: '循环求各位和直到一位数；数学解 `(n - 1) % 9 + 1`。' },
        { id: 728, slug: 'self-dividing-numbers', title: '自除数', diff: 1, point: '循环 + 取模', hint: '逐位判断，含 0 的直接不是。' },
        { id: 1342, slug: 'number-of-steps-to-reduce-a-number-to-zero', title: '将数字变成 0 的操作次数', diff: 1, point: 'while 循环', hint: '偶数除 2、奇数减 1，统计步数。' },
        { id: 1486, slug: 'xor-operation-in-an-array', title: '数组异或操作', diff: 1, point: '循环异或', hint: '`nums[i] = start + 2 * i`，逐个异或。' },
        { id: 69, slug: 'sqrtx', title: 'x 的平方根', diff: 1, point: '二分查找', hint: '二分 `[0, x]`，`mid * mid` 用 long long 防溢出。' },
        { id: 32, slug: 'longest-valid-parentheses', title: '最长有效括号', diff: 3, point: '栈 / 计数', hint: '用栈存下标（先压 -1），或正反两次计数。' },
        { id: 154, slug: 'find-minimum-in-rotated-sorted-array-ii', title: '寻找旋转排序数组中的最小值 II', diff: 3, point: '二分 + 重复元素', hint: '`nums[mid] == nums[high]` 时 `high--`，其余与 153 相同。' }
      ]
    },
    {
      ch: 6, note: '双指针、滑动窗口、二分——C 语言数组与指针的主战场，全部要求原地或 `O(n)`。',
      items: [
        { id: 26, slug: 'remove-duplicates-from-sorted-array', title: '删除有序数组中的重复项', diff: 1, point: '双指针（原地）', hint: '慢指针写、快指针读，返回新长度。' },
        { id: 27, slug: 'remove-element', title: '移除元素', diff: 1, point: '双指针（原地）', hint: '不等于 val 就写到慢指针位置。' },
        { id: 88, slug: 'merge-sorted-array', title: '合并两个有序数组', diff: 1, point: '逆向双指针', hint: '从尾部开始比较，避免覆盖 nums1 的前部。' },
        { id: 283, slug: 'move-zeroes', title: '移动零', diff: 1, point: '双指针', hint: '非零元素前移，末尾补零。' },
        { id: 344, slug: 'reverse-string', title: '反转字符串', diff: 1, point: '双指针交换', hint: '与本站 9-16 的 `reverse` 同款。' },
        { id: 125, slug: 'valid-palindrome', title: '验证回文串', diff: 1, point: '双指针 + 字符判断', hint: '跳过非字母数字，统一转小写比较。' },
        { id: 14, slug: 'longest-common-prefix', title: '最长公共前缀', diff: 1, point: '逐列扫描', hint: '以第一个字符串为基准逐列比较。' },
        { id: 28, slug: 'find-the-index-of-the-first-occurrence-in-a-string', title: '找出字符串中第一个匹配项的下标', diff: 1, point: '字符串匹配', hint: '暴力 `O(mn)` 能过；进阶写 KMP。' },
        { id: 15, slug: '3sum', title: '三数之和', diff: 2, point: '排序 + 双指针', hint: '先排序，固定一个数后双指针；注意三个位置的去重。' },
        { id: 11, slug: 'container-with-most-water', title: '盛最多水的容器', diff: 2, point: '双指针贪心', hint: '每次移动较短的一边。' },
        { id: 42, slug: 'trapping-rain-water', title: '接雨水', diff: 3, point: '双指针 / 单调栈', hint: '每个位置的水量 = `min(左最大, 右最大) - 高度`。' },
        { id: 4, slug: 'median-of-two-sorted-arrays', title: '寻找两个正序数组的中位数', diff: 3, point: '二分第 k 小', hint: '在较短数组上二分划分，注意左右边界与越界处理。' },
        { id: 239, slug: 'sliding-window-maximum', title: '滑动窗口最大值', diff: 3, point: '单调队列', hint: '用数组模拟双端队列存下标，队头是窗口最大值。' },
        { id: 41, slug: 'first-missing-positive', title: '缺失的第一个正数', diff: 3, point: '原地哈希', hint: '把值 x 放到下标 x-1 处，再找第一个不匹配的位置。' }
      ]
    },
    {
      ch: 7, note: '递归、回溯——函数调用栈与终止条件是这一章的全部。',
      items: [
        { id: 326, slug: 'power-of-three', title: '3 的幂', diff: 1, point: '递归 / 循环', hint: '`n <= 0` 返回 false，不断除 3 直到不能整除。' },
        { id: 342, slug: 'power-of-four', title: '4 的幂', diff: 1, point: '递归 / 位运算', hint: '`n > 0 && (n & (n - 1)) == 0 && (n & 0x55555555) != 0`。' },
        { id: 779, slug: 'k-th-symbol-in-grammar', title: '第 K 个语法符号', diff: 2, point: '递归', hint: '第 k 个符号等于上一行第 `(k + 1) / 2` 个符号；k 为偶数时取反。' },
        { id: '面试题 08.06', slug: 'hanota-lcci', title: '汉诺塔问题', diff: 1, point: '递归经典', hint: '先把 n-1 个移到辅助柱，再移最大盘，再递归移过去。' },
        { id: 51, slug: 'n-queens', title: 'N 皇后', diff: 3, point: '回溯递归', hint: '逐行放置，用三个数组标记列与两条对角线。' },
        { id: 37, slug: 'sudoku-solver', title: '解数独', diff: 3, point: '回溯 + 剪枝', hint: '按行填数，检查行/列/九宫格；找到解立即 `return true` 逐层退出。' }
      ]
    },
    {
      ch: 8, note: 'LeetCode 没有宏题。这一组用位运算与常量表达式热身，对应宏展开、位掩码与预处理常量。',
      items: [
        { id: 762, slug: 'prime-number-of-set-bits-in-binary-representation', title: '二进制表示中质数个计算置位', diff: 1, point: '位运算 + 质数表', hint: '统计区间内每个数 1 的个数，查质数表（最多 19 位）。' },
        { id: 868, slug: 'binary-gap', title: '二进制间距', diff: 1, point: '位运算', hint: '记录上一个 1 的位置，取最大间隔。' },
        { id: 1009, slug: 'complement-of-base-10-integer', title: '十进制整数的反码', diff: 1, point: '位运算', hint: '构造与 n 位数相同的全 1 掩码再异或。' },
        { id: 1356, slug: 'sort-integers-by-the-number-of-1-bits', title: '根据数字二进制下 1 的数目排序', diff: 1, point: '位运算 + 排序', hint: '`qsort` 比较函数先比 popcount 再比值。' },
        { id: 137, slug: 'single-number-ii', title: '只出现一次的数字 II', diff: 2, point: '位计数', hint: '对每一位统计 1 的个数取模 3。' },
        { id: 260, slug: 'single-number-iii', title: '只出现一次的数字 III', diff: 2, point: '异或分组', hint: '全部异或得到 `a ^ b`，取最低位 1 把数组分成两组。' },
        { id: 89, slug: 'gray-code', title: '格雷编码', diff: 2, point: '位运算规律', hint: '第 i 个编码 = `i ^ (i >> 1)`。' },
        { id: 1689, slug: 'partitioning-into-minimum-number-of-deci-binary-numbers', title: '十-二进制数的最少数目', diff: 2, point: '数位拆分', hint: '答案等于十进制表示中的最大数字。' }
      ]
    },
    {
      ch: 9, note: '链表是 C 指针的试金石——`->`、二级指针、快慢指针、哑结点。',
      items: [
        { id: 206, slug: 'reverse-linked-list', title: '反转链表', diff: 1, point: '三指针迭代', hint: '`prev`、`cur`、`next` 逐个改指向。' },
        { id: 83, slug: 'remove-duplicates-from-sorted-list', title: '删除排序链表中的重复元素', diff: 1, point: '指针遍历', hint: '相邻相等则跳过。' },
        { id: 141, slug: 'linked-list-cycle', title: '环形链表', diff: 1, point: '快慢指针', hint: '快指针每次两步，相遇即有环。' },
        { id: 160, slug: 'intersection-of-two-linked-lists', title: '相交链表', diff: 1, point: '双指针', hint: '两个指针走完各自再走对方的链，最终相遇。' },
        { id: 876, slug: 'middle-of-the-linked-list', title: '链表的中间结点', diff: 1, point: '快慢指针', hint: '快指针到末尾时慢指针在中间。' },
        { id: 21, slug: 'merge-two-sorted-lists', title: '合并两个有序链表', diff: 1, point: '哑结点 + 指针', hint: '用哨兵节点简化头插。' },
        { id: 19, slug: 'remove-nth-node-from-end-of-list', title: '删除链表的倒数第 N 个结点', diff: 2, point: '双指针', hint: '快指针先走 n 步，再一起走到末尾。' },
        { id: 24, slug: 'swap-nodes-in-pairs', title: '两两交换链表中的节点', diff: 2, point: '指针重连 / 递归', hint: '注意保存后继，画图理清三条指针。' },
        { id: 92, slug: 'reverse-linked-list-ii', title: '反转链表 II', diff: 2, point: '局部反转', hint: '找到 left 的前驱，反转区间后接回。' },
        { id: 142, slug: 'linked-list-cycle-ii', title: '环形链表 II', diff: 2, point: '快慢指针 + 数学', hint: '相遇后一个从头走、一个从相遇点走，再次相遇即入口。' },
        { id: 2, slug: 'add-two-numbers', title: '两数相加', diff: 2, point: '链表 + 进位', hint: '同时遍历两条链表，处理进位与长度差。' },
        { id: 138, slug: 'copy-list-with-random-pointer', title: '复制带随机指针的链表', diff: 2, point: '指针复制 / 哈希', hint: '先复制节点接在原节点后，再拆开；或用哈希表。' },
        { id: 25, slug: 'reverse-nodes-in-k-group', title: 'K 个一组翻转链表', diff: 3, point: '分组反转', hint: '先判断剩余长度是否够 k，再反转该组并接回。' },
        { id: 23, slug: 'merge-k-sorted-lists', title: '合并 K 个升序链表', diff: 3, point: '分治合并 / 堆', hint: '两两分治合并，或维护最小堆。' }
      ]
    },
    {
      ch: 10, note: '用 `struct` 设计数据结构——把成员、指针与状态封装进结构体。',
      items: [
        { id: 225, slug: 'implement-stack-using-queues', title: '用队列实现栈', diff: 1, point: '结构体封装', hint: '两个队列，入栈后把前面的元素搬到另一个队列。' },
        { id: 232, slug: 'implement-queue-using-stacks', title: '用栈实现队列', diff: 1, point: '结构体封装', hint: '两个栈，一个入、一个出。' },
        { id: 933, slug: 'number-of-recent-calls', title: '最近的请求次数', diff: 1, point: '结构体 + 数组队列', hint: '存下所有请求时间，队头出队。' },
        { id: 1603, slug: 'design-parking-system', title: '设计停车系统', diff: 1, point: '结构体 + 数组', hint: '三个计数器。' },
        { id: 707, slug: 'design-linked-list', title: '设计链表', diff: 2, point: '结构体 + 指针', hint: '哑结点 + 维护 `size`，注意下标边界。' },
        { id: 155, slug: 'min-stack', title: '最小栈', diff: 2, point: '结构体 + 辅助栈', hint: '额外维护一个最小栈，或每个节点记录当前最小值。' },
        { id: 1472, slug: 'design-browser-history', title: '设计浏览器历史记录', diff: 2, point: '结构体 + 数组', hint: '用数组模拟历史记录与当前位置，前进时截断后面的记录。' },
        { id: 146, slug: 'lru-cache', title: 'LRU 缓存', diff: 2, point: '哈希 + 双向链表', hint: '哈希表存节点指针，双向链表维护最近使用顺序；C 语言需自己写哈希表。' },
        { id: 460, slug: 'lfu-cache', title: 'LFU 缓存', diff: 3, point: '频次桶 + 双向链表', hint: '每个频次一条双向链表，维护最小频次。' },
        { id: 295, slug: 'find-median-from-data-stream', title: '数据流的中位数', diff: 3, point: '大顶堆 + 小顶堆', hint: '两个堆保持大小差不超过 1，手写堆。' }
      ]
    },
    {
      ch: 11, note: 'LeetCode 不考文件 I/O。这一组练字符串解析、路径处理与模拟——文件读入之后做的正是这些事。',
      items: [
        { id: 1108, slug: 'defanging-an-ip-address', title: 'IP 地址无效化', diff: 1, point: '字符替换', hint: '把 `.` 替换成 `[.]`。' },
        { id: 709, slug: 'to-lower-case', title: '转换成小写字母', diff: 1, point: '字符 ASCII', hint: '大写字母加 32。' },
        { id: 1047, slug: 'remove-all-adjacent-duplicates-in-string', title: '删除字符串中的所有相邻重复项', diff: 1, point: '栈 / 双指针', hint: '用结果数组当栈，栈顶相同就弹出。' },
        { id: 557, slug: 'reverse-words-in-a-string-iii', title: '反转字符串中的单词 III', diff: 1, point: '双指针分段反转', hint: '按空格切分，每段内部反转。' },
        { id: 415, slug: 'add-strings', title: '字符串相加', diff: 1, point: '大数加法', hint: '从末尾逐位相加，处理进位。' },
        { id: 67, slug: 'add-binary', title: '二进制求和', diff: 2, point: '大数加法', hint: '同 415，进位基数为 2。' },
        { id: 8, slug: 'string-to-integer-atoi', title: '字符串转换整数 (atoi)', diff: 2, point: '解析与边界', hint: '跳过空白、符号、溢出截断，细节极多，逐条对照题意。' },
        { id: 71, slug: 'simplify-path', title: '简化路径', diff: 2, point: '路径解析 / 栈', hint: '按 `/` 切分，处理 `.` 与 `..`，用栈拼接。' },
        { id: 68, slug: 'text-justification', title: '文本左右对齐', diff: 3, point: '字符串模拟', hint: '贪心分组，计算空格分配，最后一行左对齐。' },
        { id: 273, slug: 'integer-to-english-words', title: '整数转换英文表示', diff: 3, point: '分段模拟', hint: '按三位一组处理，`Billion / Million / Thousand`。' },
        { id: 224, slug: 'basic-calculator', title: '基本计算器', diff: 3, point: '栈 + 符号', hint: '处理括号、空格与一元负号，用栈保存括号前的符号与结果。' }
      ]
    },
    {
      ch: 12, note: '类与对象：设计类、封装迭代器与树结构，把构造函数、成员函数与访问控制用起来。',
      items: [
        { id: 208, slug: 'implement-trie-prefix-tree', title: '实现 Trie (前缀树)', diff: 2, point: '类设计 / 字典树', hint: '每个结点存 26 个孩子指针和结束标记，insert / search / startsWith 三个成员函数。' },
        { id: 341, slug: 'flatten-nested-list-iterator', title: '扁平化嵌套列表迭代器', diff: 2, point: '类设计 / 迭代器', hint: '构造函数或 hasNext 时把嵌套元素展开到队列 / 栈中。' },
        { id: 173, slug: 'binary-search-tree-iterator', title: '二叉搜索树迭代器', diff: 2, point: '类设计 / 栈', hint: '提前把左链压栈，next 时弹出并压入右子树的左链，均摊 O(1)。' },
        { id: 284, slug: 'peeking-iterator', title: '窥视迭代器', diff: 2, point: '类设计 / 继承', hint: '在迭代器外再缓存一个「下一个元素」，peek 返回缓存，next 消耗缓存。' },
        { id: 116, slug: 'populating-next-right-pointers-in-each-node', title: '填充每个节点的下一个右侧节点指针', diff: 2, point: '类成员 / 层序', hint: '层序遍历记录每层前一个结点，或利用已建立的 next 指针做到 O(1) 空间。' }
      ]
    },
    {
      ch: 13, note: 'LeetCode 不直接考运算符重载，这一组用大数加法、分数运算与方程求解练「把运算封装成类 / 函数」的能力。',
      items: [
        { id: 445, slug: 'add-two-numbers-ii', title: '两数相加 II', diff: 2, point: '大数加法 / 链表', hint: '先用栈或反转链表，再从低位到高位相加并处理进位。' },
        { id: 592, slug: 'fraction-addition-and-subtraction', title: '分数加减运算', diff: 2, point: '分数运算 / 约分', hint: '解析每个分数，通分相加，最后用 gcd 约分并处理符号。' },
        { id: 640, slug: 'solve-the-equation', title: '求解方程', diff: 2, point: '表达式解析', hint: '把方程整理成 `ax = b` 的形式，按项解析系数与常数，注意 `x` 的系数和符号。' },
        { id: 166, slug: 'fraction-to-recurring-decimal', title: '分数到小数', diff: 2, point: '模拟除法 / 哈希', hint: '整数部分 + 余数循环，用哈希表记录余数出现的位置插入括号；负数与溢出单独处理。' }
      ]
    },
    {
      ch: 14, note: 'LeetCode 的树 / 图继承体系（如 Node 派生结构、多叉树）可用于练习基类指针与多态思维；重点在统一接口、按实际类型分派。',
      items: [
        { id: 102, slug: 'binary-tree-level-order-traversal', title: '二叉树的层序遍历', diff: 2, point: 'BFS 队列', hint: '每轮记录队列大小，一次处理一层。' },
        { id: 199, slug: 'binary-tree-right-side-view', title: '二叉树的右视图', diff: 2, point: 'BFS / DFS', hint: '每层最后一个结点，或先访问右子树的 DFS。' },
        { id: 429, slug: 'n-ary-tree-level-order-traversal', title: 'N 叉树的层序遍历', diff: 2, point: '多叉树 BFS', hint: '孩子数组依次入队，同样按层记录。' },
        { id: 589, slug: 'n-ary-tree-preorder-traversal', title: 'N 叉树的前序遍历', diff: 1, point: '递归 / 栈', hint: '先访问根，再按顺序递归每个孩子；迭代时逆序压栈。' },
        { id: 590, slug: 'n-ary-tree-postorder-traversal', title: 'N 叉树的后序遍历', diff: 1, point: '递归 / 栈', hint: '先递归孩子再访问根；迭代可用「根右左」逆序。' }
      ]
    },
    {
      ch: 15, note: 'STL 实战：用 map / set 去重计数、用 priority_queue 取 Top K、用栈与哈希解决经典问题。',
      items: [
        { id: 347, slug: 'top-k-frequent-elements', title: '前 K 个高频元素', diff: 2, point: 'unordered_map + priority_queue', hint: '哈希统计频率，再用大小为 k 的小顶堆（或桶排序）。' },
        { id: 692, slug: 'top-k-frequent-words', title: '前K个高频单词', diff: 2, point: 'map + priority_queue', hint: '频率相同时按字典序，比较器要同时处理频次与字符串。' },
        { id: 451, slug: 'sort-characters-by-frequency', title: '根据字符出现频率排序', diff: 2, point: '哈希 + 排序', hint: '统计频次后按频次降序重排，或用桶排序。' },
        { id: 49, slug: 'group-anagrams', title: '字母异位词分组', diff: 2, point: '哈希 + 字符串', hint: '把每个单词排序后的字符串作为 key，value 存原词列表。' },
        { id: 1, slug: 'two-sum', title: '两数之和', diff: 1, point: 'unordered_map', hint: '遍历时查 map 中是否存在 target − x，再把 x 存入。' },
        { id: 217, slug: 'contains-duplicate', title: '存在重复元素', diff: 1, point: 'unordered_set', hint: '插入失败即存在重复，或排序后比较相邻元素。' },
        { id: 242, slug: 'valid-anagram', title: '有效的字母异位词', diff: 1, point: '哈希计数', hint: '用数组或 map 统计字符频次，比较两者是否一致。' },
        { id: 20, slug: 'valid-parentheses', title: '有效的括号', diff: 1, point: 'stack', hint: '左括号入栈，右括号与栈顶匹配，最后栈空才合法。' },
        { id: 1046, slug: 'last-stone-weight', title: '最后一块石头的重量', diff: 1, point: 'priority_queue', hint: '大顶堆每次取两块最大的相减，非零差值放回堆中。' },
        { id: 703, slug: 'kth-largest-element-in-a-stream', title: '数据流中的第 K 大元素', diff: 1, point: 'priority_queue（小顶堆）', hint: '维护大小为 k 的小顶堆，堆顶即第 k 大。' },
        { id: 215, slug: 'kth-largest-element-in-an-array', title: '数组中的第K个最大元素', diff: 2, point: 'priority_queue / 快速选择', hint: '小顶堆 O(n log k)，或快速选择平均 O(n)。' }
      ]
    }
  ]
};
