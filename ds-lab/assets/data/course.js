/* 课程配置 · 数据结构与算法（转专业笔试） */
window.CCOURSE = {
  id: 'ds',
  key: 'ds-arena-study-v1',
  name: '数据结构与算法刷题台',
  mark: 'DS',
  brandSub: 'DS ARENA · NJTECH',
  exportPrefix: 'ds-arena',
  htmlTitle: '数据结构与算法刷题台 · 转专业笔试',
  metaDesc: '南京工业大学计信学院转专业笔试《数据结构与算法》刷题台：六章考点精讲、复杂度与过程分析、C 语言参考实现、120 分钟限时模考、错题本与速查手册。',
  footer: '《数据结构与算法》· 大纲六章 · 依据 2027 年转专业笔试科目考试大纲整理',
  hero: {
    eyebrow: '南京工业大学 · 转专业笔试 · 数据结构与算法',
    lines: ['把结构想清', '把过程画对', '把复杂度算准'],
    desc: '按考试大纲六章整理的数据结构与算法题库：逻辑结构与存储结构、线性表与栈队列、树与二叉树、图算法、查找与排序。读程序推过程、手算 ASL 与 WPL、写可编译的 C 参考实现——考的是把每一步状态变化写清楚的硬功夫。',
    ctaChapters: '浏览六章考点'
  },
  archive: [
    { hue: '#3d5afe', name: '考试方式', small: '线下笔试 · 计信学院转专业', time: '闭卷' },
    { hue: '#00c2a8', name: '考试时长', small: '满分 100 分', time: '120 分钟' },
    { hue: '#ffb020', name: '题型', small: '编程题（C / C++）', time: '100 分' },
    { hue: '#ff2d78', name: '大纲范围', small: '概念 → 线性表 → 树 → 图 → 查找 → 排序', time: '{chapters} 章' },
    { hue: 'var(--cyan)', name: '题库总量', small: '其中难度 ★★★★ 及以上 {hard} 题', time: '{total} 题' }
  ],
  progress: {
    title: '六章进度',
    desc: '编号与考试大纲六章一一对应，点进任意一章先看考点再刷题'
  },
  chapters: {
    titleHtml: '六章<em>考点地图</em>',
    desc: '章节顺序与考试大纲完全一致：基本概念与复杂度 → 线性表（顺序表、链表、栈、队列、串、数组与广义表）→ 树 → 图 → 查找 → 排序。每章先给大纲原文要求，再讲核心考点与手算方法，最后是题目清单。'
  },
  lc: {
    desc: '按本站六章分组，共 {total} 题（简单 {easy} · 中等 {medium} · 困难 {hard}）。每题标注对应考点与一句提示，点击题目直达 leetcode.cn，可用 C / C++ 提交。刷完点「未刷」标记为已 AC，进度保存在本机。',
    entryTitle: '按六章分组的 {total} 道 LeetCode 题'
  },
  cheats: {
    desc: '复杂度量级、线性表与栈队列公式、二叉树性质、图算法模板与复杂度、查找 ASL、排序对比表。输入关键词可即时过滤。',
    placeholder: '过滤速查条目，例如 复杂度、KMP、Prim、ASL、稳定性'
  },
  statsNote: '难度 4–5 星是拉开差距的部分：复杂度推导、树与图的过程手算、ASL 计算与手写经典算法。',
  search: {
    placeholder: '搜索题目、考点、速查（如 KMP、Prim、ASL、稳定性）…',
    empty: '试试「复杂度」「KMP」「Prim」「ASL」「堆」'
  },
  notePlaceholder: '例如：为什么循环队列要空出一个位置',
  step4: '120 分钟限时组卷、答题卡、自动判分；考前扫一遍复杂度、公式与排序对比表。',
  examExportTitle: '数据结构与算法练习卷',
  examExportFile: '数据结构练习卷.md',
  noteExportTitle: '数据结构与算法刷题台 · 笔记',
  noteExportFile: '数据结构笔记.md'
};
