require('./offline.cjs');
const { search, loadKB, tokenize } = require('../server/kb/search');

// One target passage per question, numbered as in the bundled Python course.
const cases = [
  ['变量赋值时等号哪边是名字？', 1],
  ['变量名能以数字开头吗', 3],
  ['Python 关键字能当变量名吗', 3],
  ['x 从整数变成字符串的示例', 4],
  ['b = a 后改 a，为什么 b 不变？', 5],
  ['Which characters are legal in an identifier?', 3],
  ['常用内置数据类型表', 6],
  ['用 type 打印 3.14 的类型', 7],
  ['单引号和双引号有啥差别', 8],
  ['字符串拼接怎么写', 8],
  ['把 3.5 转成 float 的代码', 9],
  ['TypeError 字符串和数字混加', 10],
  ['条件判断怎么选择分支', 11],
  ['if elif 按分数输出及格', 12],
  ['else 后面要加冒号吗', 13],
  ['分支体缩进几个空格', 13],
  ['age 用 and 同时比较两个年龄界限', 14],
  ['判断相等为什么不能用赋值符号', 15],
  ['for 能遍历哪些序列', 16],
  ['range 设置步长的例子', 18],
  ['while 倒数输出 3 2 1 的代码', 19],
  ['break 和 continue 有什么区别', 20],
  ['跳过这一轮直接到下一次', 20],
  ['程序一直跑停不下来怎么办', 22],
];

function metrics(ranks) {
  const hits = k => ranks.filter(r => r > 0 && r <= k).length;
  const mrr = ranks.reduce((sum, r) => sum + (r > 0 && r <= 3 ? 1 / r : 0), 0) / ranks.length;
  return [hits(1), hits(3), mrr.toFixed(4)];
}

function report() {
  const { chunks, byId } = loadKB('python-intro');
  const corpus = chunks.map(c => ({ id: c.chunkId, tokens: new Set(tokenize(c.content)) }));
  const rows = cases.map(([query, target]) => {
    const id = 'chunk-' + target;
    if (!byId.has(id)) throw Error('Missing passage ' + id);
    const terms = tokenize(query);
    const overlap = corpus.map(c => ({ id: c.id, score: terms.filter(t => c.tokens.has(t)).length }))
      .filter(c => c.score).sort((a, b) => b.score - a.score).slice(0, 3);
    const results = search(query, { courseId: 'python-intro', topK: 3 });
    return { query, id, baseline: overlap.findIndex(c => c.id === id) + 1,
      bm25: results.findIndex(c => c.chunkId === id) + 1, first: results[0]?.chunkId };
  });
  return [
    '| Ranker | Hits@1 | Hits@3 | MRR@3 |',
    '| --- | ---: | ---: | ---: |',
    ...[['Token overlap', 'baseline'], ['BM25', 'bm25']].map(([name, key]) => {
      const [one, three, mrr] = metrics(rows.map(row => row[key]));
      return `| ${name} | ${one}/${rows.length} | ${three}/${rows.length} | ${mrr} |`;
    }),
    '',
    '### Passage ranks across ' + chunks.length + ' chunks',
    '',
    '| Query | Target | Overlap | BM25 | BM25 first result |',
    '| --- | --- | ---: | ---: | --- |',
    ...rows.map(r => '| ' + [r.query, r.id, r.baseline || '—', r.bm25 || '—', r.first || '—'].join(' | ') + ' |'),
  ].join('\n');
}

if (require.main === module) console.log(report());
module.exports = { metrics, report };
