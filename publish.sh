#!/usr/bin/env bash
# Sends your changes to GitHub. Vercel then rebuilds the live site by itself.
#
#   bash publish.sh                      uses a standard message
#   bash publish.sh "New phone number"   uses your own message
set -euo pipefail
cd "$(dirname "$0")"

message="${*:-Update website}"

git add -A
if git diff --cached --quiet; then
  echo "No new changes in this folder."
else
  git commit --quiet -m "$message"
  echo "Saved: $message"
fi

# bring in anything that changed on GitHub first
if ! git pull --quiet --no-rebase --no-edit origin main; then
  git merge --abort 2>/dev/null || true
  echo "Could not combine your changes with GitHub. Nothing was sent. Copy the message above and ask for help."
  exit 1
fi

if [ "$(git rev-parse HEAD)" = "$(git rev-parse FETCH_HEAD)" ]; then
  echo "GitHub is already up to date."
  exit 0
fi

git push origin HEAD:main
echo "Done. The live site updates in about a minute: https://www.kmgloblaltechnologies.online"
