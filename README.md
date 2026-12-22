<p align="right"><strong>English</strong> · <a href="README_zh.md">简体中文</a></p>

<p align="center">
  <img src="public/logo-mark.png" width="76" alt="Orikite" />
</p>
<h1 align="center">Orikite 知鸢</h1>
<p align="center">
  <strong>Turn your lecture notes into a course.</strong><br />
  Read section by section, ask an AI tutor about your slides and practice with instant feedback.
</p>
<p align="center"><a href="https://edupilot.online/?lang=en">Try online</a> &nbsp;·&nbsp; <a href="https://edupilot.online/edupilot-en.mp4?v=3">48s demo</a> &nbsp;·&nbsp; <a href="https://github.com/2092372408-pixel/Orikite/releases/latest">Desktop downloads</a> &nbsp;·&nbsp; <a href="https://edupilot.online/mobile/?lang=en">Mobile web</a> &nbsp;·&nbsp; <a href="https://github.com/2092372408-pixel/Orikite/issues/new?template=learning_feedback.yml">Feedback</a></p>

## Install with an AI agent

Copy this prompt into an agent with terminal access on your computer. No API key is needed.

```text
Please install Orikite locally using the manual setup guide at
https://github.com/2092372408-pixel/Orikite,
set up dependencies, preserve existing data and settings, leave API keys untouched,
bind only to 127.0.0.1, verify the home page and /api/health, open the app in my browser,
and show me how to start and stop it.
```

<details>
<summary>中文部署提示词 · 复制给本机 Agent</summary>

```text
请按 https://github.com/2092372408-pixel/Orikite 的手动安装说明，在本机下载并配置 Orikite，
补齐依赖，保留已有数据和配置，先不接入 API 密钥，仅在 127.0.0.1 启动，
验证首页和 /api/health 后打开网页，并告诉我如何启动和停止。
```

</details>

<details>
<summary>Manual setup · Run from source</summary>

Use Git, Node.js 22 or later and Python 3. Install into a new directory. If you already have a copy, preserve its `.env` and `data/`.

```sh
git clone --depth 1 https://github.com/2092372408-pixel/Orikite.git
cd Orikite
npm ci --omit=dev --ignore-scripts
```

For document conversion and local vector search, create a Python 3.11 virtual environment named `.venv-upload` in the project directory, activate it and run `python -m pip install -r requirements-docker.txt`. The first vector search may download model files.

On first use, copy `.env.example` to `.env` only if `.env` is missing. Leave the key blank. From the project directory, run the following command.

```sh
npm start
```

Open the [local app](http://127.0.0.1:8787/) and check that [health](http://127.0.0.1:8787/api/health) reports `ok: true` and `authMode: "local"`. Stop with `Ctrl+C` and restart with `npm start`.

Choose **Skip all** to try the local Python assessment. AI tutoring requires a model and API key. Local mode stores your data on this computer. Trial credits and cross-device sync require the hosted service.

</details>

## Start with one lesson

| Read | Ask | Practice |
| --- | --- | --- |
| Pick a built-in course or import your own notes and slides. | Ask about a specific example or try a different explanation. Each course has its own chats. | Check the reasoning behind each answer and revisit the sections you missed. |

**On the web** · Open a course card, read an example and select **Try the quiz**. Lessons and quizzes need no API key. Guest results disappear on reload. Sign in with Google or Microsoft to save new answers.

<details>
<summary>Explore the library · 13 bilingual courses, 63 lessons, 127 questions</summary>

| Built-in course | What you will practice | Lessons / questions |
| --- | --- | --- |
| Python Intro | Trace variables, decisions and loops | 7 / 15 |
| JavaScript, TypeScript | Convert input, process arrays and type functions | 4 / 8 each |
| Java, C, C++, Go | Compare strings, trace pointers and references, iterate over slices | 4 / 8 each |
| SQL queries | Filter, aggregate and join data using SQLite syntax | 4 / 8 |
| Data structures and algorithms | Trace stacks, queues, binary search and sliding windows in Python | 4 / 8 |
| Beginner Spanish | Introduce yourself, order at a café and ask for the bill | 6 / 12 |
| Single-variable calculus | Use a moving car to explore rates, tangents and displacement | 6 / 12 |
| Biology | Follow carbon into a plant and energy through a food chain | 6 / 12 |
| Social research methods | Spot sampling bias, rewrite leading questions and check response rates | 6 / 12 |

The web library has 13 bilingual courses, 63 lessons and 127 questions. New programming lessons include code examples, graded questions and explanations. The code runner is unchanged. Covers are saved per course on this device. These updates are absent from the v2.5.1 installers.

> Want to study your own notes? On your computer, open **My courses → Choose files**. Review the sections and choose **Create and sync**. Finish the first section, then open **My courses** on your phone. The next section is ready there.

</details>

<details>
<summary>Sign-in, device sync and chat tips</summary>

Use **[edupilot.online](https://edupilot.online/?lang=en)** and your original sign-in method to access your courses and progress.

**Skip AI setup or connect a provider.** Choose *This device only* or *Encrypted cloud* before verifying your key. You can return to **Manage API keys** from your profile. The quick tour is skippable and can be replayed.

**Switch devices.** Sign in with the same provider and account. Each email is reserved for one account. Use the same sign-in method you used when you first registered. Accounts are never merged by email.

- Archive, restore or delete a chat in Chat history without losing course progress.
- Switch between Outline and Chat history in the sidebar. Edit and resend a message to start a branch. Choose Original to return. Branches share course progress. Device-only messages start a fresh chat at the edit. Attachments are not resent.
- Automatic skill selection is on by default. Turn it off in the Skill library or choose a skill to override it. Only built-in skills are matched automatically.
- In Chat, open **Skill** to learn step by step, rephrase a concept, test your reasoning, debug a problem or revise your writing. Import Markdown or plain text, review the instructions and choose **Use in this chat**. Tap × above the input to stop.
- Imported skills stay on this device for your account. The active instructions travel with each question to your chosen model. Skills are text only and pause tools and web search. External courses open on their providers’ sites, where progress stays.

[Mobile web](https://edupilot.online/mobile/?lang=en) · [Desktop setup (中文)](docs/桌面启动与退出说明.md)

</details>

## AI on the hosted site

Sign in to choose trial access or your own API key. Saving a key keeps your current chat selection.

| Feature | How usage works |
| --- | --- |
| Qwen3.7-Flash tutor | Each account receives **1,000 credits** once. Usage draws down this balance. Attach one photo or screenshot per turn. Images stay out of chat history. |
| AI course outlines | **5 full courses** separately. Each successful conversion counts once, regardless of lesson count. |
| Practice hints and quick follow-ups | Free Flint via OpenRouter uses no tutor credits. Clear these temporary chats at any time. |

Tutoring and course conversion have separate site budgets. Each trial pauses when its budget runs out. Using a personal key for either feature spends no credits and removes the five-course limit. Orikite charges no fee. Your provider may bill verification and usage.

<details>
<summary>Personal keys, supported models and storage</summary>

Saving or removing a personal key does not switch an active Qwen trial. Choose a chat source explicitly. Course conversion has its own choice of provider.

Open **Manage API keys** from the desktop account menu or mobile Account tab. Select the service that issued your developer key. A consumer chat subscription does not replace an API key.

Each provider starts with a recommended model. Pick another from the list or choose **Custom model ID** and enter the exact chat model ID from the provider. To switch models later, select **Edit model or key**. Leave the key field blank to reuse the saved key for that provider and storage location.

| Provider | Recommended by default | Get a key |
| --- | --- | --- |
| Google Gemini | `gemini-4-neon` | [Google AI Studio](https://aistudio.google.com/apikey) |
| Anthropic Claude | `claude-haiku-5-5` | [Claude Console](https://platform.claude.com/settings/keys) |
| Kimi · China | `kimi-k3` | [Kimi Platform](https://platform.kimi.com/console/api-keys) |
| GLM · China | `glm-5.3-flash` | [BigModel](https://open.bigmodel.cn/usercenter/apikeys) |
| DeepSeek | `deepseek-flash` | [DeepSeek Platform](https://platform.deepseek.com/api_keys) |
| Qwen · China | `qwen-plus` | [Alibaba Cloud Model Studio](https://bailian.console.aliyun.com/) |
| OpenAI | `gpt-6-luna` | [OpenAI Platform](https://platform.openai.com/api-keys) |

Model access depends on the provider, region and account. Orikite sends a short verification request before saving. If it fails, check the issuing platform, model access and remaining balance. Never paste your key into a conversation or GitHub issue.

A device key takes priority in that browser. Removing it reactivates a saved cloud key, if present. Orikite processes the key on the server when verifying it or contacting the provider. To revoke it completely, disable it at the provider.

</details>

## Files and privacy

<details>
<summary>File formats, size limits and sync scope</summary>

- **Import** PDF, DOCX, PPTX, Markdown, TXT or JSON. Select up to eight files, 10 MiB each and 20 MiB combined. Scans need text recognition first.
- **Optional AI outline** sends headings and excerpts from each section to the selected provider to organize chapters and learning goals. Each course counts once on successful trial conversion. Local import, reading and sync use no credits.
- **Keep on this device** leaves the course here. The original files are processed locally in either mode. Keep a backup before clearing browser data.
- **Create and sync** encrypts and uploads the course title, headings and extracted notes, which may include the full text. The cloud course allowance is 5 MiB per account. Reading requires a connection and sign-in.
- **Progress** syncs in either mode. The account also syncs plans, practice records and the latest 10 messages per conversation. Earlier messages and notes stay on the original device.

</details>

[Privacy policy](https://edupilot.online/privacy.html?lang=en) · [Terms of service](https://edupilot.online/terms.html?lang=en) · [Report a problem](https://github.com/2092372408-pixel/Orikite/issues)

## Project and license

This repository contains the student app, including the web and mobile web interfaces, desktop client and supporting services. The instructor app and internal deployment configuration are separate.

<details>
<summary>How it works</summary>

This guide describes the hosted service. The desktop app can also run locally. Local courses stay on that computer. For cross-device study, use the same cloud account on both devices.

| Layer | Implementation |
| --- | --- |
| Browser | Separate desktop and mobile layouts, JavaScript, local document parsing, IndexedDB and Web Crypto |
| Service | Node.js, SQLite, per-account storage and Google / Microsoft sign-in |
| Tutoring | LangGraph and a text-based ReAct loop, retrieval over course materials and provider-specific Chat Completions settings |
| Deployment | Docker on AWS EC2, with separate access controls for administration |

</details>

See [Contributing](CONTRIBUTING.md), [Security](SECURITY.md) and [third-party notices](THIRD_PARTY_NOTICES.md). · [Roadmap](ROADMAP.md)

Copyright © 2026 Qiu Yanzihan. The [EduPilot Noncommercial Source License 1.0](LICENSE) permits personal and noncommercial use under its conditions. Retain the license and notices when redistributing, and identify your changes. Third-party works keep their own licenses.

<details>
<summary>Cite Orikite</summary>

> Qiu, Y. (2026). *Orikite* [Web application]. https://edupilot.online/

```bibtex
@misc{qiu2026orikite,
  author = {Qiu, Yanzihan},
  title  = {{Orikite}},
  year   = {2026},
  url    = {https://edupilot.online/},
  note   = {Web application. Source repository: https://github.com/2092372408-pixel/Orikite}
}
```

For reproducible work, include the access date or the specific commit you used.

</details>
