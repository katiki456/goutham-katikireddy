#!/usr/bin/env bash
set -euo pipefail

# Usage:
#   ./deploy_github_pages.sh https://github.com/<username>/<repo>.git
# Example:
#   ./deploy_github_pages.sh https://github.com/janedoe/skills-website.git

if [[ $# -ne 1 ]]; then
  echo "Usage: $0 <github_repo_url>"
  echo "Example: $0 https://github.com/<username>/<repo>.git"
  exit 1
fi

REPO_URL="$1"
SITE_DIR="$(cd "$(dirname "$0")" && pwd)"

cd "$SITE_DIR"

# Initialize a standalone git repo for this website folder.
if [[ ! -d .git ]]; then
  git init
  git branch -M main
fi

# Ensure remote exists and is up to date.
if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REPO_URL"
else
  git remote add origin "$REPO_URL"
fi

# Keep GitHub Pages from running Jekyll transforms.
touch .nojekyll

git add .
if ! git diff --cached --quiet; then
  git commit -m "Deploy skills website"
else
  echo "No content changes to commit."
fi

echo "Pushing to $REPO_URL (branch: main)..."
git push -u origin main

echo ""
echo "Done. In GitHub repo settings, set Pages source to:"
echo "  Branch: main"
echo "  Folder: / (root)"
