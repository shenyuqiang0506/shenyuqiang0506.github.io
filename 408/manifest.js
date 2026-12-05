/**
 * 408 历年真题可视化清单（纯 408 真题交互演示，不含通用知识点动画或题库）
 *
 * 维护说明：
 * 1. 本清单严格只收录「408 计算机学科专业基础综合」历年真题的交互式可视化页面。
 * 2. 后续新增真题可视化时，只需将对应 HTML 文件放入 `408/` 目录，并在下方数组追加一项即可：
 *    - id:         唯一标识，建议格式 `<year>-<questionNo>`，例如 `'2020-41'`
 *    - year:       真题年份（数字），例如 `2020`
 *    - questionNo: 试卷题号（数字），例如 `41`
 *    - subject:    所属科目（`'数据结构' | '组成原理' | '操作系统' | '计算机网络'`）
 *    - qType:      题型（`'综合应用题' | '单项选择题'`）
 *    - score:      分值（数字）
 *    - title:      真题核心标题
 *    - approach:   演示所采用的解法 / 视角（可选）
 *    - summary:    一句话描述动画演示内容
 *    - tags:       知识点标签数组
 *    - complexity: `{ time: '...', space: '...' }`（可选）
 *    - file:       位于 `408/` 目录下的相对文件名，例如 `'2020_408.html'`
 *    - query:      可选的 URL 查询参数（不含 `?`），用于多题合一页面直达对应模式，例如 `'mode=2023'`
 */
window.EXAM_408_VISUALIZATIONS = [
  {
    id: '2019-41',
    year: 2019,
    questionNo: 41,
    subject: '数据结构',
    qType: '综合应用题',
    score: 13,
    title: '单链表首尾交替重排',
    approach: '空间 O(1) 暴力揪尾法',
    summary: '带头结点单链表 (a₁, a₂, …, aₙ) 原地重排为 (a₁, aₙ, a₂, aₙ₋₁, …)，分步动画演示找尾、断尾、牵线与推进全过程。',
    tags: ['单链表', '指针操作', '原地重排'],
    complexity: { time: 'O(n²)', space: 'O(1)' },
    file: '2019_408.html'
  },
  {
    id: '2021-41',
    year: 2021,
    questionNo: 41,
    subject: '数据结构',
    qType: '综合应用题',
    score: 15,
    title: '无向连通图 EL 路径判定',
    approach: '邻接矩阵按列累加求度（与 2023 真题同页切换）',
    summary: '判断无向连通图是否存在欧拉路径（奇度顶点数为 0 或 2），支持预设图例、点击矩阵翻转 0/1 自定义图与逐行代码同步高亮。',
    tags: ['邻接矩阵', '无向图', '欧拉路径', '图论模板'],
    complexity: { time: 'O(n²)', space: 'O(1)' },
    file: '408_2021_el_2023_k.html',
    query: 'mode=2021'
  },
  {
    id: '2022-41',
    year: 2022,
    questionNo: 41,
    subject: '数据结构',
    qType: '综合应用题',
    score: 13,
    title: '顺序存储二叉树判定 BST',
    approach: '中序遍历严格递增 + 全局前驱引用 int &pre',
    summary: '演示顺序存储数组 SqBiTNode[] 的 2*i+1 / 2*i+2 下标映射、递归调用栈回溯短路与中序前驱比较，含真题 T1/T2 及经典陷阱用例。',
    tags: ['二叉排序树', '顺序存储', '中序遍历', '递归'],
    complexity: { time: 'O(n)', space: 'O(h)' },
    file: '2022_408_bst_dfs_pre.html'
  },
  {
    id: '2023-41',
    year: 2023,
    questionNo: 41,
    subject: '数据结构',
    qType: '综合应用题',
    score: 13,
    title: '有向图 K 顶点统计与输出',
    approach: '邻接矩阵「行出列入」同步累加（与 2021 真题同页切换）',
    summary: '统计并输出有向图中出度大于入度的 K 顶点，动画同步对比行扫出度与列扫入度，支持点击矩阵自定义有向边。',
    tags: ['邻接矩阵', '有向图', '出度入度', '图论模板'],
    complexity: { time: 'O(n²)', space: 'O(1)' },
    file: '408_2021_el_2023_k.html',
    query: 'mode=2023'
  },
  {
    id: '2024-41',
    year: 2024,
    questionNo: 41,
    subject: '数据结构',
    qType: '综合应用题',
    score: 13,
    title: '判定有向图是否存在唯一拓扑序列',
    approach: '笔记公式清零版 / inDeg[] 数组 O(|V|²) 满分版',
    summary: '对比两种拓扑排序判定 uniquely(MGraph G) 实现，每轮统计入度为 0 的顶点数 zeroCnt，含唯一拓扑、菱形反例与有环死锁图例。',
    tags: ['拓扑排序', '有向图', '邻接矩阵', '入度'],
    complexity: { time: 'O(|V|²)', space: 'O(|V|)' },
    file: '2024_408.html'
  },
  {
    id: '2025-41',
    year: 2025,
    questionNo: 41,
    subject: '数据结构',
    qType: '综合应用题',
    score: 13,
    title: '数组后续最大乘积 calMulMax',
    approach: '暴力双循环保底解 / 倒序后缀最值 O(n) 最优解',
    summary: '计算 A[i] 与后续元素 A[j] (j ≥ i) 的最大乘积并写入 res[i]，支持双模式对比、负负得正跨度演示与自定义数组输入。',
    tags: ['数组', '后缀最值', '双模式对比', '贪心'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    file: '2025_408_calmulmax.html'
  },
  {
    id: '2026-41',
    year: 2026,
    questionNo: 41,
    subject: '数据结构',
    qType: '综合应用题',
    score: 15,
    title: 'BST 查找与 K 差值绝对值最小的所有结点',
    approach: '两遍中序遍历保底版 / 两遍 BST 顺藤摸瓜 O(h) 满分版',
    summary: '在二叉排序树中查找与目标值 K 差值绝对值最小的所有结点，双模式对比中序全遍历与 BST 剪枝路径，支持自定义 K 值及对称双解/精准命中演示。',
    tags: ['二叉排序树', 'BST 剪枝', '中序遍历', '双模式对比'],
    complexity: { time: 'O(h)', space: 'O(1)' },
    file: '2026_408_bst_k_vs_bst.html'
  }
];
