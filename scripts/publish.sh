#!/usr/bin/env bash
set -euo pipefail

if [[ -z "${GITHUB_TOKEN:-}" ]]; then
  echo "Missing GITHUB_TOKEN"
  exit 1
fi

if [[ -z "${GITHUB_USERNAME:-}" ]]; then
  echo "Missing GITHUB_USERNAME"
  exit 1
fi

REPO_NAME="${REPO_NAME:-aetherquill}"
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

cd "$PROJECT_DIR"

if [[ ! -d .git ]]; then
  git init
fi

git add .
git commit -m "feat: bootstrap AetherQuill agent + promo site" || true
git branch -M main

echo "Creating GitHub repository ${GITHUB_USERNAME}/${REPO_NAME}..."
curl -sS -X POST "https://api.github.com/user/repos" \
  -H "Authorization: token ${GITHUB_TOKEN}" \
  -H "Accept: application/vnd.github+json" \
  -d "{\"name\":\"${REPO_NAME}\",\"private\":false}" > /tmp/aetherquill_repo_response.json

REMOTE_URL="https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"

if git remote | rg -q "^origin$"; then
  git remote set-url origin "$REMOTE_URL"
else
  git remote add origin "$REMOTE_URL"
fi

git push -u origin main

echo "GitHub repo pushed: ${REMOTE_URL}"

if [[ -n "${VERCEL_TOKEN:-}" ]]; then
  echo "Deploying web/ to Vercel..."
  npx -y vercel@latest --token "${VERCEL_TOKEN}" --prod "${PROJECT_DIR}/web"
  echo "Vercel deploy completed."
else
  echo "Skipping Vercel deploy (VERCEL_TOKEN not set)."
fi
