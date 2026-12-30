# Engineering evidence · Offline regression tests

| Area | Implementation | What the [public tests](public.test.cjs) check |
| --- | --- | --- |
| Harness | [Rule engine](../server/harness/engine.py) · [Runtime](../server/harness/runtime.js) | Grading authority, stale submissions, assisted attempts, budget reservations and replay |
| RAG | [Search](../server/kb/search.js) · [Query fusion](../server/kb/query.js) · [Evidence](../server/agent/grounding.js) | Failed rewrites, fusion, lesson scope and exact quotations |
| Memory | [SQLite store](../server/store/memoryStore.js) | Core notes, chat and user isolation, provenance and corrections |
| Evaluation | [Questions and scoring](benchmark.cjs) · [CI](../.github/workflows/ci.yml) | Hand-calculated metric check and a fresh comparison of all ranks with this report |

## Reproduce

Use Node.js 24.19.0 and Python 3.13.2. Set `PYTHON_BIN` to the interpreter path if Python is absent from PATH.

```sh
npm ci --ignore-scripts
npm run test:public
npm run benchmark:public
```

[CI runs](https://github.com/2092372408-pixel/Orikite/actions/workflows/ci.yml) execute the same tests on pull requests and pushes to master. The suite uses in-memory SQLite, an empty course directory and synthetic inputs. Only the rewrite and conflict tests supply scripted model responses. No API key is needed.

## Python retrieval v1 · Lexical fallback

On 24 hand-written questions, BM25 found 21 targets in the first three results and token overlap found 19. The two extra hits were the float conversion and the age interval examples.

The [tutor's search tool](../server/agent/tools.js) can expand a question, combine lexical and vector results, then rerank a wider candidate set. This comparison isolates lexical ranking so CI can reproduce every result offline. Each question has one designated passage. A useful neighboring passage earns no credit.

- **Reference** · Orikite 2.6.0 source at [b003610](https://github.com/2092372408-pixel/Orikite/tree/b0036105cc4e19079ba92185358fe573edf237f7), [22 Python passages](../data/kb/chunks/python-intro/chunks.json). Run the scripts from the same revision as this report.
- **Model** · Production lexical BM25 (`k1 = 1.5`, `b = 0.75`). No embedding model, LLM, reranker or query expansion participates in the benchmark.
- **Baseline** · Count distinct query tokens present in each passage. Both rankers use the same tokenizer, omit zero scores and break ties in corpus order.
- **Scoring** · Six questions each on variables, types, branches and loops. Each has one manually assigned target. Hits count targets retrieved within the cutoff. MRR@3 averages reciprocal ranks, counting a miss (—) as zero.
- **Scope** · These questions were written against the course. Other passages can also be useful. This small regression set cannot estimate answer quality, performance on uploaded courses or learning outcomes.

## Three BM25 misses

- **Identifier rules** · The English query matches `in` in loop examples. The naming rules are in Chinese.
- **Printing a type** · The first result explains `type()` and lists `3.14` as a float. The requested `print(type(3.14))` code is in the next passage, ranked fourth.
- **A program that never stops** · The question describes the symptom without using the lesson's term for an infinite loop (死循环). A conditional statement ranks first and the target ranks ninth.

## Results

<!-- results -->

| Ranker | Hits@1 | Hits@3 | MRR@3 |
| --- | ---: | ---: | ---: |
| Token overlap | 18/24 | 19/24 | 0.7708 |
| BM25 | 19/24 | 21/24 | 0.8264 |

### Passage ranks across 22 chunks

| Query | Target | Overlap | BM25 | BM25 first result |
| --- | --- | ---: | ---: | --- |
| 变量赋值时等号哪边是名字？ | chunk-1 | 1 | 1 | chunk-1 |
| 变量名能以数字开头吗 | chunk-3 | 1 | 1 | chunk-3 |
| Python 关键字能当变量名吗 | chunk-3 | 1 | 1 | chunk-3 |
| x 从整数变成字符串的示例 | chunk-4 | 1 | 1 | chunk-4 |
| b = a 后改 a，为什么 b 不变？ | chunk-5 | 1 | 1 | chunk-5 |
| Which characters are legal in an identifier? | chunk-3 | — | — | chunk-17 |
| 常用内置数据类型表 | chunk-6 | 1 | 1 | chunk-6 |
| 用 type 打印 3.14 的类型 | chunk-7 | — | — | chunk-6 |
| 单引号和双引号有啥差别 | chunk-8 | 1 | 1 | chunk-8 |
| 字符串拼接怎么写 | chunk-8 | 1 | 1 | chunk-8 |
| 把 3.5 转成 float 的代码 | chunk-9 | — | 3 | chunk-8 |
| TypeError 字符串和数字混加 | chunk-10 | 1 | 1 | chunk-10 |
| 条件判断怎么选择分支 | chunk-11 | 1 | 1 | chunk-11 |
| if elif 按分数输出及格 | chunk-12 | 1 | 1 | chunk-12 |
| else 后面要加冒号吗 | chunk-13 | 1 | 1 | chunk-13 |
| 分支体缩进几个空格 | chunk-13 | 1 | 1 | chunk-13 |
| age 用 and 同时比较两个年龄界限 | chunk-14 | — | 1 | chunk-14 |
| 判断相等为什么不能用赋值符号 | chunk-15 | 1 | 1 | chunk-15 |
| for 能遍历哪些序列 | chunk-16 | 1 | 1 | chunk-16 |
| range 设置步长的例子 | chunk-18 | 1 | 1 | chunk-18 |
| while 倒数输出 3 2 1 的代码 | chunk-19 | 1 | 1 | chunk-19 |
| break 和 continue 有什么区别 | chunk-20 | 2 | 2 | chunk-10 |
| 跳过这一轮直接到下一次 | chunk-20 | 1 | 1 | chunk-20 |
| 程序一直跑停不下来怎么办 | chunk-22 | — | — | chunk-11 |
