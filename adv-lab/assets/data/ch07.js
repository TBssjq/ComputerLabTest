/* 第 7 章 · 函数（大纲七） */
window.CDATA = window.CDATA || { chapters: [], cheats: [] };

window.CDATA.chapters.push({
  id: 7,
  glyph: '07',
  hue: '#ff6b35',
  title: '函数',
  outlineNo: '七',
  subtitle: '值传递 · 递归 · static · 存储类别',
  tagline: '形参只是副本、数组传的是地址、static 只初始化一次、参数求值顺序未指定',
  lead: '函数这一章真正的考点不是「怎么写函数」，而是「参数怎么传、变量活多久、递归怎么展开」。static 局部变量、值传递与地址传递、递归输出顺序是三大高频题型。',
  exam: { note: '本章递归题建议手动画出调用栈，标出每一层的返回值。' },
  outline: [
    '库函数的正确调用。',
    '函数的定义方法。',
    '函数的类型和返回值。',
    '形式参数与实际参数，参数值的传递。',
    '函数的正确调用，嵌套调用，递归调用。',
    '局部变量和全局变量。',
    '变量的存储类别（自动，静态，寄存器，外部），变量的作用域和生存期。'
  ],
  sections: [
    {
      id: 'call', kicker: '调用', title: '值传递、数组参数与返回值',
      html: `
<p class="lead">C 语言所有参数都是<strong>值传递</strong>：调用时把实参的值拷贝给形参，函数内改形参不影响实参。想修改实参，必须传指针。</p>
<script type="text/c" data-title="值传递 vs 指针传递">
void bad_swap(int a, int b)  { int t = a; a = b; b = t; }       /* 改的是副本，实参不变 */
void good_swap(int *a, int *b) { int t = *a; *a = *b; *b = t; } /* 通过地址修改实参 */
/* 数组名作实参时传的是首元素地址，形参 int a[] 等价于 int *a */
</script>
<div class="note note--warn"><strong>参数求值顺序未指定：</strong><code>printf("%d %d", f(), g())</code> 中先调用 f 还是 g 由编译器决定（常见从右到左），不是未定义行为，但不要依赖它。<br><strong>函数不能嵌套定义</strong>，只能嵌套调用；调用前必须有函数声明或定义。</div>`
    },
    {
      id: 'storage', kicker: '存储类别', title: '变量的作用域、生存期与存储类别',
      html: `
<div class="tbl"><table>
<thead><tr><th>存储类别</th><th>存放位置</th><th>生存期</th><th>默认初值</th><th>作用域</th></tr></thead>
<tbody>
<tr><td class="mono">auto（局部）</td><td>栈</td><td>函数调用期间</td><td>不确定（垃圾值）</td><td>所在块</td></tr>
<tr><td class="mono">static 局部</td><td>静态区</td><td>整个程序运行期间</td><td>0</td><td>所在块（值跨调用保留）</td></tr>
<tr><td class="mono">register</td><td>尽量放寄存器</td><td>所在块</td><td>不确定</td><td>所在块（不能取地址）</td></tr>
<tr><td class="mono">extern / 全局</td><td>静态区</td><td>整个程序运行期间</td><td>0</td><td>从定义处到文件末尾（可跨文件）</td></tr>
</tbody></table></div>
<script type="text/c" data-title="static 局部变量：只初始化一次">
#include <stdio.h>

int f(int x)
{
    static int s = 0;   /* 只在第一次调用前初始化 */
    s += x;             /* 每次调用都在上一次的值上累加 */
    return s;
}
/* f(1)=1, f(2)=3, f(3)=6 */
</script>
<div class="note note--key"><strong>局部变量屏蔽全局变量：</strong>块内定义了与全局变量同名的局部变量时，块内访问的是局部变量；离开块后恢复访问全局变量。</div>`
    }
  ],
  questions: [
    {
      n: 1, type: 'single', diff: 3, point: '值传递',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nvoid swap(int a, int b)\n{\n    int t = a; a = b; b = t;\n}\nint main(void)\n{\n    int x = 1, y = 2;\n    swap(x, y);\n    printf("%d %d\\n", x, y);\n    return 0;\n}',
      expect: '1 2',
      opts: ['1 2', '2 1', '2 2', '编译错误'],
      ans: 'A',
      why: 'C 的参数传递是值传递：swap 里交换的只是形参副本，实参 x、y 不受影响。要交换必须传指针：<code>void swap(int *a, int *b)</code>。'
    },
    {
      n: 2, type: 'blank', diff: 4, point: '递归阶乘',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint f(int n)\n{\n    return n <= 1 ? 1 : n * f(n - 1);\n}\nint main(void)\n{\n    printf("%d\\n", f(5));\n    return 0;\n}',
      expect: '120',
      ans: ['120'],
      accept: [['120']],
      why: '<code>f(5) = 5 × 4 × 3 × 2 × 1 = 120</code>。递归出口 <code>n &lt;= 1</code> 返回 1。'
    },
    {
      n: 3, type: 'blank', diff: 4, point: 'static 局部变量',
      stem: '写出下面程序的输出（三个整数，空格分隔）。',
      code: '#include <stdio.h>\nint f(int x)\n{\n    static int s = 0;\n    s += x;\n    return s;\n}\nint main(void)\n{\n    int a = f(1);\n    int b = f(2);\n    int c = f(3);\n    printf("%d %d %d\\n", a, b, c);\n    return 0;\n}',
      expect: '1 3 6',
      ans: ['1 3 6'],
      accept: [['1 3 6']],
      why: '<code>static</code> 局部变量只初始化一次，函数返回后值仍保留：f(1) 后 s=1 返回 1；f(2) 后 s=3 返回 3；f(3) 后 s=6 返回 6。'
    },
    {
      n: 4, type: 'single', diff: 5, point: '参数求值顺序',
      stem: '关于 `printf("%d %d\\n", f(), g());`（f、g 是两个会输出字符的函数），下列说法正确的是：',
      opts: [
        '一定先调用 f 再调用 g',
        '一定先调用 g 再调用 f',
        '先调用哪个未指定，不同编译器可能不同',
        '先调用哪个属于未定义行为'
      ],
      ans: 'C',
      why: 'C 标准没有规定函数实参的求值顺序（unspecified behavior），编译器可以从右到左（常见）或从左到右求值。它不是未定义行为，但输出依赖实现，写代码时不要依赖参数求值顺序。'
    },
    {
      n: 5, type: 'blank', diff: 5, point: '递归统计二进制 1 的个数',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint f(int n)\n{\n    return n ? f(n / 2) + n % 2 : 0;\n}\nint main(void)\n{\n    printf("%d\\n", f(13));\n    return 0;\n}',
      expect: '3',
      ans: ['3'],
      accept: [['3']],
      why: '<code>f(13) = f(6) + 1</code>，<code>f(6) = f(3) + 0</code>，<code>f(3) = f(1) + 1</code>，<code>f(1) = f(0) + 1 = 1</code>，合计 3。13 = 1101₂，正好有 3 个 1——这个递归在统计 n 的二进制中 1 的个数。'
    },
    {
      n: 6, type: 'single', diff: 4, point: '数组作函数参数',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nvoid f(int a[], int n)\n{\n    int i;\n    for (i = 0; i < n; i++) a[i] *= 2;\n}\nint main(void)\n{\n    int a[3] = {1, 2, 3};\n    f(a, 3);\n    printf("%d %d %d\\n", a[0], a[1], a[2]);\n    return 0;\n}',
      expect: '2 4 6',
      opts: ['1 2 3', '2 4 6', '2 2 2', '编译错误'],
      ans: 'B',
      why: '数组作参数传递的是首元素地址，函数内 <code>a[i] *= 2</code> 修改的就是 main 中的数组，输出 2 4 6。形参里的 <code>int a[]</code> 等价于 <code>int *a</code>。'
    },
    {
      n: 7, type: 'blank', diff: 4, point: '递归斐波那契',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nint f(int n)\n{\n    if (n <= 1) return n;\n    return f(n - 1) + f(n - 2);\n}\nint main(void)\n{\n    printf("%d\\n", f(6));\n    return 0;\n}',
      expect: '8',
      ans: ['8'],
      accept: [['8']],
      why: 'f(0)=0，f(1)=1，f(2)=1，f(3)=2，f(4)=3，f(5)=5，f(6)=8。'
    },
    {
      n: 8, type: 'single', diff: 4, point: '函数声明',
      stem: '下列关于函数声明与定义的说法，正确的是：',
      opts: [
        '函数声明中必须写出形参的名字',
        '`int f(int);` 是合法的函数声明，形参名可以省略',
        '函数定义可以嵌套在其他函数内部',
        '没有函数声明也可以在任何位置调用任意函数'
      ],
      ans: 'B',
      why: '函数声明（原型）只需给出返回类型、函数名和形参类型，形参名可以省略，如 <code>int f(int);</code>。函数定义不能嵌套；调用前必须有声明或定义，C99 起不再允许隐式函数声明。'
    },
    {
      n: 9, type: 'blank', diff: 5, point: '递归输出顺序',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nvoid f(int n)\n{\n    if (n > 0) {\n        printf("%d", n);\n        f(n - 1);\n        printf("%d", n);\n    }\n}\nint main(void)\n{\n    f(3);\n    return 0;\n}',
      expect: '321123',
      ans: ['321123'],
      accept: [['321123']],
      why: '先输出 3，递归 f(2) 输出 2，递归 f(1) 输出 1，f(0) 直接返回，然后 f(1) 再输出 1，f(2) 再输出 2，f(3) 再输出 3，结果是 321123。'
    },
    {
      n: 10, type: 'single', diff: 4, point: '变量存储类别',
      stem: '关于变量的存储类别，下列说法**错误**的是：',
      opts: [
        '函数内的 `static` 局部变量在函数调用结束后仍然存在，值保留到下一次调用',
        '未初始化的 `static` 变量和全局变量会被自动初始化为 0',
        '`register` 变量不能使用 `&` 取地址',
        '`auto` 变量在程序整个运行期间都存在'
      ],
      ans: 'D',
      why: '<code>auto</code> 是自动变量（局部变量默认就是 auto），进入作用域时创建、离开时销毁，生存期只在函数调用期间；D 错误。A、B、C 都正确。'
    },
    {
      n: 11, type: 'blank', diff: 4, point: '递归与指针参数',
      stem: '写出下面程序的输出。',
      code: '#include <stdio.h>\nvoid f(int n, int *p)\n{\n    if (n > 0) {\n        *p += n;\n        f(n - 1, p);\n    }\n}\nint main(void)\n{\n    int x = 0;\n    f(4, &x);\n    printf("%d\\n", x);\n    return 0;\n}',
      expect: '10',
      ans: ['10'],
      accept: [['10']],
      why: 'f(4) 依次把 4、3、2、1 累加到 x，结果 10。'
    },
    {
      n: 12, type: 'single', diff: 4, point: '全局变量与局部变量屏蔽',
      stem: '下面程序的输出是：',
      code: '#include <stdio.h>\nint x = 10;\nvoid f(void)\n{\n    int x = 20;\n    printf("%d ", x);\n}\nint main(void)\n{\n    printf("%d ", x);\n    f();\n    printf("%d\\n", x);\n    return 0;\n}',
      expect: '10 20 10',
      opts: ['10 20 10', '10 20 20', '20 20 10', '10 10 10'],
      ans: 'A',
      why: 'main 中访问的是全局 x=10；f 中定义的局部 x 屏蔽了全局 x，输出 20；f 返回后 main 再输出全局 x 仍是 10。'
    },
    {
      n: 13, type: 'multi', diff: 4, point: '函数与变量说法',
      stem: '关于函数与变量，下列说法正确的有：',
      opts: [
        '实参到形参是值传递，形参的修改不影响实参本身',
        '数组名作实参时，传递的是首元素地址',
        '`static` 局部变量在函数返回后仍然存在',
        '`register` 变量可以用 `&` 取地址',
        'C 语言不允许函数嵌套定义'
      ],
      ans: 'ABCE',
      why: 'A、B、C、E 都正确。D 错：<code>register</code> 变量不能取地址（对 register 变量用 <code>&amp;</code> 是编译错误），因为寄存器没有内存地址。'
    },
    {
      n: 14, type: 'code', diff: 5, point: '递归快速幂',
      stem: '编写函数 `long long power(long long base, int exp)`，用**递归**计算 base 的 exp 次方（exp ≥ 0），要求时间复杂度为 O(log exp)：利用 `base^(2k) = (base^k)^2`、`base^(2k+1) = (base^k)^2 * base`。在 `main` 中读入 base（|base| ≤ 10）与 exp（0 ≤ exp ≤ 30），输出结果。',
      hint: '递归出口 `exp == 0` 返回 1；先求 `half = power(base, exp / 2)`，exp 为偶数返回 `half * half`，为奇数返回 `half * half * base`。',
      solution: '#include <stdio.h>\n\nlong long power(long long base, int exp)\n{\n    if (exp == 0) return 1;\n    long long half = power(base, exp / 2);\n    if (exp % 2 == 0) return half * half;\n    return half * half * base;\n}\n\nint main(void)\n{\n    long long base;\n    int exp;\n    if (scanf("%lld%d", &base, &exp) != 2) return 0;\n    printf("%lld\\n", power(base, exp));\n    return 0;\n}',
      keypoints: [
        '递归出口 `exp == 0` 返回 1',
        '先算 `half = power(base, exp / 2)`，避免重复递归（否则退化为 O(exp)）',
        '奇数时多乘一个 base',
        '返回值用 `long long`，输入用 `%lld`',
        '正确处理 exp = 0 与 base = 0'
      ],
      why: '考点：递归调用与分治。朴素递归 <code>power(base, exp - 1) * base</code> 是 O(exp)；本题要求每次把指数减半，用 half 的平方得到结果，复杂度 O(log exp)。'
    }
  ]
});
