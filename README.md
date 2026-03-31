# AetherQuill

An artistic, agentic AI coding tool that plans, edits, verifies, and explains software changes with safety-first automation.

## What it is

AetherQuill is a terminal-first coding copilot with:

- multi-step task planning
- safe tool execution
- patch generation
- local verification hooks (lint/test/build)
- explainable reasoning summaries for every change

## Why AetherQuill is different

- **Risk scoring per edit**: every proposed change gets a confidence + blast radius score.
- **Replayable sessions**: deterministic logs make debugging and team handoff easier.
- **Spec-to-PR flow**: convert requirements into implementation steps and PR-ready outputs.
- **Shadow CI checks**: run local quality gates before creating commits.

## Project layout

- `cli/` - TypeScript CLI for agent orchestration
- `web/` - promotional landing page
- `.github/workflows/` - automated deploy pipeline

## Quick start

```bash
cd cli
npm install
npm run build
npm start -- "create a REST endpoint for users"
```

## Deploy

### GitHub

```bash
export GITHUB_TOKEN="<github_personal_access_token>"
export GITHUB_USERNAME="<your_github_username>"
export REPO_NAME="aetherquill"
bash scripts/publish.sh
```

### Website (GitHub Pages)

This repository includes a workflow that deploys `web/` automatically when you push to `main`.

### Website (Vercel, third-party)

Set `VERCEL_TOKEN` before running `scripts/publish.sh`:

```bash
export VERCEL_TOKEN="<vercel_token>"
bash scripts/publish.sh
```
