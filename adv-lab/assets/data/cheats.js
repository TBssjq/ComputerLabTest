/* 速查手册数据 */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.cheats = [
  {
    id: 'precedence', kicker: 'PRECEDENCE', title: '运算符优先级与结合性', hue: '#3d5afe',
    html: `
<p>从高到低排列；同一行内优先级相同，按「结合性」决定求值方向。口诀：<strong>单目 → 算术 → 移位 → 关系 → 相等 → 位与/异或/或 → 逻辑与/或 → 条件 → 赋值 → 逗号</strong>。</p>
<div class="tbl"><table>
<thead><tr><th>优先级</th><th>运算符</th><th>名称 / 说明</th><th>结合性</th></tr></thead>
<tbody>
<tr><td class="num">1</td><td class="mono">() [] -&gt; . ++ --</td><td>函数调用、下标、成员访问、后缀自增自减</td><td>左→右</td></tr>
<tr><td class="num">2</td><td class="mono">! ~ ++ -- + - * &amp; (type) sizeof</td><td>单目：逻辑非、按位取反、前缀自增自减、正负号、解引用、取地址、强制类型转换、求字节数</td><td>右→左</td></tr>
<tr><td class="num">3</td><td class="mono">* / %</td><td>乘、除、取余（操作数必须是整数）</td><td>左→右</td></tr>
<tr><td class="num">4</td><td class="mono">+ -</td><td>加、减</td><td>左→右</td></tr>
<tr><td class="num">5</td><td class="mono">&lt;&lt; &gt;&gt;</td><td>左移、右移</td><td>左→右</td></tr>
<tr><td class="num">6</td><td class="mono">&lt; &lt;= &gt; &gt;=</td><td>关系运算</td><td>左→右</td></tr>
<tr><td class="num">7</td><td class="mono">== !=</td><td>相等 / 不等</td><td>左→右</td></tr>
<tr><td class="num">8</td><td class="mono">&amp;</td><td>按位与</td><td>左→右</td></tr>
<tr><td class="num">9</td><td class="mono">^</td><td>按位异或</td><td>左→右</td></tr>
<tr><td class="num">10</td><td class="mono">|</td><td>按位或</td><td>左→右</td></tr>
<tr><td class="num">11</td><td class="mono">&amp;&amp;</td><td>逻辑与（短路）</td><td>左→右</td></tr>
<tr><td class="num">12</td><td class="mono">||</td><td>逻辑或（短路）</td><td>左→右</td></tr>
<tr><td class="num">13</td><td class="mono">?:</td><td>条件运算符（唯一的三目运算符）</td><td>右→左</td></tr>
<tr><td class="num">14</td><td class="mono">= += -= *= /= %= &lt;&lt;= &gt;&gt;= &amp;= ^= |=</td><td>赋值与复合赋值</td><td>右→左</td></tr>
<tr><td class="num">15</td><td class="mono">,</td><td>逗号运算符（最低）</td><td>左→右</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>必背陷阱：</strong><code>*p++</code> 是 <code>*(p++)</code>（后缀 ++ 优先级高于 *）；<code>*++p</code> 是 <code>*(++p)</code>；<code>a = b = c</code> 从右向左；<code>a &amp; b == c</code> 等价于 <code>a &amp; (b == c)</code>；<code>!a &amp; b</code> 等价于 <code>(!a) &amp; b</code>；<code>i++ + ++i</code> 是未定义行为。</div>`
  },
  {
    id: 'types', kicker: 'TYPES', title: '数据类型、大小与取值范围', hue: '#00a5bb',
    html: `
<p>标准只规定最小范围，具体字节数由实现决定。下表是<strong>典型 64 位环境</strong>（Linux LP64：long 为 8 字节；Windows LLP64：long 为 4 字节）。</p>
<div class="tbl"><table>
<thead><tr><th>类型</th><th>典型大小</th><th>取值范围（典型）</th><th>格式符</th></tr></thead>
<tbody>
<tr><td class="mono">char</td><td class="num">1</td><td>-128 ~ 127（有符号时）或 0 ~ 255（无符号时）</td><td class="mono">%c / %d</td></tr>
<tr><td class="mono">signed char / unsigned char</td><td class="num">1</td><td>-128 ~ 127 / 0 ~ 255</td><td class="mono">%hhd / %hhu</td></tr>
<tr><td class="mono">short</td><td class="num">2</td><td>-32768 ~ 32767</td><td class="mono">%hd</td></tr>
<tr><td class="mono">int</td><td class="num">4</td><td>-2147483648 ~ 2147483647</td><td class="mono">%d</td></tr>
<tr><td class="mono">unsigned int</td><td class="num">4</td><td>0 ~ 4294967295</td><td class="mono">%u / %x</td></tr>
<tr><td class="mono">long</td><td class="num">4（Win）/ 8（Linux）</td><td>至少 ±2^31</td><td class="mono">%ld</td></tr>
<tr><td class="mono">long long</td><td class="num">8</td><td>-2^63 ~ 2^63-1</td><td class="mono">%lld</td></tr>
<tr><td class="mono">float</td><td class="num">4</td><td>约 ±3.4e38，6~7 位有效数字</td><td class="mono">%f / %e / %g</td></tr>
<tr><td class="mono">double</td><td class="num">8</td><td>约 ±1.8e308，15~16 位有效数字</td><td class="mono">%lf（scanf）/ %f（printf）</td></tr>
<tr><td class="mono">void *</td><td class="num">4 / 8</td><td>指针：32 位 4 字节，64 位 8 字节</td><td class="mono">%p</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>整数提升：</strong>char、short、位域在参与算术运算前先提升为 int。若 int 装不下 unsigned short 的全部值，则提升为 unsigned int。<br><strong>寻常算术转换：</strong>只要有一个操作数是 unsigned long long，另一个也转成它；否则 long long → unsigned long → long → unsigned int → int，按「能装下全部值」的方向转换。<br><strong>关键结论：</strong><code>int</code> 与 <code>unsigned int</code> 比较时，<code>int</code> 会被转成 <code>unsigned int</code>，所以 <code>-1 &lt; 1u</code> 为假。</div>`
  },
  {
    id: 'printf', kicker: 'FORMAT', title: 'printf / scanf 格式说明', hue: '#ffb020',
    html: `
<p>格式串：<code>%[标志][宽度][.精度][长度]类型</code>。例：<code>%-8.3f</code> 表示左对齐、宽 8、保留 3 位小数。</p>
<div class="tbl"><table>
<thead><tr><th>说明</th><th>printf</th><th>scanf</th></tr></thead>
<tbody>
<tr><td>int</td><td class="mono">%d</td><td class="mono">%d（传 &amp;x）</td></tr>
<tr><td>unsigned</td><td class="mono">%u / %o / %x / %X</td><td class="mono">%u / %o / %x</td></tr>
<tr><td>long</td><td class="mono">%ld</td><td class="mono">%ld</td></tr>
<tr><td>long long</td><td class="mono">%lld</td><td class="mono">%lld</td></tr>
<tr><td>float / double</td><td class="mono">%f（float 自动提升为 double）</td><td class="mono">float 用 %f，double 必须用 %lf</td></tr>
<tr><td>char</td><td class="mono">%c</td><td class="mono">%c（不跳过空白！）</td></tr>
<tr><td>字符串</td><td class="mono">%s</td><td class="mono">%s（传字符数组名，不加 &amp;）</td></tr>
<tr><td>指针</td><td class="mono">%p</td><td class="mono">—</td></tr>
<tr><td>百分号</td><td class="mono">%%</td><td class="mono">%%</td></tr>
</tbody></table></div>
<div class="tbl"><table>
<thead><tr><th>写法</th><th>含义</th><th>示例（参数）→ 输出</th></tr></thead>
<tbody>
<tr><td class="mono">%5d</td><td>最小宽度 5，右对齐，不足补空格</td><td class="mono">printf("[%5d]", 42) → [   42]</td></tr>
<tr><td class="mono">%-5d</td><td>左对齐</td><td class="mono">printf("[%-5d]", 42) → [42   ]</td></tr>
<tr><td class="mono">%05d</td><td>用 0 补齐宽度</td><td class="mono">printf("%05d", 42) → 00042</td></tr>
<tr><td class="mono">%*d</td><td>宽度由参数给出</td><td class="mono">printf("[%*d]", 5, 42) → [   42]</td></tr>
<tr><td class="mono">%.3f</td><td>保留 3 位小数（四舍五入）</td><td class="mono">printf("%.3f", 3.14159) → 3.142</td></tr>
<tr><td class="mono">%8.2f</td><td>宽 8、2 位小数</td><td class="mono">printf("[%8.2f]", 3.14159) → [    3.14]</td></tr>
<tr><td class="mono">%.3s</td><td>最多输出 3 个字符</td><td class="mono">printf("%.3s", "abcdef") → abc</td></tr>
<tr><td class="mono">%+d / % d</td><td>强制显示正负号 / 正数前留空格</td><td class="mono">printf("%+d", 5) → +5</td></tr>
<tr><td class="mono">%#x / %#o</td><td>加 0x / 0 前缀</td><td class="mono">printf("%#x", 255) → 0xff</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>scanf 陷阱：</strong>格式串里的普通字符（如 <code>"%d,%d"</code> 中的逗号）必须原样输入；<code>%c</code> 会读入残留的换行符，前面加空格（<code>" %c"</code>）可跳过空白；<code>scanf</code> 返回<strong>成功匹配并赋值的项数</strong>，不是读入的字符数；输入失败或到文件尾返回 <code>EOF</code>。</div>`
  },
  {
    id: 'escapes', kicker: 'ESCAPES', title: '转义字符与 ASCII 关键值', hue: '#ff2d78',
    html: `
<div class="tbl"><table>
<thead><tr><th>转义</th><th>含义</th><th>ASCII / 说明</th></tr></thead>
<tbody>
<tr><td class="mono">\\0</td><td>空字符 NUL</td><td class="num">0</td></tr>
<tr><td class="mono">\\n</td><td>换行</td><td class="num">10</td></tr>
<tr><td class="mono">\\t</td><td>水平制表</td><td class="num">9</td></tr>
<tr><td class="mono">\\r</td><td>回车</td><td class="num">13</td></tr>
<tr><td class="mono">\\b</td><td>退格</td><td class="num">8</td></tr>
<tr><td class="mono">\\f</td><td>换页</td><td class="num">12</td></tr>
<tr><td class="mono">\\v</td><td>垂直制表</td><td class="num">11</td></tr>
<tr><td class="mono">\\a</td><td>响铃</td><td class="num">7</td></tr>
<tr><td class="mono">\\\\</td><td>反斜杠</td><td class="num">92</td></tr>
<tr><td class="mono">\\' / \\"</td><td>单引号 / 双引号</td><td class="num">39 / 34</td></tr>
<tr><td class="mono">\\?</td><td>问号（防止三字母词）</td><td class="num">63</td></tr>
<tr><td class="mono">\\ddd</td><td>1~3 位八进制</td><td class="mono">'\\101' = 'A'，'\\0' = 0</td></tr>
<tr><td class="mono">\\xhh</td><td>十六进制（可继续吃后续十六进制数字）</td><td class="mono">'\\x41' = 'A'</td></tr>
</tbody></table></div>
<div class="tbl"><table>
<thead><tr><th>字符</th><th>ASCII</th><th>字符</th><th>ASCII</th><th>字符</th><th>ASCII</th></tr></thead>
<tbody>
<tr><td class="mono">'0'</td><td class="num">48</td><td class="mono">'A'</td><td class="num">65</td><td class="mono">'a'</td><td class="num">97</td></tr>
<tr><td class="mono">'9'</td><td class="num">57</td><td class="mono">'Z'</td><td class="num">90</td><td class="mono">'z'</td><td class="num">122</td></tr>
<tr><td class="mono">空格</td><td class="num">32</td><td class="mono">'a' - 'A'</td><td class="num">32</td><td class="mono">'0' → 数字</td><td class="mono">c - '0'</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>字符常量与字符串：</strong><code>'a'</code> 是 <code>int</code> 类型（C 语言中 <code>sizeof('a') == sizeof(int)</code>）；<code>"a"</code> 是 <code>char[2]</code>，含结尾 <code>\\0</code>。八进制转义最多吃 3 位数字，十六进制转义会尽可能多吃（<code>"\\x41" "B"</code> 分开写才安全）。</div>`
  },
  {
    id: 'decl', kicker: 'DECLARATIONS', title: '指针与数组声明读法', hue: '#8b5cf6',
    html: `
<p><strong>右左法则：</strong>从标识符出发，先向右看，再向左看；遇到括号就调头。核心区别：<code>[]</code> 与 <code>()</code> 的优先级高于 <code>*</code>。</p>
<div class="tbl"><table>
<thead><tr><th>声明</th><th>读法 / 含义</th><th>sizeof</th></tr></thead>
<tbody>
<tr><td class="mono">int *p[10]</td><td>数组，10 个元素，每个是指向 int 的指针（指针数组）</td><td class="mono">80（64 位）</td></tr>
<tr><td class="mono">int (*p)[10]</td><td>指针，指向「10 个 int 的数组」（数组指针）</td><td class="mono">8（64 位）</td></tr>
<tr><td class="mono">int (*f)(int, int)</td><td>函数指针：指向「参数为两个 int、返回 int」的函数</td><td class="mono">8（64 位）</td></tr>
<tr><td class="mono">int *f(int, int)</td><td>函数声明：参数为两个 int、返回 int* 的函数</td><td class="mono">—</td></tr>
<tr><td class="mono">int (*a[3])(int)</td><td>数组，3 个元素，每个是指向「int → int」函数的指针</td><td class="mono">24（64 位）</td></tr>
<tr><td class="mono">int *(*p[3])(int)</td><td>数组，3 个元素，每个是指向「int → int*」函数的指针</td><td class="mono">24（64 位）</td></tr>
<tr><td class="mono">char *(*fp)(char *, const char *)</td><td>函数指针：参数 (char*, const char*)，返回 char*</td><td class="mono">8（64 位）</td></tr>
<tr><td class="mono">int a[3][4]</td><td>3 行 4 列的二维数组；a[i] 是「4 个 int 的数组」</td><td class="mono">48</td></tr>
<tr><td class="mono">int **p</td><td>二级指针：指向「指向 int 的指针」</td><td class="mono">8（64 位）</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>数组名：</strong>在大多数表达式中退化为指向首元素的指针；两个例外——<code>sizeof(a)</code> 得到整个数组的字节数，<code>&amp;a</code> 的类型是「指向整个数组的指针」（如 <code>int (*)[5]</code>），加 1 跳过整个数组。<code>a + 1</code> 与 <code>&amp;a + 1</code> 差的不是同一个量。</div>`
  },
  {
    id: 'stdlib', kicker: 'LIBRARY', title: '常用库函数速查', hue: '#16c784',
    html: `
<div class="cheat-kv">
<div class="kv"><b>strlen(s)</b><span>返回字符串长度，不含结尾 \\0；s 必须是以 \\0 结尾的字符数组或字面量。</span></div>
<div class="kv"><b>strcpy(dst, src)</b><span>把 src 连同 \\0 复制到 dst，不检查越界；返回 dst。</span></div>
<div class="kv"><b>strncpy(dst, src, n)</b><span>最多复制 n 个字符；src 不足 n 时用 \\0 填满，src 长度 ≥ n 时结果可能没有 \\0。</span></div>
<div class="kv"><b>strcmp(a, b)</b><span>按字符编码逐个比较，相等返回 0，a&gt;b 返回正数，a&lt;b 返回负数。</span></div>
<div class="kv"><b>strcat(dst, src)</b><span>把 src 追加到 dst 末尾，不检查越界。</span></div>
<div class="kv"><b>strchr(s, c) / strstr(s, t)</b><span>查找字符 / 子串，返回首次出现的指针，找不到返回 NULL。</span></div>
<div class="kv"><b>memcpy(dst, src, n)</b><span>复制 n 字节，区域不能重叠；memmove 允许重叠。</span></div>
<div class="kv"><b>memset(s, c, n)</b><span>把 n 字节全部设为 c（按字节）。int a[10] 全 0 可以，全 1 不行。</span></div>
<div class="kv"><b>malloc(size) / calloc(n, size) / realloc(p, size)</b><span>堆内存分配；失败返回 NULL；free 后指针应置 NULL。calloc 会把内存清零。</span></div>
<div class="kv"><b>atoi(s) / atof(s) / strtol(s, &amp;end, base)</b><span>字符串转数值；strtol 可检测非法字符与进制。</span></div>
<div class="kv"><b>abs(x) / labs(x) / fabs(x)</b><span>int / long / double 绝对值（fabs 在 math.h）。</span></div>
<div class="kv"><b>isalpha / isdigit / isalnum / isspace / isupper / islower / toupper / tolower</b><span>ctype.h 字符判断与转换；参数应是 unsigned char 或 EOF。</span></div>
<div class="kv"><b>sqrt / pow / sin / cos / fabs / floor / ceil / fmod</b><span>math.h 数学函数，链接时可能需 -lm。</span></div>
<div class="kv"><b>qsort(base, n, size, cmp) / bsearch</b><span>stdlib.h 排序与二分查找；cmp 返回负数/0/正数。</span></div>
<div class="kv"><b>rand() / srand(seed) / RAND_MAX</b><span>伪随机数；<code>rand() % n</code> 取 0~n-1；srand((unsigned)time(NULL)) 播种。</span></div>
</div>
<div class="note note--key"><strong>字符串必须带 <code>\\0</code>：</strong>手动逐字符赋值的字符数组（如 <code>char s[3] = {'a','b','c'};</code>）没有终止符，传给 <code>printf("%s")</code>、<code>strlen</code> 会越界读取，属未定义行为。</div>`
  },
  {
    id: 'file', kicker: 'FILE I/O', title: '文件操作函数与打开模式', hue: '#0ea5e9',
    html: `
<p>缓冲文件系统：<code>FILE *fp = fopen(路径, 模式);</code> 失败返回 <code>NULL</code>；用完必须 <code>fclose(fp)</code>（刷新缓冲区、释放资源）。</p>
<div class="tbl"><table>
<thead><tr><th>模式</th><th>文件不存在</th><th>文件已存在</th><th>读</th><th>写</th></tr></thead>
<tbody>
<tr><td class="mono">"r"</td><td>失败（NULL）</td><td>打开，从头读</td><td>✓</td><td>✗</td></tr>
<tr><td class="mono">"w"</td><td>创建</td><td><strong>截断为空</strong></td><td>✗</td><td>✓</td></tr>
<tr><td class="mono">"a"</td><td>创建</td><td>保留内容，写到末尾</td><td>✗</td><td>✓（追加）</td></tr>
<tr><td class="mono">"r+"</td><td>失败</td><td>从头读写</td><td>✓</td><td>✓</td></tr>
<tr><td class="mono">"w+"</td><td>创建</td><td><strong>截断为空</strong></td><td>✓</td><td>✓</td></tr>
<tr><td class="mono">"a+"</td><td>创建</td><td>保留内容，读任意位置、写只能末尾</td><td>✓</td><td>✓（追加）</td></tr>
</tbody></table></div>
<div class="tbl"><table>
<thead><tr><th>函数</th><th>作用</th><th>返回值 / 注意点</th></tr></thead>
<tbody>
<tr><td class="mono">fgetc(fp) / getc(fp)</td><td>读一个字符</td><td>返回 int（unsigned char 或 EOF=-1）</td></tr>
<tr><td class="mono">fputc(c, fp) / putc(c, fp)</td><td>写一个字符</td><td>成功返回写入的字符，失败返回 EOF</td></tr>
<tr><td class="mono">fgets(buf, n, fp)</td><td>最多读 n-1 个字符，遇到换行停止（换行会读入），末尾补 \\0</td><td>成功返回 buf，失败返回 NULL</td></tr>
<tr><td class="mono">fputs(s, fp)</td><td>写字符串（不自动加换行）</td><td>成功返回非负数</td></tr>
<tr><td class="mono">fread(ptr, size, count, fp)</td><td>读 count 个 size 字节的元素</td><td>返回实际读到的元素个数</td></tr>
<tr><td class="mono">fwrite(ptr, size, count, fp)</td><td>写 count 个 size 字节的元素</td><td>返回实际写出的元素个数</td></tr>
<tr><td class="mono">fprintf(fp, fmt, ...) / fscanf(fp, fmt, ...)</td><td>格式化写 / 读</td><td>fscanf 返回成功赋值的项数，末尾返回 EOF</td></tr>
<tr><td class="mono">fseek(fp, offset, whence)</td><td>定位：SEEK_SET(0) 文件头、SEEK_CUR(1) 当前位置、SEEK_END(2) 文件尾</td><td>成功返回 0，失败返回非 0</td></tr>
<tr><td class="mono">ftell(fp) / rewind(fp)</td><td>当前偏移量 / 回到文件头（等价 fseek(fp, 0, SEEK_SET) 并清错误标志）</td><td>ftell 返回 long</td></tr>
<tr><td class="mono">feof(fp) / ferror(fp)</td><td>是否已到文件尾 / 是否出错</td><td><strong>feof 只有在尝试读越界之后才为真</strong></td></tr>
<tr><td class="mono">clearerr(fp)</td><td>清除文件尾与错误标志</td><td>—</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>经典错误：</strong><code>while (!feof(fp)) { c = fgetc(fp); putchar(c); }</code> 会多输出一个字符（EOF 被当字符输出或 0xFF）。正确写法：<code>while ((c = fgetc(fp)) != EOF) putchar(c);</code> 或检查 fgets / fread 的返回值。</div>`
  },
  {
    id: 'macro', kicker: 'PREPROCESSOR', title: '预处理与宏陷阱', hue: '#d97706',
    html: `
<div class="cheat-kv">
<div class="kv"><b>#define 宏</b><span>预处理阶段做纯文本替换，不分配内存、不做类型检查、不计算。</span></div>
<div class="kv"><b>#include &lt;file&gt;</b><span>在系统头文件目录查找（标准库）。</span></div>
<div class="kv"><b>#include "file"</b><span>先在当前源文件所在目录查找，找不到再去系统目录。</span></div>
<div class="kv"><b>#undef 名字</b><span>取消已定义的宏，之后可以重新定义。</span></div>
<div class="kv"><b>#if / #ifdef / #ifndef / #elif / #else / #endif</b><span>条件编译；配合 #define 做开关与头文件保护。</span></div>
<div class="kv"><b># 运算符</b><span>把宏参数变成字符串字面量：<code>#define STR(x) #x</code> → <code>STR(1+2)</code> 得 <code>"1+2"</code>。</span></div>
<div class="kv"><b>## 运算符</b><span>把两个记号拼接成一个：<code>#define CAT(a,b) a##b</code> → <code>CAT(12,34)</code> 得 <code>1234</code>。</span></div>
<div class="kv"><b>预定义宏</b><span><code>__FILE__</code> 当前文件名、<code>__LINE__</code> 当前行号、<code>__DATE__</code>、<code>__TIME__</code>、<code>__func__</code>（C99，函数内可用）。</span></div>
</div>
<div class="tbl"><table>
<thead><tr><th>错误写法</th><th>展开结果</th><th>修正</th></tr></thead>
<tbody>
<tr><td class="mono">#define SQ(x) x*x</td><td class="mono">SQ(1+2) → 1+2*1+2 = 5</td><td class="mono">#define SQ(x) ((x)*(x))</td></tr>
<tr><td class="mono">#define MAX(a,b) a&gt;b?a:b</td><td class="mono">MAX(i++,j++) 副作用、优先级错</td><td class="mono">#define MAX(a,b) ((a)&gt;(b)?(a):(b))</td></tr>
<tr><td class="mono">#define N 2+3</td><td class="mono">N*N → 2+3*2+3 = 11</td><td class="mono">#define N (2+3)</td></tr>
<tr><td class="mono">#define ADD(a,b) a+b;</td><td class="mono">多出分号，if 后出错</td><td class="mono">去掉分号；多条语句用 do { } while (0) 包裹</td></tr>
<tr><td class="mono">#define TWICE(x) ((x)+(x))</td><td class="mono">TWICE(i++) 修改 i 两次，未定义行为</td><td class="mono">改用内联函数或临时变量</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>宏 vs 函数：</strong>宏在预处理阶段展开，没有调用开销，但会带来优先级、副作用与代码膨胀问题；函数有类型检查与参数求值一次的保护。带参宏的参数最好整体加括号，整个宏体也加括号。</div>`
  },
  {
    id: 'ub', kicker: 'TRAPS', title: '未定义行为与高频陷阱清单', hue: '#e11d48',
    html: `
<p>以下写法在 C 标准中属于<strong>未定义行为（UB）</strong>或<strong>未指定行为</strong>，考试中常以「输出是什么」出现，正确回答是「无法确定 / 未定义」。</p>
<div class="tbl"><table>
<thead><tr><th>类别</th><th>陷阱写法</th><th>说明</th></tr></thead>
<tbody>
<tr><td>求值顺序</td><td class="mono">i++ + ++i；f(i++, i++)；printf("%d %d", f(), g())</td><td>同一标量被修改两次且中间无序列点 → UB；函数参数求值顺序未指定</td></tr>
<tr><td>有符号溢出</td><td class="mono">INT_MAX + 1</td><td>有符号整数溢出是 UB；无符号溢出定义为模 2^n 回绕</td></tr>
<tr><td>数组越界</td><td class="mono">a[n] 访问 a[n]，int a[5]; a[5] = 0;</td><td>越界读写 UB；合法下标 0 ~ n-1</td></tr>
<tr><td>悬空指针</td><td class="mono">free(p); *p；return &amp;local;</td><td>访问已释放内存 / 返回局部变量地址 → UB</td></tr>
<tr><td>未初始化</td><td class="mono">int x; printf("%d", x);</td><td>局部自动变量未初始化，值不确定（静态变量默认 0）</td></tr>
<tr><td>字符串字面量</td><td class="mono">char *p = "abc"; p[0] = 'A';</td><td>修改字面量 UB；应写 char p[] = "abc"</td></tr>
<tr><td>缺少终止符</td><td class="mono">char s[3] = {'a','b','c'}; strlen(s);</td><td>没有 \\0，字符串函数越界 → UB</td></tr>
<tr><td>除零 / 取模零</td><td class="mono">x / 0；x % 0</td><td>UB；整数除零直接崩溃</td></tr>
<tr><td>移位</td><td class="mono">x &lt;&lt; 32（int 为 32 位）；x &lt;&lt; -1</td><td>移位位数 ≥ 类型宽度或为负 → UB；负数左移也是 UB</td></tr>
<tr><td>格式串不匹配</td><td class="mono">printf("%d", 3.14)；printf("%s", 'a')</td><td>格式符与实参类型不匹配 → UB</td></tr>
<tr><td>scanf 忘取地址</td><td class="mono">scanf("%d", x);</td><td>把 x 的值当地址 → UB（段错误）；字符数组名例外</td></tr>
<tr><td>野指针</td><td class="mono">int *p; *p = 1;</td><td>未初始化指针解引用 → UB</td></tr>
<tr><td>浮点循环</td><td class="mono">for (double x = 0; x != 1; x += 0.1)</td><td>0.1 无法精确表示，可能永不相等</td></tr>
<tr><td>修改 const</td><td class="mono">const int x = 1; *(int *)&amp;x = 2;</td><td>UB</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>考试答题技巧：</strong>看到 <code>i++ + ++i</code>、<code>a[i] = i++</code>、<code>printf("%d", f(), g())</code>、<code>char *p = "abc"; p[0]='x';</code> 这类写法，先想是不是 UB / 未指定；选项里出现「未定义行为 / 无法确定 / 因编译器而异」往往就是正确答案。</div>`
  },
  {
    id: 'bits', kicker: 'BIT HACKS', title: '位运算技巧与整数性质', hue: '#06b6d4',
    html: `
<div class="tbl"><table>
<thead><tr><th>表达式</th><th>作用</th><th>备注</th></tr></thead>
<tbody>
<tr><td class="mono">x &amp; (x - 1)</td><td>清除 x 的最低位 1</td><td>循环可统计 1 的个数；结果为 0 说明 x 是 2 的幂（x &gt; 0）</td></tr>
<tr><td class="mono">x &amp; -x</td><td>取出最低位的 1（lowbit）</td><td>树状数组的基础操作</td></tr>
<tr><td class="mono">x | (1 &lt;&lt; k)</td><td>把第 k 位置 1</td><td>位编号从 0 开始</td></tr>
<tr><td class="mono">x &amp; ~(1 &lt;&lt; k)</td><td>把第 k 位清 0</td><td>~ 按位取反</td></tr>
<tr><td class="mono">x ^ (1 &lt;&lt; k)</td><td>把第 k 位取反</td><td>异或两次还原</td></tr>
<tr><td class="mono">(x &gt;&gt; k) &amp; 1</td><td>取第 k 位</td><td>判断奇偶：x &amp; 1</td></tr>
<tr><td class="mono">x &lt;&lt; k / x &gt;&gt; k</td><td>乘以 / 除以 2^k</td><td>无符号右移是逻辑右移（高位补 0）；有符号负数右移是实现定义（通常算术右移补 1）</td></tr>
<tr><td class="mono">a ^ b</td><td>不进位加法</td><td>交换两数：a^=b; b^=a; a^=b;（同址时归零，慎用）</td></tr>
<tr><td class="mono">~x + 1</td><td>补码下等于 -x</td><td>理解补码表示</td></tr>
<tr><td class="mono">x &amp; 0x0F / x &gt;&gt; 4</td><td>取低 4 位 / 高 4 位</td><td>十六进制与二进制互转</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>补码速记：</strong>32 位 int 的 -1 内存为 <code>0xFFFFFFFF</code>；<code>~0 == -1</code>；<code>INT_MIN = -2147483648 = 0x80000000</code>；<code>-INT_MIN</code> 溢出（UB）。无符号数与有符号数混合运算时，有符号数先转成无符号数。</div>`
  }
,
  {
    id: 'oop', kicker: 'OOP', title: '类与对象要点', hue: '#2563eb',
    html: `
<div class="tbl"><table>
<thead><tr><th>主题</th><th>要点</th></tr></thead>
<tbody>
<tr><td>访问控制</td><td><code>class</code> 默认 private，<code>struct</code> 默认 public；private 仅类内 / 友元可访问，protected 派生类可访问，public 类外可访问</td></tr>
<tr><td>构造 / 析构</td><td>构造：与类同名、无返回类型、可重载、自动调用；析构：<code>~类名()</code>、无参、不可重载</td></tr>
<tr><td>调用顺序</td><td>构造：基类 → 成员对象（按声明顺序）→ 自身函数体；析构顺序完全相反</td></tr>
<tr><td>拷贝构造</td><td><code>T(const T&amp;)</code>；用对象初始化、按值传参、按值返回时调用；默认浅拷贝</td></tr>
<tr><td>const 成员</td><td>不修改非 mutable 成员；const 对象只能调用 const 成员函数；const / 引用成员必须在初始化列表初始化</td></tr>
<tr><td>static 成员</td><td>数据成员全类共享、类外定义；静态成员函数无 this，只能访问静态成员</td></tr>
<tr><td>this</td><td>非静态成员函数隐含指针，指向当前对象；<code>return *this;</code> 支持链式调用</td></tr>
<tr><td>friend</td><td>非成员、可访问私有成员；单向、不传递、不继承</td></tr>
</tbody></table></div>`
  },
  {
    id: 'opover', kicker: 'OPERATOR', title: '运算符重载速查', hue: '#0891b2',
    html: `
<div class="tbl"><table>
<thead><tr><th>表达式</th><th>成员写法</th><th>友元写法</th></tr></thead>
<tbody>
<tr><td class="mono">a + b</td><td><code>T operator+(const T &amp;b) const</code></td><td><code>friend T operator+(const T &amp;a, const T &amp;b)</code></td></tr>
<tr><td class="mono">a += b</td><td><code>T&amp; operator+=(const T &amp;b)</code></td><td>—</td></tr>
<tr><td class="mono">++a</td><td><code>T&amp; operator++()</code></td><td>—</td></tr>
<tr><td class="mono">a++</td><td><code>T operator++(int)</code></td><td>—</td></tr>
<tr><td class="mono">-a</td><td><code>T operator-() const</code></td><td><code>friend T operator-(const T &amp;a)</code></td></tr>
<tr><td class="mono">cout &lt;&lt; a</td><td>不可行</td><td><code>friend ostream&amp; operator&lt;&lt;(ostream &amp;os, const T &amp;a)</code></td></tr>
<tr><td class="mono">cin &gt;&gt; a</td><td>不可行</td><td><code>friend istream&amp; operator&gt;&gt;(istream &amp;is, T &amp;a)</code></td></tr>
</tbody></table></div>
<div class="note note--key"><strong>不能重载：</strong><code>.</code> <code>::</code> <code>.*</code> <code>?:</code> <code>sizeof</code>。重载不改变优先级、结合性、操作数个数，不能创造新运算符。后置 ++ 的 int 是哑元；前置返回引用，后置按值返回旧值。</div>`
  },
  {
    id: 'inherit', kicker: 'INHERITANCE', title: '继承、多态与虚函数', hue: '#9333ea',
    html: `
<div class="tbl"><table>
<thead><tr><th>继承方式</th><th>基类 public</th><th>基类 protected</th><th>基类 private</th></tr></thead>
<tbody>
<tr><td>public</td><td>public</td><td>protected</td><td>不可访问</td></tr>
<tr><td>protected</td><td>protected</td><td>protected</td><td>不可访问</td></tr>
<tr><td>private</td><td>private</td><td>private</td><td>不可访问</td></tr>
</tbody></table></div>
<div class="note note--key"><strong>多态三条件：</strong>继承 + 基类虚函数 + 派生类重写 + 基类指针 / 引用调用。<br><strong>虚析构：</strong>多态基类析构函数必须是 virtual，否则 <code>delete 基类指针</code> 不会调用派生类析构。<br><strong>纯虚函数：</strong><code>virtual void f() = 0;</code>，含纯虚函数的类是抽象类，不能实例化。<br><strong>对象切片：</strong><code>Base b = derived;</code> 只拷贝基类部分，多态失效。<br><strong>重载 / 重写 / 隐藏：</strong>重载看参数（同作用域）；重写要求签名相同 + 基类 virtual；派生类同名函数隐藏基类全部同名函数。</div>`
  },
  {
    id: 'stl', kicker: 'STL', title: 'STL 容器与迭代器对比', hue: '#0f766e',
    html: `
<div class="tbl"><table>
<thead><tr><th>容器</th><th>底层</th><th>访问</th><th>插入 / 删除</th><th>有序</th></tr></thead>
<tbody>
<tr><td class="mono">vector</td><td>动态数组</td><td>O(1)</td><td>尾 O(1) 均摊，中间 O(n)</td><td>否</td></tr>
<tr><td class="mono">deque</td><td>分段数组</td><td>O(1)</td><td>首尾 O(1)</td><td>否</td></tr>
<tr><td class="mono">list</td><td>双向链表</td><td>不支持</td><td>已知位置 O(1)</td><td>否</td></tr>
<tr><td class="mono">map / set</td><td>红黑树</td><td>—</td><td>O(log n)</td><td>按 key 升序</td></tr>
<tr><td class="mono">unordered_map / set</td><td>哈希表</td><td>—</td><td>平均 O(1)</td><td>无序</td></tr>
<tr><td class="mono">stack</td><td>deque（适配器）</td><td>仅 top</td><td>O(1)</td><td>—</td></tr>
<tr><td class="mono">queue</td><td>deque（适配器）</td><td>front / back</td><td>O(1)</td><td>—</td></tr>
<tr><td class="mono">priority_queue</td><td>vector（适配器）</td><td>仅 top</td><td>O(log n)</td><td>默认大顶堆</td></tr>
</tbody></table></div>
<div class="note note--warn"><strong>迭代器失效：</strong>vector 插入 / 删除后位置及之后的迭代器失效（扩容全部失效）；list 插入不失效，删除仅被删元素失效。常用算法：<code>sort / reverse / unique / lower_bound / upper_bound / find / max_element</code>，需 <code>#include &lt;algorithm&gt;</code>。</div>`
  }
];
