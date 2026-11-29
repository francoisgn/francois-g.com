#!/usr/bin/env bash
# Copies a Crédit Immo support issue opened on this repository (public forms of
# the support page) to the app's private repository, once.
#
# Usage: credit-immo-relay.sh <event.json>   (GitHub Actions: "$GITHUB_EVENT_PATH")
# Env:   SITE_TOKEN  token for this repository (github.token, issues: write)
#        APP_TOKEN   fine-grained token, Issues read/write on APP_REPO only
#        GITHUB_REPOSITORY  this repository (owner/name)
#        APP_REPO    default francoisgn/ios-app_credit-immo
#        RELAY_MAX_PER_HOUR  default 10: above, nothing is copied (spam brake)
#
# The issue title and body come from anyone: they are read with jq and passed
# to gh as arguments or files, never evaluated; @mentions are neutralised so the
# copy notifies nobody. Labels are re-read from the API, whatever events fired.
# The app repository's latest copies are listed before creating: a re-run after
# a partial failure does not copy twice, and a burst of reports is capped.
set -euo pipefail

if [ -t 1 ] && [ -z "${NO_COLOR:-}" ]; then G=$'\033[32m'; Y=$'\033[33m'; R=$'\033[31m'; N=$'\033[0m'; else G=; Y=; R=; N=; fi
ok()   { printf '%sok%s   %s\n' "$G" "$N" "$1"; }
warn() { printf '%swarn%s %s\n' "$Y" "$N" "$1"; }
ko()   { printf '%sko%s   %s\n' "$R" "$N" "$1" >&2; exit 1; }

EVENT=${1:?usage: credit-immo-relay.sh <event.json>}
APP_REPO=${APP_REPO:-francoisgn/ios-app_credit-immo}
SITE_REPO=${GITHUB_REPOSITORY:?GITHUB_REPOSITORY is not set}
[ -n "${SITE_TOKEN:-}" ] || ko "SITE_TOKEN is empty"
[ -n "${APP_TOKEN:-}" ] || ko "APP_TOKEN is empty: set the repository secret CREDIT_IMMO_ISSUES_TOKEN (README › Crédit Immo support)"

APP_LABEL='app: credit-immo'
MAX_PER_HOUR=${RELAY_MAX_PER_HOUR:-10}
DONE_LABEL='status: relayed'

number=$(jq -r '.issue.number' "$EVENT")
case "$number" in ''|*[!0-9]*) ko "no issue number in $EVENT" ;; esac
url=$(jq -r '.issue.html_url' "$EVENT")
# @name → @<zero-width space>name (no mention); title ≤ 200 + prefix (limit 256),
# body ≤ 60000 (limit 65536).
title=$(jq -r '.issue.title | gsub("@"; "@\u200b") | .[0:200]' "$EVENT")
author=$(jq -r '.issue.user.login // "?"' "$EVENT")

labels=$(GH_TOKEN=$SITE_TOKEN gh api "repos/$SITE_REPO/issues/$number" --jq '.labels[].name')
has_label() { printf '%s\n' "$labels" | grep -qxF -- "$1"; }

if ! has_label "$APP_LABEL"; then ok "#$number is not a Crédit Immo report: nothing to do"; exit 0; fi
if has_label "$DONE_LABEL"; then ok "#$number is already relayed: nothing to do"; exit 0; fi

kind=()
if has_label 'type: bug'; then kind=(--label bug)
elif has_label 'question' || has_label 'type: question'; then kind=(--label question)
else warn "#$number has no type label: copied with feedback only"; fi

# The latest copies (REST list, no search index lag): dedup and spam brake.
since=$(date -u -d '1 hour ago' +%Y-%m-%dT%H:%M:%SZ 2>/dev/null || date -u -v-1H +%Y-%m-%dT%H:%M:%SZ)
copies=$(GH_TOKEN=$APP_TOKEN gh api "repos/$APP_REPO/issues?state=all&labels=feedback&sort=created&direction=desc&per_page=100" \
  --jq '.[] | select(.title | startswith("[Site #")) | "\(.created_at) \(.title | capture("^\\[Site #(?<n>[0-9]+)\\]").n)"')
if printf '%s\n' "$copies" | awk -v n="$number" '$2 == n { found = 1 } END { exit !found }'; then
  # copied by an earlier run that failed before labelling: finish the job only
  warn "#$number already has a copy in $APP_REPO: labelling only"
  GH_TOKEN=$SITE_TOKEN gh issue edit "$number" -R "$SITE_REPO" --add-label "$DONE_LABEL" > /dev/null
  exit 0
fi
recent=$(printf '%s\n' "$copies" | awk -v s="$since" 'NF && $1 > s' | wc -l | tr -d ' ')
if [ "$recent" -ge "$MAX_PER_HOUR" ]; then
  ko "$recent copies in the last hour (max $MAX_PER_HOUR): #$number not copied; re-add the label 'app: credit-immo' later"
fi

tmp=$(mktemp -d "${RUNNER_TEMP:-${TMPDIR:-/tmp}}/relay.XXXXXX")
trap 'rm -rf "$tmp"' EXIT
{
  # shellcheck disable=SC2016  # backticks are Markdown code, not a command
  printf 'Signalé sur le site par `%s` : %s\n\n---\n\n' "$author" "$url"
  jq -r '.issue.body // "" | gsub("@"; "@\u200b") | .[0:60000]' "$EVENT"
} > "$tmp/body.md"
cat > "$tmp/comment.md" <<'EOF'
Merci ! Votre message a bien été transmis au suivi de Crédit Immo. La réponse arrivera ici, dans cette issue.
EOF

GH_TOKEN=$APP_TOKEN gh issue create -R "$APP_REPO" --title "[Site #$number] $title" \
  --body-file "$tmp/body.md" --label feedback ${kind[@]+"${kind[@]}"} > /dev/null
ok "#$number copied to $APP_REPO"

# Labelled before commenting: if the comment fails, a re-run does not copy twice.
GH_TOKEN=$SITE_TOKEN gh issue edit "$number" -R "$SITE_REPO" \
  --add-label "$DONE_LABEL" --remove-label 'status: needs-triage' > /dev/null
GH_TOKEN=$SITE_TOKEN gh issue comment "$number" -R "$SITE_REPO" --body-file "$tmp/comment.md" > /dev/null
ok "#$number labelled '$DONE_LABEL' and answered"
