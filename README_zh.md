<p align="right"><a href="README.md">English</a> · <strong>简体中文</strong></p>

<p align="center">
  <img src="public/logo-mark.png" alt="Orikite" width="70" />
</p>
<h1 align="center">Orikite 知鸢</h1>
<p align="center"><strong>上传讲义或课件，Orikite 学习 Agent 会按章节讲解，陪你练习，记住每门课的进度和错题。</strong></p>

<p align="center">
  <strong>210+</strong> 位注册用户 &nbsp; · &nbsp; <strong>1,200+</strong> 次 AI 导师互动 &nbsp; · &nbsp; <a href="https://tagindex.cn/tools/orikite/"><strong>★ 4/5</strong> TagIndex 站内评分</a><br />
  <sub>Orikite 后台累计数据 · 截至 2026 年 12 月 24 日 &nbsp; · &nbsp; <a href="#listings">查看 8 个收录条目 ↓</a></sub>
</p>

<h2 align="center"><a href="https://edupilot.online/?lang=zh&amp;signin=1">用自己的课件试用 Orikite 学习 Agent →</a></h2>
<p align="center">
  <strong>首次登录赠送 1,000 AI credits</strong> · 无需自备 API Key，体验受全站额度上限约束。<br />
  登录后打开「我的课件」，选择 PDF 或幻灯片。试着问「这一节先给我一个提示，等我答完再讲解。」
</p>

<p align="center"><a href="https://edupilot.online/edupilot-zh.mp4?v=3">看 48 秒演示</a> &nbsp;·&nbsp; <a href="https://github.com/2092372408-pixel/Orikite/issues/2">招募 200 位开发者试用共创</a> &nbsp;·&nbsp; <a href="https://edupilot.online/?lang=zh&amp;lesson=python-intro">免登录试学 Python</a></p>

<p align="center"><a href="https://github.com/2092372408-pixel/Orikite/releases/latest">下载桌面版</a> &nbsp;·&nbsp; <a href="https://edupilot.online/mobile/?lang=zh">手机网页版</a> &nbsp;·&nbsp; <a href="https://github.com/2092372408-pixel/Orikite/issues/new?template=learning_feedback.yml">反馈</a></p>

[开发者 / 工程验证](#工程验证) · [版本记录](CHANGELOG.md)

[![同一示例账号登录后的 Orikite 电脑与手机主页，两端都可以从 Python 循环继续学习](docs/showcase/workspace-zh.jpg)](https://edupilot.online/?lang=zh&signin=1)

<p align="center"><b>13 门双语课程</b>　·　63 节讲义　·　127 道练习　·　Windows 与 macOS 桌面应用</p>

<h3 align="center"><a name="listings"></a>社区收录</h3>

<p align="center">
  <a href="https://github.com/1c7/chinese-independent-developer/blob/d21a0d9d258898c2b76a88f2e03ef248a96593e2/README.md?plain=1#L114">中国独立开发者项目列表</a> &nbsp; · &nbsp;
  <a href="https://github.com/buttercannfly/awesome-ai-agents/blob/38b93091d469bbf22376f40c3661a925d557da43/README.md?plain=1#L158">Awesome AI Agents</a> &nbsp; · &nbsp;
  <a href="https://github.com/ai919/Awesome-ChatGPT/blob/ada7d596df22a7dcfa2837b298de192a85703935/README.md?plain=1#L172">Awesome ChatGPT 中文全指南</a> &nbsp; · &nbsp;
  <a href="https://github.com/DevEloLin/chinese-indie-vibe-coding/blob/9a38a398b2d58064347dbddf1a89133b584c038a/README.md?plain=1#L125">中文 Vibe Coding 作品集</a><br />
  <a href="https://ai-framework.io/tool/orikite">AI Framework</a> &nbsp; · &nbsp;
  <a href="https://tagindex.cn/tools/orikite/">TagIndex</a> &nbsp; · &nbsp;
  <a href="https://index.percall.dev/l/orikite.html">AI Product Index</a> &nbsp; · &nbsp;
  <a href="https://agents-launch.lovable.app/agents/orikite">AgentLaunch</a>
</p>

## 下载桌面版

打开 Orikite 就能开始学习。安装包自带 Electron、Python 和文档解析工具，首次使用可以直接读课、做题，无需终端、账号或密钥。

**[Windows x64](https://github.com/2092372408-pixel/Orikite/releases/download/v2.6.0/Orikite-2.6.0-Windows-x64-Setup.exe)**　 ·　 **[Mac · Apple Silicon](https://github.com/2092372408-pixel/Orikite/releases/download/v2.6.0/Orikite-2.6.0-macOS-arm64.dmg)**　 ·　 **[Mac · Intel](https://github.com/2092372408-pixel/Orikite/releases/download/v2.6.0/Orikite-2.6.0-macOS-x64.dmg)**

Windows 双击安装程序，Mac 打开磁盘映像，将应用拖到「应用程序」。升级前请完全退出并备份旧数据。安装包未签名，macOS 未公证，请核对[SHA256SUMS.txt](https://github.com/2092372408-pixel/Orikite/releases/download/v2.6.0/SHA256SUMS.txt)。

### 让 Agent 帮你安装

复制给能操作这台电脑的 Agent。

```text
请从 https://github.com/2092372408-pixel/Orikite/releases/latest
为本机选择匹配系统和芯片的 Orikite 桌面安装包，核对 SHA256SUMS.txt 后安装并打开
Electron 应用，保留已有课程和设置，不启动网页版，不索取密钥，
确认能打开一节内置课后告诉我如何再次启动和退出。
```

**[桌面使用指南](docs/桌面启动与退出说明.md) · [备份与升级](docs/安装与数据位置指南.md) · [版本说明](docs/releases/v2.6.0.md)**

## 选择学习空间

| 你想做的事 | 桌面 · 本机 | 桌面 · 云端 / 网页 |
| --- | --- | --- |
| 阅读内置课、随堂答题、查看解析 | 打开即用 | 可免登录试学 |
| 导入课件、按章节阅读、回忆自测 | 课件和进度保存在本机 | 登录后可选本机保存或加密同步 |
| AI 答疑、Skill、章节整理 | 接入个人密钥 | 登录后用体验额度或个人密钥 |
| 查看知识图谱和学习报告 | 本机记录 | 账号记录 |
| 运行 Python，订正后再做一道变式 | 自带运行环境 | 提供选择题和代码阅读，不执行用户代码 |

点击左下角的「登录云同步」，或从托盘和应用菜单选择 **切换云端 / 本地模式…**。想在手机接着学，请在云端空间用同一账号登录。切换不会自动合并两边的数据。

## 从一页课件开始

![用数据结构讲义学习栈的特点，按章节切换并翻卡自测](docs/showcase/reader-zh.jpg)

打开 **我的课件 → 选择学习资料**，导入 PDF、DOCX、PPTX、Markdown、TXT 或 JSON。核对目录后，在桌面单机模式点「创建本机课程」，在云端可选「创建并同步」。

比如学到「栈」，先试着解释为什么最后放下的盘子最先拿走。遇到卡点，可以把本节摘录带入对话，让导师换个例子。切换到「队列」时，想一想先来先服务的规则改变了什么。

在 **Skill** 菜单里选分步教学、追问论证或系统排错，也可以导入自己的 Markdown 教学指令。编辑问题会创建新分支，原对话可以随时返回。

<details>
<summary>浏览课程表 · 13 门双语课程，63 节，127 道题</summary>

| 内置课程 | 你会练什么 | 小节 / 题目 |
| --- | --- | --- |
| Python 编程入门 | 读懂变量、条件判断和循环 | 7 / 15 |
| JavaScript、TypeScript | 处理输入、遍历数组，用类型约束函数 | 各 4 / 8 |
| Java、C、C++、Go | 比较文本、读懂指针和引用、遍历切片 | 各 4 / 8 |
| SQL 数据查询 | 用 SQLite 语法筛选、汇总和连接数据 | 4 / 8 |
| 数据结构与算法 | 在 Python 示例中跟踪栈、队列、二分查找和滑动窗口 | 4 / 8 |
| 西班牙语入门 | 从自我介绍到点单、问价和结账 | 6 / 12 |
| 一元微积分 | 用小车的运动理解变化率、切线和位移 | 6 / 12 |
| 生物学 | 追踪碳进入植物、能量沿食物链传递的过程 | 6 / 12 |
| 社会调查方法 | 识别抽样偏差，改写诱导性问题，核对回复率 | 6 / 12 |

</details>

## 核心架构

![桌面与网页共享章节和练习，课程对话连接资料检索、模型服务和学习规则](docs/showcase/architecture-zh.png)

| 设计 | 为什么这样做 |
| --- | --- |
| [课程内混合检索](server/kb/search.js) | 对已建索引的教材，BM25 查找术语，向量检索补充语义相近的段落。按排名合并结果，检索范围限定在当前课程。 |
| [对话编排](server/graph/agent.js) 与 [历史分支](public/device-history.js) | LangGraph 或 ReAct 组织模型与工具调用。对话按课程分开，同一门课的不同解题思路共享进度。 |
| [诊断练习](server/agent/learning-lab.js) 与 [Python 判分](server/coding/judge.py) | 本机实际执行代码，找出失败输入，对照预期与实际输出。订正后再给一题变式，独立完成和接受过提示的记录分开。 |
| [知识图谱](server/knowledge/graph.py) | 将课程知识点与学习记录联系起来。沿建议路线找下一步，或切换完整图谱、环形和列表查看关联。 |
| [桌面运行环境](desktop/app/main.cjs) | Electron 管理本机服务，应用窗口与后台通过专用令牌通信。没有模型密钥时，仍能读课和做 Python 诊断。 |

本机诊断目前覆盖 Python 入门的条件分支、循环边界和函数返回值。其他编程课提供阅读示例、判分题和解析。

## 官网 AI 体验

[登录官网](https://edupilot.online/?lang=zh&signin=1)后，在「模型设置」中点「使用体验额度」，即可向 Qwen 提问。保存个人密钥不会自动切换对话来源。

| 功能 | 用量规则 |
| --- | --- |
| Qwen3.7-Flash 图文导师 | 每个账号一次性 **1,000 AI credits**，按用量扣除。每轮可附一张照片或截图，原图不写入历史。 |
| AI 整理课程 | 另赠 **5 门**完整课程，按成功转换的课程计数，与小节数无关。 |
| 练习小助手与局部追问 | 使用 OpenRouter 免费模型 Flint，不扣导师 credits，临时对话可清空。 |

对话和转换各有全站预算，分别用完后暂停对应的赠送服务。用个人密钥对话和转换不扣平台额度，也没有 5 门限制。Orikite 不收费，服务商可能对验证和调用计费。

<details>
<summary>个人密钥、模型选择与存储方式</summary>

体验期间，保存或删除个人密钥不会切换对话来源。使用个人密钥前请手动切换。课程转换可单独选择来源。

电脑端从左下角账号菜单进入「API 密钥管理」，手机端在「我的」里打开。请选择签发密钥的开发者平台。聊天产品的会员订阅不能直接代替 API Key。

每家服务商都将推荐模型排在首位并默认选中。你可以改选列表里的其他模型，或选「自定义模型 ID」，输入服务商提供的对话模型 ID。以后点「切换模型或密钥」，同一服务商、同一保存位置下，密钥栏留空就可以沿用之前的密钥。

| 服务商 | 默认推荐模型 | 申请密钥 |
| --- | --- | --- |
| Google Gemini | `gemini-4-neon` | [Google AI Studio](https://aistudio.google.com/apikey) |
| Anthropic Claude | `claude-haiku-5-5` | [Claude 控制台](https://platform.claude.com/settings/keys) |
| Kimi 国内版 | `kimi-k3` | [Kimi 开放平台](https://platform.kimi.com/console/api-keys) |
| 智谱 GLM 国内版 | `glm-5.3-flash` | [智谱开放平台](https://open.bigmodel.cn/usercenter/apikeys) |
| DeepSeek | `deepseek-flash` | [DeepSeek 开放平台](https://platform.deepseek.com/api_keys) |
| 通义千问国内版 | `qwen-plus` | [阿里云百炼](https://bailian.console.aliyun.com/) |
| OpenAI | `gpt-6-luna` | [OpenAI 开发者平台](https://platform.openai.com/api-keys) |

保存前会发送一次简短的验证请求。若验证失败，请检查平台及地区、账号能否调用该模型、余额或额度是否足够。请勿在聊天或 GitHub Issue 中粘贴密钥。

同一浏览器优先使用本机密钥。移除本机密钥后，如果账号保存了云端密钥，就会恢复使用它。验证与调用模型时，Orikite 服务器会处理密钥。要彻底撤销密钥，请在签发平台停用。

</details>

<details>
<summary>登录、跨端同步与对话技巧</summary>

访问 **[edupilot.online](https://edupilot.online/?lang=zh)**。请继续使用原来的登录方式访问课程和进度。

**选择是否开启 AI。** 可以跳过配置，先体验课程。要用 AI 时，选择服务商和模型，再选「仅保存在本机」或「加密保存到云端」，粘贴密钥并验证。使用引导可以跳过，也能从账号菜单重新打开。

**在另一台设备继续。** 用同一登录平台和账号进入。一个邮箱只对应一个账号。请使用首次注册时的登录方式，平台不会按邮箱自动合并账号。

- 在「历史对话」里可以归档、恢复或删除单条对话，学习进度会保留。
- 在侧栏切换「课程大纲」和「历史对话」。编辑并重发自己的消息会创建分支，点击「原对话」即可返回。学习进度由同一课程的各分支共享。仅存本机的旧消息从编辑处开始新对话，附件不会随编辑重发。
- Skill 库默认开启「自动选择 Skill」，根据提问匹配内置教学方式。可随时关闭，手动选择优先，自己导入的 Skill 需要手动启用。
- 在「对话 → Skill」选择分步教学、换种讲法、追问论证、系统排错或写作修改。点「导入 Skill」可预览并保存 Markdown 或纯文本，点输入框上方的 × 停用。
- 自定义指令按账号留在当前设备，启用后随问题发送给所选模型。Skill 只使用文本指令，暂停联网和工具调用。课程库中的延伸阅读在原站打开，外站进度独立保存。

[手机网页版](https://edupilot.online/mobile/?lang=zh) · [桌面安装与升级](docs/桌面启动与退出说明.md)

</details>

## 资料与隐私

<details>
<summary>网页版与桌面云端空间的导入和同步范围</summary>

- **文件导入**支持 PDF、DOCX、PPTX、Markdown、TXT 和 JSON。每次最多 8 个文件，单个不超过 10 MiB，合计不超过 20 MiB。扫描件请先做文字识别。
- **AI 整理章节**可选。选择后，各节标题和摘录将发送给所选模型服务商，用于划分章节并生成学习目标。体验转换成功才计 1 门，章数和小节数不影响计数。本机导入、阅读与同步不扣额度。
- **仅存本机**的课件保留在当前浏览器。两种保存方式都在设备上解析文件，原文件不上传。清除浏览器数据前请备份原件。
- **创建并同步**会加密上传课程名、章节标题和提取的讲义。讲义可能包含原件的全部可提取文字。每个账号有 5 MiB 云课件空间，阅读需要联网登录。
- **学习进度**在两种方式下都会同步。账号还会同步学习计划、练习记录和每段对话最近 10 条消息。更早的消息和笔记留在原设备。

</details>

[隐私政策](https://edupilot.online/privacy.html?lang=zh) · [服务条款](https://edupilot.online/terms.html?lang=zh) · [反馈问题](https://github.com/2092372408-pixel/Orikite/issues)

## 工程验证

学生看过提示再答对，还能算独立完成吗？[公开回归测试](engineering/public.test.cjs)把同一份已验证通过的作答交给[判分规则](server/harness/engine.py)两次，只改变提示次数。只有未使用提示的那次才能计入独立完成。

| 验证对象 | 测试方法 |
| --- | --- |
| [Agent 执行](server/harness/runtime.js) | 重发同一请求，检查是否复用原结果。保留请求编号、改变输入，确认系统拒绝冲突请求。 |
| [记忆隔离](server/store/memoryStore.js) | 在内存数据库中给不同学生的对话写入相同关键词，核对返回的会话编号和跨课程记忆来源。 |
| [检索与引用](server/agent/grounding.js) | 模拟查询改写失败，检查检索是否限定在指定知识点，并验证系统能拒绝删掉否定词或截断数字的引用。 |
| [桌面安装包](.github/workflows/desktop-release.yml) | 分别启动 Windows x64、Intel Mac 和 Apple Silicon Mac 的打包应用，检查图片预览、异常恢复和学习进度保存。 |

[15 项回归测试全部通过](https://github.com/2092372408-pixel/Orikite/actions/runs/52772294629) · [三端打包验证全部通过](https://github.com/2092372408-pixel/Orikite/actions/runs/52772294649) · [最新 CI 记录](https://github.com/2092372408-pixel/Orikite/actions/workflows/ci.yml)

安装 Node.js 和 Python 后，依次运行 `npm ci --ignore-scripts` 和 `npm run test:public` 即可复现。测试使用合成样例，无需 API 密钥。[检索报告](engineering/BENCHMARK.md)记录了 24 个固定问题的教材片段排名，仅衡量检索环节，不能据此推算 AI 导师的回答准确率。

## 项目与许可

本仓库公开 Orikite 的学生端源码，包含网页、移动网页、桌面客户端和配套服务。教师端与公司内部部署配置不在公开范围内。

[参与贡献](CONTRIBUTING.md) · [安全说明](SECURITY.md) · [第三方声明](THIRD_PARTY_NOTICES.md) · [路线图](ROADMAP.md)

Copyright © 2026 Qiu Yanzihan。项目采用 [EduPilot Noncommercial Source License 1.0](LICENSE)，允许在许可证规定的条件下用于个人及非商业用途。再分发时请保留许可证和相关声明，并注明修改。第三方内容遵循各自许可。

<details>
<summary>引用 Orikite</summary>

> Qiu, Y. (2026). *Orikite* [Web 应用]. https://edupilot.online/

```bibtex
@misc{qiu2026orikite,
  author = {Qiu, Yanzihan},
  title  = {{Orikite}},
  year   = {2026},
  url    = {https://edupilot.online/},
  note   = {Web application. Source repository: https://github.com/2092372408-pixel/Orikite}
}
```

如需复现实验，请注明访问日期或所用的具体提交版本。

</details>
