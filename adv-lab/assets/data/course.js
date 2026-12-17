/* 课程配置 · 高级程序设计（C / C++，转专业笔试） */
window.CCOURSE = {
  id: 'adv',
  key: 'adv-arena-study-v1',
  name: '高级程序设计刷题台',
  mark: 'A',
  brandSub: 'ADV ARENA · NJTECH',
  exportPrefix: 'adv-arena',
  htmlTitle: '高级程序设计刷题台 · 转专业笔试',
  metaDesc: '南京工业大学计信学院转专业笔试《高级程序设计》刷题台：十五章考点精讲（C 语言基础 + C++ 类与对象、运算符重载、继承多态、STL）、编程题参考实现、120 分钟限时模考、错题本与速查手册。',
  footer: '《高级程序设计》· 大纲十五章（C 基础 + C++ 面向对象与 STL）· 依据 2027 年转专业笔试科目考试大纲整理',
  hero: {
    eyebrow: '南京工业大学 · 转专业笔试 · 高级程序设计（C / C++）',
    lines: ['把对象想透', '把多态走通', '把 STL 用熟'],
    desc: '按考试大纲十五章整理的高级程序设计题库：前十一章覆盖 C 语言程序结构、数据类型、语句、数组、函数、预处理、指针、结构体与文件流，后四章进入 C++ 类与对象、运算符重载、继承多态与 STL。读程序推输出、手写 C / C++ 参考实现，一题一题把边界抠清楚。',
    ctaChapters: '浏览十五章考点'
  },
  archive: [
    { hue: '#3d5afe', name: '考试方式', small: '线下笔试 · 计信学院转专业', time: '闭卷' },
    { hue: '#00c2a8', name: '考试时长', small: '满分 100 分', time: '120 分钟' },
    { hue: '#ffb020', name: '题型', small: '编程题（C / C++）', time: '100 分' },
    { hue: '#ff2d78', name: '大纲范围', small: 'C 基础 11 章 + C++ 面向对象与 STL 4 章', time: '{chapters} 章' },
    { hue: 'var(--cyan)', name: '题库总量', small: '其中难度 ★★★★ 及以上 {hard} 题', time: '{total} 题' }
  ],
  progress: {
    title: '十五章进度',
    desc: '编号与考试大纲十五章一一对应，前 11 章为 C 基础，第 12–15 章为 C++ 面向对象与 STL'
  },
  chapters: {
    titleHtml: '十五章<em>考点地图</em>',
    desc: '章节顺序与考试大纲完全一致：基本程序结构 → 数据类型及其运算 → 基本语句 → 选择结构 → 循环结构 → 数组 → 函数 → 编译预处理 → 指针 → 结构体与共同体 → 文件操作与输入输出流 → 类和对象 → 运算符重载 → 继承和多态 → 标准库容器和迭代器。前 11 章与 C 语言程序设计大纲重合，第 12–15 章为 C++ 专项。'
  },
  lc: {
    desc: '按本站十五章分组，共 {total} 题（简单 {easy} · 中等 {medium} · 困难 {hard}）。每题标注对应考点与一句提示，点击题目直达 leetcode.cn，可用 C / C++ 提交。刷完点「未刷」标记为已 AC，进度保存在本机。',
    entryTitle: '按十五章分组的 {total} 道 LeetCode 题'
  },
  cheats: {
    desc: 'C 语言速查（优先级、类型、格式符、指针、文件、宏陷阱、UB、位运算）+ C++ 专项（类与对象、运算符重载、继承多态、STL 容器对比）。输入关键词可即时过滤。',
    placeholder: '过滤速查条目，例如 virtual、operator、vector、fopen、sizeof'
  },
  statsNote: '难度 4–5 星是拉开差距的部分：未定义行为、指针算术、构造析构顺序、虚函数绑定与 STL 迭代器失效。',
  search: {
    placeholder: '搜索题目、考点、速查（如 指针、virtual、operator、vector、fopen）…',
    empty: '试试「指针」「虚函数」「运算符重载」「vector」「文件」'
  },
  notePlaceholder: '例如：为什么基类析构函数要声明为 virtual',
  step4: '120 分钟限时组卷、答题卡、自动判分；考前扫一遍 C 陷阱清单与 C++ 面向对象速查。',
  examExportTitle: '高级程序设计练习卷',
  examExportFile: '高级程序设计练习卷.md',
  noteExportTitle: '高级程序设计刷题台 · 笔记',
  noteExportFile: '高级程序设计笔记.md'
};
