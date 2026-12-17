/* 课程配置 · C 语言程序设计（转专业笔试） */
window.CCOURSE = {
  id: 'c',
  key: 'c-arena-study-v1',
  name: 'C 语言刷题台',
  mark: 'C',
  brandSub: 'C ARENA · NJTECH',
  exportPrefix: 'c-arena',
  htmlTitle: 'C 语言刷题台 · 程序设计语言（C）转专业笔试',
  metaDesc: '南京工业大学计信学院转专业笔试《程序设计语言（C 语言程序设计）》高难度刷题台：十一章考点精讲、读程序写输出、陷阱题、编程题、120 分钟限时模考、错题本与速查手册。',
  footer: '《程序设计语言（C 语言程序设计）》· 大纲十一章 · 高难度题库 · 依据 2027 年转专业笔试科目考试大纲整理',
  hero: {
    eyebrow: '南京工业大学 · 转专业笔试 · 程序设计语言（C）',
    lines: ['把指针走通', '把陷阱踩平', '把每一分拿稳'],
    desc: '按 2027 年转专业笔试大纲整理的十一章高难题库：读程序写输出、未定义行为、求值顺序、内存布局与手写编程题。这里不考背诵——考的是把每一行代码在脑子里跑一遍的硬功夫。',
    ctaChapters: '浏览十一章考点'
  },
  archive: [
    { hue: '#3d5afe', name: '考试方式', small: '线下笔试 · 计信学院转专业', time: '闭卷' },
    { hue: '#00c2a8', name: '考试时长', small: '满分 100 分', time: '120 分钟' },
    { hue: '#ffb020', name: '题型', small: '编程题或填空题', time: '100 分' },
    { hue: '#ff2d78', name: '大纲范围', small: '十章 + 文件操作（原大纲编号「十二」）', time: '{chapters} 章' },
    { hue: 'var(--cyan)', name: '题库总量', small: '其中难度 ★★★★ 及以上 {hard} 题', time: '{total} 题' }
  ],
  progress: {
    title: '十一章进度',
    desc: '编号与考试大纲一一对应，点进任意一章先看考点再刷题'
  },
  chapters: {
    titleHtml: '十一章<em>考点地图</em>',
    desc: '章节顺序与考试大纲完全一致：程序结构 → 数据类型与运算 → 基本语句 → 选择 → 循环 → 数组 → 函数 → 编译预处理 → 指针 → 结构体与共同体 → 文件操作。大纲原编号在「十」之后直接跳到「十二」，本站保留原编号便于对照。'
  },
  lc: {
    desc: '按本站十一章分组，共 {total} 题（简单 {easy} · 中等 {medium} · 困难 {hard}）。每题标注对应考点与一句提示，点击题目直达 leetcode.cn，C 语言可直接提交。刷完点「未刷」标记为已 AC，进度保存在本机。',
    entryTitle: '按十一章分组的 {total} 道 LeetCode 题'
  },
  cheats: {
    desc: '运算符优先级、格式化占位符、文件函数、宏陷阱、未定义行为清单与声明读法。输入关键词可即时过滤表格行。',
    placeholder: '过滤速查条目，例如 sizeof、fopen、优先级、printf'
  },
  statsNote: '难度 4–5 星是拉开差距的部分：未定义行为、指针算术、宏展开、内存对齐与文件边界。',
  search: {
    placeholder: '搜索题目、考点、速查（如 指针、sizeof、宏、fopen）…',
    empty: '试试「指针」「sizeof」「宏」「fopen」「switch」。'
  },
  notePlaceholder: '例如：指针与数组的区别',
  step4: '120 分钟限时组卷、答题卡、自动判分；考前扫一遍优先级表与陷阱清单。',
  examExportTitle: 'C 语言练习卷',
  examExportFile: 'C语言练习卷.md',
  noteExportTitle: 'C 语言刷题台 · 笔记',
  noteExportFile: 'C语言刷题笔记.md'
};
