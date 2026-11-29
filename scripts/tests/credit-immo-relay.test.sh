#!/usr/bin/env bash
# Tests for scripts/credit-immo-relay.sh with a stubbed `gh` (no network).
# Run: scripts/tests/credit-immo-relay.test.sh   (bash 3.2+, jq)
set -u

HERE=$(cd "$(dirname "$0")" && pwd)
RELAY="$HERE/../credit-immo-relay.sh"
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT

if [ -t 1 ] && [ -z "${NO_COLOR:-}" ]; then G=$'\033[32m'; R=$'\033[31m'; N=$'\033[0m'; else G=; R=; N=; fi
fails=0
ok() { printf '%sok%s   %s\n' "$G" "$N" "$1"; }
ko() { printf '%sko%s   %s\n' "$R" "$N" "$1"; fails=$((fails + 1)); }

# Stub: logs every call (token used + args) to $LOG, prints the labels of the
# public issue for `gh api`, fails on demand for the app repository.
mkdir -p "$WORK/bin"
cat > "$WORK/bin/gh" <<'STUB'
#!/usr/bin/env bash
{ printf 'token=%s' "${GH_TOKEN:-}"; for a in "$@"; do printf ' [%s]' "$a"; done; printf '\n'; } >> "$LOG"
case "$1" in
  api) printf '%s\n' "$STUB_LABELS" ;;
  issue)
    if [ "$2" = create ]; then
      [ "${STUB_FAIL_CREATE:-0}" = 1 ] && { echo "HTTP 401" >&2; exit 1; }
      # keep the body for the assertions
      while [ $# -gt 0 ]; do [ "$1" = --body-file ] && cp "$2" "$WORK/created-body"; shift; done
      echo "https://github.com/francoisgn/ios-app_credit-immo/issues/999"
    fi ;;
esac
STUB
chmod +x "$WORK/bin/gh"

event() { # $1 title, $2 body
  jq -n --arg t "$1" --arg b "$2" '{issue: {number: 42, title: $t, body: $b,
    html_url: "https://github.com/francoisgn/francois-g.com/issues/42", user: {login: "someone"}}}' \
    > "$WORK/event.json"
}

run() { # $1 labels (one per line); extra env before the call
  : > "$WORK/log"; rm -f "$WORK/created-body"
  env PATH="$WORK/bin:$PATH" LOG="$WORK/log" WORK="$WORK" STUB_LABELS="$1" \
    GITHUB_REPOSITORY=francoisgn/francois-g.com SITE_TOKEN=site-t APP_TOKEN="${APP_TOKEN-app-t}" \
    STUB_FAIL_CREATE="${STUB_FAIL_CREATE:-0}" RUNNER_TEMP="$WORK" \
    bash "$RELAY" "$WORK/event.json" > "$WORK/out" 2>&1
  rc=$?
}

has() { grep -qF -- "$1" "$WORK/log"; }

# 1. A bug report is copied once, then the public issue is labelled and answered.
event 'Mensualité fausse' 'Le calcul donne 0 €'
run $'app: credit-immo\ntype: bug\nstatus: needs-triage'
if [ "$rc" -eq 0 ] \
  && has 'token=app-t [issue] [create] [-R] [francoisgn/ios-app_credit-immo] [--title] [[Site #42] Mensualité fausse]' \
  && has '[--label] [feedback] [--label] [bug]' \
  && has 'token=site-t [issue] [edit] [42] [-R] [francoisgn/francois-g.com] [--add-label] [status: relayed] [--remove-label] [status: needs-triage]' \
  && has 'token=site-t [issue] [comment] [42]' \
  && grep -qF 'https://github.com/francoisgn/francois-g.com/issues/42' "$WORK/created-body" \
  && grep -qF 'Le calcul donne 0 €' "$WORK/created-body" \
  && ! grep -qF 'issues/999' "$WORK/log"; then
  ok "bug report relayed with link, labels, public label and comment"
else ko "bug report relayed"; cat "$WORK/out" "$WORK/log"; fi

# 2. Labelled before the comment: a failing comment never causes a second copy.
if [ "$(grep -n '\[edit\]' "$WORK/log" | cut -d: -f1)" -lt "$(grep -n '\[comment\]' "$WORK/log" | cut -d: -f1)" ]; then
  ok "public issue labelled relayed before the comment"
else ko "label before comment"; fi

# 3. Question → label question.
run $'app: credit-immo\ntype: question'
if has '[--label] [feedback] [--label] [question]'; then ok "question gets the question label"
else ko "question label"; cat "$WORK/log"; fi

# 4. Already relayed (opened + labeled events, or a re-run) → nothing written.
run $'app: credit-immo\ntype: bug\nstatus: relayed'
if [ "$rc" -eq 0 ] && ! has '[create]' && ! has '[comment]' && ! has '[edit]'; then ok "already relayed: no second copy"
else ko "already relayed"; cat "$WORK/log"; fi

# 5. Not a Crédit Immo issue → nothing written.
run $'type: bug\narea: site'
if [ "$rc" -eq 0 ] && ! has '[create]'; then ok "other issues are ignored"
else ko "other issues ignored"; cat "$WORK/log"; fi

# 6. Labels are re-read from the API, not trusted from the event.
if has 'token=site-t [api] [repos/francoisgn/francois-g.com/issues/42]'; then ok "labels re-read from the API"
else ko "labels re-read"; fi

# 7. App repository refuses → failure, public issue untouched.
STUB_FAIL_CREATE=1 run $'app: credit-immo\ntype: bug'
if [ "$rc" -ne 0 ] && ! has '[comment]' && ! has '[edit]'; then ok "creation failure: job fails, public issue untouched"
else ko "creation failure"; cat "$WORK/log"; fi

# 8. Missing token → failure before any call.
APP_TOKEN='' run $'app: credit-immo\ntype: bug'
if [ "$rc" -ne 0 ] && [ ! -s "$WORK/log" ] && grep -qi 'APP_TOKEN' "$WORK/out"; then ok "missing token: clear failure, no call"
else ko "missing token"; cat "$WORK/out" "$WORK/log"; fi

# 9. Hostile title/body are data, never executed.
# shellcheck disable=SC2016  # literal $( ) and backticks: the hostile input under test
event '$(touch '"$WORK"'/pwned) `touch '"$WORK"'/pwned2` "quote' 'body $(touch '"$WORK"'/pwned3)'
run $'app: credit-immo\ntype: bug'
# shellcheck disable=SC2016
if [ ! -e "$WORK/pwned" ] && [ ! -e "$WORK/pwned2" ] && [ ! -e "$WORK/pwned3" ] \
  && grep -qF 'body $(touch' "$WORK/created-body"; then ok "hostile title and body kept as text"
else ko "hostile input"; fi

[ "$fails" -eq 0 ] || { printf '%sko%s   %d test(s) failed\n' "$R" "$N" "$fails"; exit 1; }
printf '%sok%s   all relay tests passed\n' "$G" "$N"
