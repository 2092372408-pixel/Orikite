# Contributing to Orikite

Thank you for your interest in Orikite. Useful contributions include reproducible bug reports, thoughtful feature proposals, usability feedback, documentation improvements, tests, and code.

## Before making a change

1. Read the [README](README.md) to understand the product and its current capabilities.
2. Check the [roadmap](ROADMAP.md) and existing [issues](https://github.com/2092372408-pixel/Orikite/issues) to avoid duplicating work.
3. For a substantial change, open an issue first so the scope and acceptance criteria can be discussed.

## Current contribution and license status

The repository is currently distributed under the terms in [LICENSE](LICENSE). The maintainer is evaluating a possible transition to **MIT OR Apache-2.0**, but that change is not effective yet.

Until updated contribution terms are published, please use Issues for bug reports, proposals, and feedback. Before submitting code, documentation, or assets for inclusion, open an issue and confirm the applicable contribution terms with the maintainer. Do not assume a proposed future license applies to contributions today.

## Development setup

### Requirements

- Node.js 22 or later
- Python 3 for document conversion and local semantic search
- Windows or macOS for platform-specific desktop testing

### Run locally

```bash
git clone https://github.com/2092372408-pixel/Orikite.git
cd Orikite
npm ci
git config core.hooksPath .githooks
npm run check:publication
npm run test:public
npm start
```

Open [http://127.0.0.1:8787](http://127.0.0.1:8787). Configure a model provider in Settings to use AI conversations and generate courses. The built-in Python diagnostic exercises can be tried without configuring an API key.

For desktop development and packaging, see the [desktop guide](docs/桌面启动与退出说明.md). For product usage, see the [learning guide](docs/学生端说明书.md).

## Reporting a bug

Use the [Bug report form](https://github.com/2092372408-pixel/Orikite/issues/new?template=bug_report.yml). Include:

- Orikite version and operating system
- Steps to reproduce the problem
- Expected and actual behavior
- Relevant logs, after removing API keys, tokens, personal information, and private study material

## Proposing a feature

Use the [Feature request form](https://github.com/2092372408-pixel/Orikite/issues/new?template=feature_request.yml). Describe the user problem first, then the proposed solution and alternatives.

## Pull request expectations

Once contribution terms are confirmed, please:

- Keep each change focused and explain why it is needed.
- Follow the existing project structure and naming conventions.
- Update documentation when user-facing behavior changes.
- Include screenshots or a short recording for UI changes.
- Add or update tests where practical.
- Use a topic branch and target `master`. Resolve review conversations and keep the branch current with master.
- Inspect `git diff --cached`, then run `npm run check:publication -- --staged` and `npm run test:public`.
- Never commit API keys, credentials, private datasets, or personal learning records.

CI checks the public regressions, Docker build and desktop startup on Windows and macOS. Changes to packaging inputs also trigger installer checks. Review dependency PRs against these checks before merging.

Use synthetic examples in the [public suite](engineering/public.test.cjs). If retrieval changes, run `npm run benchmark:public`, review every changed rank and update the tables after `<!-- results -->` in the [report](engineering/BENCHMARK.md). Explain changes in the PR. Version new question sets separately.

Record changes under Unreleased in the [changelog](CHANGELOG.md). For a desktop release, reconcile package versions and add bilingual notes under `docs/releases/` before tagging the merged commit. Link the release and its checksum file in the changelog.

## Questions

For installation and usage help, see [SUPPORT.md](SUPPORT.md). For project direction, see [ROADMAP.md](ROADMAP.md).
