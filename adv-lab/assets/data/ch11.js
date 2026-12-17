/* 第 11 章 · 文件操作、输入流、输出流（大纲十一） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 11,
  glyph: '11',
  hue: '#06b6d4',
  title: '文件操作与输入输出流',
  outlineNo: '十一',
  subtitle: 'fopen 模式 · 读写与定位 · iostream · fstream',
  tagline: 'fopen 六种模式、fgetc 返回值、feof 误用、fseek 定位，以及 cin/cout 与 fstream',
  lead: '本章前半部分是 C 的缓冲文件系统：文件类型指针、打开与关闭、字符 / 字符串 / 块 / 格式化读写、定位；后半部分是大纲新增的 C++ 输入输出流：cin/cout、getline、ifstream/ofstream 与文件打开模式。',
  exam: { note: 'C 文件函数注意模式与返回值（fgetc 用 int 接收、feof 只在读越界后才为真）；C++ 流注意 >> 遇空白停止、getline 读整行、文件流需检查打开是否成功。' },
  outline: [
    '文件类型指针（FILE 类型指针）。',
    '文件的打开与关闭（fopen，fclose）。',
    '文件的读写（fputc，fgetc，fputs，fgets，fread，fwrite，fprintf，fscanf 函数的应用）。',
    '输入输出流对象；输入流、输出流常用函数。',
    '顺序文件的创建、读写操作。'
  ],
  sections: [
    {
      id: 'open', kicker: '打开与关闭', title: 'fopen 模式与文件指针',
      html: `
<p class="lead"><code>FILE *fp = fopen("路径", "模式");</code>：成功返回文件指针，失败返回 <code>NULL</code>。用完必须 <code>fclose(fp)</code>：刷新缓冲区并释放资源。</p>
<div class="tbl"><table>
<thead><tr><th>模式</th><th>文件不存在</th><th>文件已存在</th><th>读</th><th>写</th></tr></thead>
<tbody>
<tr><td class="mono">"r"</td><td>失败（NULL）</td><td>从头读</td><td>✓</td><td>✗</td></tr>
<tr><td class="mono">"w"</td><td>创建</td><td><strong>截断为空</strong></td><td>✗</td><td>✓</td></tr>
<tr><td class="mono">"a"</td><td>创建</td><td>保留内容，写到末尾</td><td>✗</td><td>✓（追加）</td></tr>
<tr><td class="mono">"r+"</td><td>失败</td><td>从头读写</td><td>✓</td><td>✓</td></tr>
<tr><td class="mono">"w+"</td><td>创建</td><td><strong>截断为空</strong></td><td>✓</td><td>✓</td></tr>
<tr><td class="mono">"a+"</td><td>创建</td><td>保留内容，读任意位置、写只能末尾</td><td>✓</td><td>✓（追加）</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>必须检查返回值：</strong><code>if (fp == NULL) { /* 处理错误 */ }</code>。对 NULL 调用 fgetc / fclose 是未定义行为，程序通常直接崩溃。</div>`
    },
    {
      id: 'read', kicker: '读写与定位', title: '读写函数与 fseek 定位',
      html: `
<div class="tbl"><table>
<thead><tr><th>函数</th><th>作用</th><th>返回值 / 要点</th></tr></thead>
<tbody>
<tr><td class="mono">fgetc(fp)</td><td>读一个字符</td><td>返回 int（0~255 或 EOF=-1），必须用 int 接收</td></tr>
<tr><td class="mono">fputc(c, fp)</td><td>写一个字符</td><td>成功返回该字符，失败返回 EOF</td></tr>
<tr><td class="mono">fgets(buf, n, fp)</td><td>最多读 n−1 个字符，遇换行停止（换行读入），末尾补 \\0</td><td>成功返回 buf，失败返回 NULL</td></tr>
<tr><td class="mono">fputs(s, fp)</td><td>写字符串（不自动加换行）</td><td>成功返回非负数</td></tr>
<tr><td class="mono">fread(ptr, size, count, fp)</td><td>读 count 个 size 字节的元素</td><td>返回实际读到的<strong>元素个数</strong></td></tr>
<tr><td class="mono">fwrite(ptr, size, count, fp)</td><td>写 count 个 size 字节的元素</td><td>返回实际写出的元素个数</td></tr>
<tr><td class="mono">fprintf / fscanf</td><td>格式化写 / 读</td><td>fscanf 返回成功赋值的项数，文件尾返回 EOF</td></tr>
<tr><td class="mono">fseek(fp, offset, whence)</td><td>定位：SEEK_SET(0) 文件头、SEEK_CUR(1) 当前位置、SEEK_END(2) 文件尾</td><td>成功返回 0</td></tr>
<tr><td class="mono">ftell(fp) / rewind(fp)</td><td>当前偏移量 / 回到文件头</td><td>ftell 返回 long</td></tr>
<tr><td class="mono">feof(fp) / ferror(fp)</td><td>是否已到文件尾 / 是否出错</td><td>feof 只在<strong>尝试读越界之后</strong>才为真</td></tr>
</tbody></table></div>
<script type="text/c" data-title="正确与错误的文件读取循环">
/* 正确：用返回值判断 */
int c;
while ((c = fgetc(fp)) != EOF) putchar(c);

/* 错误：feof 在读完最后一个字符后仍为假，会多读一次 */
while (!feof(fp)) { c = fgetc(fp); putchar(c); }

/* 求文件大小 */
fseek(fp, 0, SEEK_END);
long size = ftell(fp);
rewind(fp);
</script>`
    },
    {
      id: 'stream', kicker: 'C++ 流', title: 'iostream 与文件流 fstream',
      html: `
<p>C++ 用<strong>流对象</strong>完成输入输出：<code>cin</code>（标准输入）、<code>cout</code>（标准输出）、<code>cerr</code>（标准错误，不带缓冲）。使用 <code>&lt;&lt;</code> 插入、<code>&gt;&gt;</code> 提取，不需要格式符，编译器自动匹配类型。</p>
<div class="tbl"><table>
<thead><tr><th>操作</th><th>写法</th><th>要点</th></tr></thead>
<tbody>
<tr><td>读一个单词 / 整数</td><td class="mono">cin &gt;&gt; x;</td><td><code>&gt;&gt;</code> 自动跳过空白，遇到空白或类型不匹配停止</td></tr>
<tr><td>读一整行</td><td class="mono">getline(cin, s);</td><td>读入空格，直到换行（换行被丢弃）；混用 <code>&gt;&gt;</code> 与 <code>getline</code> 时注意残留换行</td></tr>
<tr><td>输出换行 / 刷新</td><td class="mono">cout &lt;&lt; x &lt;&lt; endl;</td><td><code>endl</code> 输出换行并刷新缓冲区；<code>"\n"</code> 只换行</td></tr>
<tr><td>格式化输出</td><td class="mono">#include &lt;iomanip&gt;</td><td><code>setw(n)</code>、<code>setprecision(n)</code>、<code>fixed</code>、<code>setfill(c)</code></td></tr>
</tbody></table></div>
<div class="note note--key"><strong>文件流：</strong><code>#include &lt;fstream&gt;</code>，<code>ifstream in("a.txt");</code>、<code>ofstream out("b.txt");</code>、<code>fstream io("c.txt", ios::in | ios::out);</code>。打开后要用 <code>if (!in) ...</code> 或 <code>in.is_open()</code> 检查是否成功；用完 <code>close()</code>（析构时也会自动关闭）。<br><strong>打开模式：</strong><code>ios::in</code> 读、<code>ios::out</code> 写（默认截断）、<code>ios::app</code> 追加、<code>ios::ate</code> 打开后定位到末尾、<code>ios::trunc</code> 截断、<code>ios::binary</code> 二进制。多个模式用 <code>|</code> 组合，例如 <code>ios::in | ios::binary</code>。</div>
<p>读写方式与 cin/cout 一致：<code>in &gt;&gt; x</code>、<code>out &lt;&lt; x</code>、<code>getline(in, line)</code>；循环读取可用 <code>while (in &gt;&gt; x)</code> 或 <code>while (getline(in, line))</code>，流对象在布尔上下文中可判断状态。</p>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 3, point: 'fopen 模式',
      stem: '下列 `fopen` 模式中，若文件已存在会**清空文件内容**的是：',
      opts: ['`"r"`', '`"a"`', '`"w"`', '`"r+"`'],
      ans: 'C',
      why: '<code>"w"</code> 以只写方式打开：文件存在则截断为空，不存在则创建。<code>"a"</code> 追加并保留原内容；<code>"r"</code> 只读不修改；<code>"r+"</code> 读写但不清空。'
    },
    {
      n: 2, type: 'single', diff: 4, point: 'fopen 失败检查',
      stem: '下面代码中，`fopen` 失败（文件不存在）时 `fp` 的值以及正确的处理方式是：',
      code: 'FILE *fp = fopen("data.txt", "r");',
      opts: [
        '`fp` 为 NULL，应判断 `if (fp == NULL)` 后处理',
        '`fp` 为 EOF，应判断 `if (fp == EOF)`',
        '`fp` 为 0 号文件描述符，可以直接使用',
        '`fopen` 失败会终止程序'
      ],
      ans: 'A',
      why: '<code>fopen</code> 失败返回 NULL 指针；使用前必须检查 <code>if (fp == NULL)</code>，否则后续 fgetc / fclose 对 NULL 操作是未定义行为。'
    },
    {
      n: 3, type: 'single', diff: 4, point: 'fgetc 的返回值',
      stem: '下面这段循环能正确读完文件，关键原因是：',
      code: 'int c;\nwhile ((c = fgetc(fp)) != EOF)\n    putchar(c);',
      opts: [
        '`fgetc` 返回 int：正常字符为 0~255，文件尾返回 EOF（-1）',
        '`fgetc` 返回 char，EOF 也是 char',
        '`fgetc` 返回 0 表示文件尾',
        '`fgetc` 返回读取的字节数'
      ],
      ans: 'A',
      why: '<code>fgetc</code> 返回 int（unsigned char 转成 int，或 EOF = -1），用 int 接收才能区分 0xFF 与 EOF；返回 0 只表示读到了 <code>\\0</code> 字符，不是文件尾。'
    },
    {
      n: 4, type: 'single', diff: 4, point: 'feof 误用',
      stem: '下面这段代码的问题是：',
      code: 'char c;\nwhile (!feof(fp)) {\n    c = fgetc(fp);\n    putchar(c);\n}',
      opts: [
        '没有问题',
        '`feof` 只有在尝试读取越界之后才为真，循环会多执行一次，把 EOF（-1）当字符输出',
        '`feof` 应该写在循环体内',
        '`fgetc` 不能用在 while 条件里'
      ],
      ans: 'B',
      why: '<code>feof</code> 不是「预知文件尾」，而是「上一次读操作是否撞到了文件尾」。所以读完最后一个字符后 <code>!feof(fp)</code> 仍为真，再调用一次 fgetc 返回 EOF，putchar 会输出 0xFF。正确写法是判断 fgetc 的返回值。'
    },
    {
      n: 5, type: 'single', diff: 4, point: 'fgets 读取行为',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint main(void)\n{\n    FILE *fp = fopen("a.txt", "w");\n    fputs("hello world\\n", fp);\n    fclose(fp);\n    fp = fopen("a.txt", "r");\n    char buf[8];\n    fgets(buf, 8, fp);\n    printf("%s", buf);\n    fclose(fp);\n    return 0;\n}',
      expect: 'hello w',
      opts: ['hello world', 'hello w', 'hello', 'hell'],
      ans: 'B',
      why: '<code>fgets(buf, 8, fp)</code> 最多读 7 个字符（留一个位置给 <code>\\0</code>），读满 7 个后停止：buf = "hello w"（含空格），输出 <code>hello w</code>。若遇换行会提前停止并把换行读入。'
    },
    {
      n: 6, type: 'single', diff: 4, point: 'fread / fwrite 返回值',
      stem: '关于 `fread(ptr, size, count, fp)` 与 `fwrite`，下列说法正确的是：',
      opts: [
        '返回值是实际读写的字节数',
        '返回值是实际读写的元素个数（每个元素 size 字节）',
        '`fread` 读到文件尾返回 0 表示读到了空字符',
        '`fwrite` 的返回值总是 count'
      ],
      ans: 'B',
      why: '<code>fread</code> / <code>fwrite</code> 的返回值是成功读写的<strong>元素个数</strong>（不是字节数）；fread 返回值小于 count 说明可能到了文件尾或出错；fwrite 返回值小于 count 说明写入出错。'
    },
    {
      n: 7, type: 'blank', diff: 5, point: 'fprintf / fscanf',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    FILE *fp = fopen("t.txt", "w");\n    fprintf(fp, "%d %s", 12, "ab");\n    fclose(fp);\n    fp = fopen("t.txt", "r");\n    int n = 0;\n    char s[10] = "";\n    int r = fscanf(fp, "%d %s", &n, s);\n    printf("%d %d %s\\n", r, n, s);\n    fclose(fp);\n    return 0;\n}',
      expect: '2 12 ab',
      ans: ['2 12 ab'],
      accept: [['2 12 ab']],
      why: '<code>fprintf</code> 写入 <code>12 ab</code>；<code>fscanf</code> 按 <code>%d %s</code> 成功匹配并赋值 2 项（n=12，s="ab"），返回 2。输出 <code>2 12 ab</code>。'
    },
    {
      n: 8, type: 'single', diff: 4, point: 'fseek / ftell 求文件大小',
      stem: '要获取一个已打开二进制文件的总字节数，正确的写法是：',
      opts: [
        '`fseek(fp, 0, SEEK_END); long n = ftell(fp);`',
        '`fseek(fp, 0, SEEK_SET); long n = ftell(fp);`',
        '`rewind(fp); long n = ftell(fp);`',
        '`long n = fseek(fp, 0, SEEK_END);`'
      ],
      ans: 'A',
      why: '先把位置移到文件尾（SEEK_END），再用 ftell 取得当前偏移量，即文件字节数。B、C 都回到文件头，ftell 为 0；fseek 的返回值是状态码（成功为 0），不是位置。'
    },
    {
      n: 9, type: 'blank', diff: 5, point: 'fseek 相对偏移',
      stem: '下面程序先写入 `abcdef` 再读取。写出它的输出。',
      code: '#include <stdio.h>\nint main(void)\n{\n    FILE *fp = fopen("t.txt", "w");\n    fputs("abcdef", fp);\n    fclose(fp);\n    fp = fopen("t.txt", "r");\n    fseek(fp, 2, SEEK_SET);\n    printf("%c", fgetc(fp));\n    fseek(fp, -2, SEEK_CUR);\n    printf("%c\\n", fgetc(fp));\n    fclose(fp);\n    return 0;\n}',
      expect: 'cb',
      ans: ['cb'],
      accept: [['cb']],
      why: '<code>fseek(fp, 2, SEEK_SET)</code> 定位到偏移 2（字符 <code>c</code>），fgetc 读 <code>c</code> 后位置到 3；<code>fseek(fp, -2, SEEK_CUR)</code> 从当前位置 3 回退 2 到偏移 1，fgetc 读 <code>b</code>。输出 <code>cb</code>。'
    },
    {
      n: 10, type: 'single', diff: 4, point: '文本模式与二进制模式',
      stem: '在 Windows 下，关于文本模式（"r"/"w"）与二进制模式（"rb"/"wb"），下列说法正确的是：',
      opts: [
        '文本模式读写时会把 `\\r\\n` 与 `\\n` 相互转换；二进制模式原样读写',
        '二进制模式会把 `\\n` 转成 `\\r\\n`',
        '两者完全相同',
        '文本模式不能读文件'
      ],
      ans: 'A',
      why: 'Windows 的文本模式：读时把 <code>\\r\\n</code> 转成 <code>\\n</code>，写时把 <code>\\n</code> 转成 <code>\\r\\n</code>；二进制模式不做任何转换，读写字节数一致。Linux/macOS 上两者没有区别。处理二进制数据（图片、结构体）必须用 "rb"/"wb"。'
    },
    {
      n: 11, type: 'single', diff: 4, point: '文件缓冲区',
      stem: '下面代码执行完 `fputc(\'A\', fp); fputc(\'B\', fp);` 之后，若另一个程序立刻打开文件可能看不到内容，原因是：',
      code: 'FILE *fp = fopen("t.txt", "w");\nfputc(\'A\', fp);\nfputc(\'B\', fp);\n/* 没有 fclose */',
      opts: [
        '`fputc` 没有写入成功',
        '标准 I/O 是带缓冲的，数据先存在内存缓冲区，`fclose` 或缓冲区满 / `fflush` 时才真正写入文件',
        '`fputc` 一次只能写一个字节，文件为空',
        '文件被以只读方式打开'
      ],
      ans: 'B',
      why: '标准 I/O 库使用缓冲区减少系统调用：写入的数据先进入内存缓冲区，<code>fclose</code>（或缓冲区满、<code>fflush</code>）时才刷新到文件。程序正常退出时标准库会刷新所有流，但若在 fclose 前有其他进程读文件，可能读不到。<code>fclose</code> 还负责释放 FILE 结构。'
    },
    {
      n: 12, type: 'code', diff: 5, point: '文件读写编程',
      stem: '编写程序：从当前目录的 `in.txt` 中读入若干个整数（以空白分隔，个数不超过 1000），统计它们的个数、总和与最大值，把结果按 `个数 总和 最大值` 的格式写入 `out.txt`。若 `in.txt` 无法打开，向标准输出打印 `open error` 并返回 1。',
      hint: '`fopen("in.txt", "r")` 后判断 NULL；用 `while (fscanf(fp, "%d", &x) == 1)` 循环读取；累加计数与总和，更新最大值（初值取 `INT_MIN`）。写完 `fprintf` 后 `fclose`。',
      solution: '#include <stdio.h>\n#include <limits.h>\n\nint main(void)\n{\n    FILE *in = fopen("in.txt", "r");\n    if (in == NULL) {\n        printf("open error\\n");\n        return 1;\n    }\n    FILE *out = fopen("out.txt", "w");\n    if (out == NULL) {\n        printf("open error\\n");\n        fclose(in);\n        return 1;\n    }\n    int x, cnt = 0, maxv = INT_MIN;\n    long long sum = 0;\n    while (fscanf(in, "%d", &x) == 1) {\n        cnt++;\n        sum += x;\n        if (x > maxv) maxv = x;\n    }\n    fprintf(out, "%d %lld %d\\n", cnt, sum, maxv);\n    fclose(in);\n    fclose(out);\n    return 0;\n}',
      keypoints: [
        '`fopen` 后检查 NULL，两个文件都要检查',
        '用 `fscanf(...) == 1` 作为循环条件，而不是 `!feof`',
        '总和用 `long long` 防溢出，最大值初值用 `INT_MIN`',
        '两个文件都要 `fclose`',
        '打开失败打印 `open error` 并返回非 0'
      ],
      why: '考点：文件读写与错误处理。常见错误：用 <code>while (!feof(in))</code> 导致多读一次；忘记 <code>fclose</code>；没有检查 <code>fopen</code> 返回值；总和用 int 溢出。'
    },
    {
      n: 13, type: 'single', diff: 2, point: 'getline 与 >> 的区别',
      stem: '要从标准输入读入一整行可能包含空格的字符串（例如 `hello world`），正确的写法是：',
      opts: [
        '`string s; cin >> s;`',
        '`string s; getline(cin, s);`',
        '`char s[100]; scanf("%s", s);`',
        '`string s; cin.get(s);`'
      ],
      ans: 'B',
      why: '<code>cin &gt;&gt; s</code> 遇空白就停止，只会读到 <code>hello</code>；<code>scanf("%s")</code> 同理；<code>cin.get(s)</code> 的参数应是字符数组和长度，不能直接传 string。读取整行（含空格）应使用 <code>getline(cin, s)</code>，换行符被读走并丢弃。'
    },
    {
      n: 14, type: 'single', diff: 3, point: 'ofstream 打开模式',
      stem: '使用 `ofstream out("log.txt", ios::app);` 打开文件，其效果是：',
      opts: [
        '若文件存在则清空内容，从头写入',
        '若文件存在则保留原内容，新写入的数据追加到文件末尾',
        '只能读取文件，不能写入',
        '以二进制方式打开文件并清空内容'
      ],
      ans: 'B',
      why: '<code>ios::app</code>（append）表示追加模式：文件不存在时创建，存在时保留原内容，所有写操作都定位到文件末尾。默认的 <code>ofstream</code> 使用 <code>ios::out | ios::trunc</code>，会清空已有内容。'
    },
    {
      n: 15, type: 'blank', diff: 4, point: 'stringstream 读数',
      stem: '写出下面程序的输出。',
      code: '#include <iostream>\n#include <sstream>\nusing namespace std;\n\nint main()\n{\n    istringstream in("12 34 56");\n    int a, b, c;\n    in >> a >> b >> c;\n    cout << a + b + c << endl;\n    return 0;\n}',
      expect: '102',
      ans: ['102'],
      accept: [['102']],
      why: '<code>istringstream</code> 把字符串当作输入流，<code>&gt;&gt;</code> 按空白依次提取 12、34、56，求和得 102 并输出。stringstream 常用于字符串拆分与类型转换，是 C++ 处理字符串输入的常用工具。'
    },
    {
      n: 16, type: 'code', diff: 4, point: 'C++ 按行读取统计',
      stem: '使用 C++ 的 `getline` 从标准输入读取若干行文本，直到输入结束（EOF）。统计一共有多少行、字符总数是多少（**不计换行符**），按 `行数 字符数` 的格式输出。\n\n输入：若干行文本，每行可能包含空格（总字符数不超过 10^5）。\n输出：一行两个整数，空格分隔。',
      hint: '`string line; int lines = 0, chars = 0; while (getline(cin, line)) { lines++; chars += line.size(); }`。',
      solution: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main()\n{\n    string line;\n    int lines = 0;\n    long long chars = 0;\n    while (getline(cin, line)) {\n        lines++;\n        chars += (long long)line.size();\n    }\n    cout << lines << " " << chars << endl;\n    return 0;\n}',
      keypoints: [
        '使用 `while (getline(cin, line))` 读到文件尾',
        '`getline` 读入空格但丢弃换行符，正好符合「不计换行」',
        '每行累加 `line.size()`',
        '`lines` 与 `chars` 输出用空格分隔'
      ],
      why: '考点：C++ 字符串输入与循环。常见失分：① 用 <code>cin &gt;&gt; line</code> 导致空格被当成分隔符；② 循环条件写成 <code>while (!cin.eof())</code> 多统计一次；③ 把换行符也算进字符数。若输入行可能以 \\r\\n 结尾，Windows 下 getline 会保留 \\r，需要时手动去掉。'
    }
  ]
});
