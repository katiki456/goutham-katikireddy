#!/usr/bin/env bash
set -euo pipefail

# Creates a public GitHub repo and publishes this folder to it.
#
# Usage:
#   GITHUB_TOKEN="<token>" ./publish_public_repo.sh <github_username> <repo_name>
#
# Example:
#   GITHUB_TOKEN="ghp_xxx" ./publish_public_repo.sh katiki456 skills-website

if [[ $# -ne 2 ]]; then
  echo "Usage: GITHUB_TOKEN=\"<token>\" $0 <github_username> <repo_name>"
  exit 1
fi

if [[ -z "${GITHUB_TOKEN:-}" ]]; then
  echo "Missing GITHUB_TOKEN env var."
  exit 1
fi

USERNAME="$1"
REPO="$2"
SITE_DIR="$(cd "$(dirname "$0")" && pwd)"
API_URL="https://api.github.com"
REPO_URL="https://github.com/${USERNAME}/${REPO}.git"

cd "$SITE_DIR"

echo "Checking whether repository exists..."
STATUS=$(curl -s -o /tmp/repo_check.json -w "%{http_code}" \
  -H "Authorization: Bearer ${GITHUB_TOKEN}" \
  -H "Accept: application/vnd.github+json" \
  "${API_URL}/repos/${USERNAME}/${REPO}")

if [[ "$STATUS" == "404" ]]; then
  echo "Creating public repository ${USERNAME}/${REPO}..."
  CREATE_STATUS=$(curl -s -o /tmp/repo_create.json -w "%{http_code}" \
    -X POST \
    -H "Authorization: Bearer ${GITHUB_TOKEN}" \
    -H "Accept: application/vnd.github+json" \
    "${API_URL}/user/repos" \
    -d "{\"name\":\"${REPO}\",\"private\":false,\"has_issues\":true,\"has_projects\":false,\"has_wiki\":false}")

  if [[ "$CREATE_STATUS" != "201" ]]; then
    echo "Failed to create repo. HTTP ${CREATE_STATUS}"
    cat /tmp/repo_create.json
    exit 1
  fi
elif [[ "$STATUS" == "200" ]]; then
  echo "Repository already exists. Reusing ${USERNAME}/${REPO}."
else
  echo "Unable to check repository. HTTP ${STATUS}"
  cat /tmp/repo_check.json
  exit 1
fi

touch .nojekyll

if [[ ! -d .git ]]; then
  git init
  git branch -M main
fi

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REPO_URL"
else
  git remote add origin "$REPO_URL"
fi

git add .
if ! git diff --cached --quiet; then
  git commit -m "Publish skills website"
fi

# Use token-authenticated URL only for this push command.
AUTHED_URL="https://${USERNAME}:${GITHUB_TOKEN}@github.com/${USERNAME}/${REPO}.git"
echo "Pushing site to main..."
git push -u "$AUTHED_URL" main

echo ""
echo "Repository: https://github.com/${USERNAME}/${REPO}"
echo "Now enable GitHub Pages:"
echo "  Settings -> Pages -> Deploy from branch -> main / (root)"
echo "Expected URL:"
echo "  https://${USERNAME}.github.io/${REPO}/"
