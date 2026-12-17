/* 第 15 章 · 标准库的容器和迭代器（大纲十五） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 15,
  glyph: '15',
  hue: '#0f766e',
  title: 'STL 容器与迭代器',
  outlineNo: '十五',
  subtitle: 'STL · 序列容器 · 关联容器 · 容器适配器 · bitset',
  tagline: 'vector / list / deque、map / set、stack / queue / priority_queue、bitset 与迭代器失效',
  lead: 'STL 是 C++ 标准库的核心：容器负责存数据，迭代器负责遍历，算法负责操作。考试重点是比较不同容器的底层结构、时间复杂度与适用场景，以及正确使用迭代器和容器适配器。',
  exam: { note: '记住：vector/deque 支持随机访问，list 不支持；map/set 有序 O(log n)，unordered_* 无序平均 O(1)；priority_queue 默认大顶堆；stack/queue 是适配器，默认底层为 deque。' },
  outline: [
    'STL、容器、迭代器。',
    '序列容器。',
    '关联容器。',
    '容器适配器。',
    'bitset 类。'
  ],
  sections: [
    {
      id: 'seq', kicker: '序列容器', title: 'vector、list、deque 与 string',
      html: `
<p><strong>STL</strong>（Standard Template Library）由容器、迭代器、算法、函数对象、适配器组成。容器是类模板，迭代器是容器与算法之间的桥梁，行为类似指针。</p>
<div class="tbl"><table>
<thead><tr><th>容器</th><th>底层结构</th><th>随机访问</th><th>插入 / 删除</th><th>特点</th></tr></thead>
<tbody>
<tr><td class="mono">vector</td><td>动态数组</td><td>O(1)</td><td>尾部均摊 O(1)，中间 O(n)</td><td>连续存储、缓存友好；扩容可能使迭代器失效</td></tr>
<tr><td class="mono">deque</td><td>分段连续数组</td><td>O(1)</td><td>首尾 O(1)，中间 O(n)</td><td>双端队列；也用作 stack / queue 的默认底层</td></tr>
<tr><td class="mono">list</td><td>双向链表</td><td>不支持</td><td>已知位置 O(1)</td><td>插入删除不移动元素；额外指针空间</td></tr>
<tr><td class="mono">string</td><td>连续字符数组</td><td>O(1)</td><td>尾部均摊 O(1)</td><td>专用于字符序列</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>常用成员：</strong><code>push_back / pop_back / insert / erase / clear / size / empty / resize / reserve / front / back</code>。注意 <code>reserve(n)</code> 只预分配容量，不改变 size；<code>resize(n)</code> 才改变元素个数。<br><strong>迭代器失效：</strong>vector 插入 / 删除后，指向插入删除位置及其后的迭代器可能失效（扩容时全部失效）；list 插入不使迭代器失效，删除只使被删元素的迭代器失效。</div>`
    },
    {
      id: 'assoc', kicker: '关联容器', title: 'map、set 与无序容器',
      html: `
<div class="tbl"><table>
<thead><tr><th>容器</th><th>底层</th><th>元素</th><th>查找</th><th>是否有序</th></tr></thead>
<tbody>
<tr><td class="mono">map</td><td>红黑树</td><td>key → value，key 唯一</td><td>O(log n)</td><td>按 key 升序</td></tr>
<tr><td class="mono">set</td><td>红黑树</td><td>key 唯一</td><td>O(log n)</td><td>升序</td></tr>
<tr><td class="mono">multimap / multiset</td><td>红黑树</td><td>允许重复 key</td><td>O(log n)</td><td>有序</td></tr>
<tr><td class="mono">unordered_map / unordered_set</td><td>哈希表</td><td>唯一</td><td>平均 O(1)，最坏 O(n)</td><td>无序</td></tr>
</tbody></table></div>
<p><code>map</code> 用下标 <code>m[key]</code> 访问时，若 key 不存在会自动插入一个默认值元素；只想查找而不插入应用 <code>find</code> 或 <code>count</code>。<code>set</code> 的去重 + 有序特性常用于去重、排名、维护前驱后继。</p>`
    },
    {
      id: 'adapter', kicker: '适配器与 bitset', title: 'stack、queue、priority_queue 与 bitset',
      html: `
<p><strong>容器适配器</strong>不是独立的容器，而是基于其他容器提供受限接口：<code>stack</code>（后进先出）、<code>queue</code>（先进先出）、<code>priority_queue</code>（堆）。它们只暴露 top / push / pop 等少量操作，不能遍历。</p>
<div class="tbl"><table>
<thead><tr><th>适配器</th><th>默认底层容器</th><th>核心操作</th><th>备注</th></tr></thead>
<tbody>
<tr><td class="mono">stack</td><td>deque</td><td>push / pop / top / empty / size</td><td>只能访问栈顶</td></tr>
<tr><td class="mono">queue</td><td>deque</td><td>push / pop / front / back</td><td>队头出、队尾入</td></tr>
<tr><td class="mono">priority_queue</td><td>vector</td><td>push / pop / top</td><td>默认大顶堆；<code>priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt;</code> 为小顶堆</td></tr>
</tbody></table></div>
<p><strong>bitset&lt;N&gt;</strong>：固定长度 N 的二进制位集合，支持按位运算与统计：<code>count()</code> 返回 1 的个数，<code>test(i)</code> / <code>set(i)</code> / <code>reset(i)</code> / <code>flip()</code>，可用 <code>b[i]</code> 访问。适合状态压缩与位运算模拟。</p>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 2, point: 'list 与 vector 的选择',
      stem: '若程序需要频繁在序列中间位置插入和删除元素，且不需要随机访问，最合适的容器是：',
      opts: ['vector', 'list', 'string', 'bitset'],
      ans: 'B',
      why: '<code>list</code> 是双向链表，已知位置（迭代器）时插入删除只需改指针，O(1)，且不移动其他元素；缺点是不支持随机访问。vector 中间插入删除要移动后续元素 O(n)；string 用于字符；bitset 是定长位集合。'
    },
    {
      n: 2, type: 'single', diff: 3, point: 'vector 的迭代器失效',
      stem: '对 `vector<int> v` 调用 `push_back` 后，下列哪种情况可能发生？',
      opts: [
        '之前保存的所有迭代器一定仍然有效',
        '若发生扩容，之前保存的迭代器会失效',
        'vector 不支持迭代器',
        'push_back 会删除第一个元素'
      ],
      ans: 'B',
      why: 'vector 是连续存储，push_back 若超出容量会重新分配更大的连续空间并搬移元素，所有旧迭代器、指针、引用都会失效；未扩容时尾后迭代器也失效。list 的插入不会使已有迭代器失效。'
    },
    {
      n: 3, type: 'blank', diff: 4, point: 'sort 与 unique',
      stem: '写出下面程序的输出（输出元素之间用空格分隔）。',
      code: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main()\n{\n    vector<int> v{3, 1, 4, 1, 5};\n    sort(v.begin(), v.end());\n    v.erase(unique(v.begin(), v.end()), v.end());\n    for (int x : v) cout << x << " ";\n    return 0;\n}',
      expect: '1 3 4 5',
      ans: ['1 3 4 5'],
      accept: [['1 3 4 5']],
      why: '<code>sort</code> 排序得 1 1 3 4 5；<code>unique</code> 把相邻重复元素移到末尾并返回去重后尾部的迭代器（原数组变为 1 3 4 5 ?），再 <code>erase</code> 删除尾部多余元素，最后输出 <code>1 3 4 5</code>。去重前必须先排序，使相同元素相邻。'
    },
    {
      n: 4, type: 'single', diff: 4, point: 'map 与 unordered_map',
      stem: '若需要按关键字从小到大遍历元素，并且频繁按关键字查找，应选择的容器是：',
      opts: ['unordered_map', 'map', 'vector', 'queue'],
      ans: 'B',
      why: '<code>map</code> 基于红黑树，按 key 有序，查找 O(log n)，适合需要有序遍历的场景；<code>unordered_map</code> 基于哈希表，平均查找 O(1) 但遍历顺序无序。'
    },
    {
      n: 5, type: 'blank', diff: 4, point: 'map 的遍历顺序',
      stem: '写出下面程序的输出（元素之间用空格分隔）。',
      code: '#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nint main()\n{\n    map<string, int> m;\n    m["b"] = 2;\n    m["a"] = 1;\n    m["b"] += 3;\n    for (auto &p : m) cout << p.first << p.second << " ";\n    return 0;\n}',
      expect: 'a1 b5',
      ans: ['a1 b5'],
      accept: [['a1 b5']],
      why: '<code>map</code> 按键的升序存储，因此遍历顺序是 a、b 而不是插入顺序。b 先赋值为 2，再执行 <code>m["b"] += 3</code> 变为 5；a 为 1，输出 <code>a1 b5</code>。'
    },
    {
      n: 6, type: 'single', diff: 3, point: 'set 的特点',
      stem: '关于 `std::set<int>`，下列说法正确的是：',
      opts: [
        '元素可以重复，按插入顺序保存',
        '元素唯一，且按从小到大排序',
        '底层是哈希表，查找平均 O(1)',
        '支持通过下标 s[i] 随机访问元素'
      ],
      ans: 'B',
      why: '<code>set</code> 基于红黑树，元素唯一且有序（默认升序），查找 O(log n)；不支持下标访问（无序容器/关联容器没有 <code>operator[]</code>）。需要允许重复用 <code>multiset</code>，需要哈希平均 O(1) 用 <code>unordered_set</code>。'
    },
    {
      n: 7, type: 'single', diff: 4, point: 'priority_queue 的默认顺序',
      stem: '默认声明 `priority_queue<int> pq;` 后依次 push 3、1、4、2，则 `pq.top()` 的值是：',
      opts: ['1', '2', '3', '4'],
      ans: 'D',
      why: '<code>priority_queue</code> 默认使用 <code>vector</code> 作为底层容器、<code>less&lt;int&gt;</code> 作为比较器，是大顶堆，<code>top()</code> 返回最大元素 4。若要小顶堆需写 <code>priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt;</code>。'
    },
    {
      n: 8, type: 'single', diff: 3, point: '容器适配器',
      stem: '在 C++ STL 中，`stack`、`queue` 和 `priority_queue` 属于：',
      opts: ['序列容器', '关联容器', '容器适配器', '迭代器适配器'],
      ans: 'C',
      why: '它们不直接管理元素存储，而是在其他容器之上提供受限接口，属于<strong>容器适配器</strong>。stack 和 queue 默认基于 deque，priority_queue 默认基于 vector。'
    },
    {
      n: 9, type: 'blank', diff: 4, point: 'bitset 的位统计',
      stem: '写出下面程序的输出。',
      code: '#include <iostream>\n#include <bitset>\nusing namespace std;\n\nint main()\n{\n    bitset<8> b(13);\n    cout << b.count() << " " << b[0] << " " << b[2] << endl;\n    return 0;\n}',
      expect: '3 1 1',
      ans: ['3 1 1'],
      accept: [['3 1 1']],
      why: '13 的二进制为 00001101，1 的个数为 3，故 <code>count() = 3</code>；最低位 b[0] = 1，b[2] = 1（13 = 8 + 4 + 1）。'
    },
    {
      n: 10, type: 'single', diff: 4, point: 'reserve 与 resize',
      stem: '关于 `vector` 的 `reserve(n)` 和 `resize(n)`，下列说法正确的是：',
      opts: [
        'reserve(n) 会把元素个数改为 n，并初始化新元素',
        'reserve(n) 只预留至少 n 个元素的容量，不改变 size',
        'resize(n) 只改变容量，不改变元素个数',
        '两者完全等价'
      ],
      ans: 'B',
      why: '<code>reserve(n)</code> 只保证容量（capacity）不少于 n，避免后续 push_back 时反复扩容，size 不变；<code>resize(n)</code> 改变元素个数，变多时用默认值填充新元素，变少时删除多余元素。'
    },
    {
      n: 11, type: 'blank', diff: 4, point: '小顶堆 priority_queue',
      stem: '写出下面程序的输出（元素之间用空格分隔）。',
      code: '#include <iostream>\n#include <queue>\n#include <vector>\n#include <functional>\nusing namespace std;\n\nint main()\n{\n    priority_queue<int, vector<int>, greater<int>> pq;\n    for (int x : {5, 1, 4}) pq.push(x);\n    while (!pq.empty()) { cout << pq.top() << " "; pq.pop(); }\n    return 0;\n}',
      expect: '1 4 5',
      ans: ['1 4 5'],
      accept: [['1 4 5']],
      why: '<code>greater&lt;int&gt;</code> 使 priority_queue 成为小顶堆，每次 <code>top()</code> 取最小值。依次弹出 1、4、5，输出 <code>1 4 5</code>。'
    },
    {
      n: 12, type: 'multi', diff: 3, point: 'STL 容器性质',
      stem: '关于 C++ STL 容器，下列说法正确的有：',
      opts: [
        'vector 的元素在内存中连续存储，支持随机访问',
        'list 不支持随机访问迭代器，不能直接用下标访问',
        'map 中的元素按键有序排列，查找复杂度 O(log n)',
        'unordered_map 平均查找复杂度为 O(1)，但遍历顺序无序',
        'stack 可以用范围 for 循环遍历其中所有元素'
      ],
      ans: 'ABCD',
      why: 'A、B、C、D 分别是 vector、list、map、unordered_map 的正确性质。E 错：stack 是容器适配器，只提供 top / push / pop 等接口，不提供迭代器，不能用范围 for 遍历。'
    },
    {
      n: 13, type: 'code', diff: 4, point: 'map 统计单词频次',
      stem: '读入 n（1 ≤ n ≤ 10^5）个只含小写字母的单词（长度不超过 20），统计每个单词出现的次数，并按单词的**字典序**从小到大输出，每行格式为 `单词 次数`。\n\n输入：第一行 n；接下来 n 行每行一个单词。\n输出：若干行，按字典序输出单词及其出现次数。',
      hint: '使用 `map<string, int> cnt;` 读入时 <code>cnt[s]++</code>；map 自动按 key 升序，直接遍历输出即可。',
      solution: '#include <iostream>\n#include <map>\n#include <string>\nusing namespace std;\n\nint main()\n{\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    map<string, int> cnt;\n    for (int i = 0; i < n; i++) {\n        string s;\n        cin >> s;\n        cnt[s]++;\n    }\n    for (const auto &p : cnt)\n        cout << p.first << " " << p.second << "\\n";\n    return 0;\n}',
      keypoints: [
        '`map<string, int>` 自动按 key 升序并去重',
        '`cnt[s]++` 不存在时自动插入默认值 0 再加 1',
        '输出用 `const auto&` 避免拷贝',
        '大数据量下用 `ios::sync_with_stdio(false)` 加速'
      ],
      why: '考点：关联容器 map 的使用。常见失分：① 用 unordered_map 导致输出无序；② 用 <code>map.find</code> 后忘记处理不存在的情况；③ 没有加速 I/O 导致大数据超时。'
    },
    {
      n: 14, type: 'code', diff: 4, point: 'priority_queue 求前 K 大',
      stem: '给定 n（1 ≤ n ≤ 10^5）个整数和一个整数 k（1 ≤ k ≤ n），输出其中**最大的 k 个数**，按从大到小的顺序输出，空格分隔。要求使用 `priority_queue`（或堆）实现，时间复杂度 O(n log k)。\n\n输入：第一行 n k；第二行 n 个整数。\n输出：一行，最大的 k 个数，从大到小。',
      hint: '维护一个大小为 k 的<strong>小顶堆</strong>：遍历每个数，若堆未满直接入堆；否则若当前数大于堆顶，弹出堆顶再入堆。最后把堆中元素依次弹出即得降序。',
      solution: '#include <iostream>\n#include <queue>\n#include <vector>\n#include <functional>\nusing namespace std;\n\nint main()\n{\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, k;\n    if (!(cin >> n >> k)) return 0;\n    priority_queue<int, vector<int>, greater<int>> pq;\n    for (int i = 0; i < n; i++) {\n        int x;\n        cin >> x;\n        if ((int)pq.size() < k) pq.push(x);\n        else if (x > pq.top()) { pq.pop(); pq.push(x); }\n    }\n    vector<int> ans;\n    while (!pq.empty()) { ans.push_back(pq.top()); pq.pop(); }\n    for (int i = k - 1; i >= 0; i--)\n        cout << ans[i] << (i == 0 ? \'\\n\' : \' \');\n    return 0;\n}',
      keypoints: [
        '用 `greater<int>` 构造大小为 k 的小顶堆',
        '堆满后仅当新元素大于堆顶才替换',
        '堆中保留的就是最大的 k 个数',
        '依次弹出得到升序，逆序输出得到降序'
      ],
      why: '考点：堆 / 优先队列应用。常见失分：① 用大顶堆导致每次把最大值先淘汰；② 忘记限制堆大小为 k，退化成全排序 O(n log n)；③ 输出顺序为升序而不是降序。'
    }
  ]
});
