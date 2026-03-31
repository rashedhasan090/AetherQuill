# AetherQuill

Compose software like a symphony.

AetherQuill is an artistic, terminal-first agentic coding tool designed to plan, implement, verify, and explain code changes with strong safety boundaries.

![AetherQuill Banner](web/assets/hero-banner.svg)

## Vision

Most coding assistants either chat or patch. AetherQuill does both with orchestration:

- **Planner** transforms requests into execution steps.
- **Coder** performs constrained implementation work.
- **Reviewer** validates risk, quality, and delivery readiness.

This keeps sessions fast, auditable, and practical for real-world repositories.

## Architecture at a glance

![Agent Flow](web/assets/agent-flow.svg)

## Feature set

![Feature Grid](web/assets/feature-grid.svg)

- **Spec-to-PR**: converts requirements into implementation intent and review-ready output.
- **Risk-scored edits**: confidence and blast-radius estimation on each task.
- **Shadow CI checks**: local lint/test/build gates before pushing changes.
- **Replayable sessions**: deterministic traces for debugging and team handoff.
- **Policy gates**: command/path constraints for secure automation.
- **Multi-agent loop**: planner, coder, reviewer for higher reliability.

## Repository layout

```text
AetherQuill/
├── cli/                    # TypeScript CLI and orchestration prototype
│   ├── src/index.ts
│   ├── package.json
│   └── tsconfig.json
├── web/                    # Promotional website
│   ├── index.html
│   ├── styles.css
│   └── assets/
├── scripts/
│   └── publish.sh          # Push to GitHub + optional Vercel deploy
└── .github/workflows/
    └── deploy-pages.yml    # GitHub Pages deployment
```

## Quick start (CLI)

```bash
cd cli
npm install
npm run build
npm start -- "create a secure login endpoint with tests"
```

Expected output includes:

- execution plan
- risk signal (confidence + blast radius)
- recommended next steps

## Website preview

```bash
cd web
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Deploy to GitHub

### Option A: use existing repo (recommended)

```bash
git remote remove origin 2>/dev/null || true
git remote add origin "https://github.com/<username>/AetherQuill.git"
git branch -M main
git push -u origin main
```

### Option B: auto-create repo with token

```bash
export GITHUB_TOKEN="<github_personal_access_token>"
export GITHUB_USERNAME="<your_github_username>"
export REPO_NAME="AetherQuill"
bash scripts/publish.sh
```

## Deploy website

### GitHub Pages (already configured)

Pushing `web/**` to `main` triggers `.github/workflows/deploy-pages.yml`.

### Vercel (third-party)

```bash
export VERCEL_TOKEN="<vercel_token>"
bash scripts/publish.sh
```

## Product roadmap

- Add real tool adapters (`git`, `shell`, `file edit`, `tests`).
- Add session replay storage with signed trace metadata.
- Add approval modes (`manual`, `auto-safe`, `policy-driven`).
- Add `/commit` and `/pr` assisted workflows.
- Add model-routing for planner vs coder vs reviewer roles.

## License

MIT (suggested). Add a `LICENSE` file before public release if needed.
