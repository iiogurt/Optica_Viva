#!/usr/bin/env bash
# Two-phase release. Nothing is ever pushed to main directly: the version bump travels
# through a pull request like every other change, and only a tag is created afterwards.
# GitHub is reached through REST (`gh api`) only, and the tag is created on GitHub with the
# release, so `prepare` runs in Claude Code cloud sessions too (whose proxy blocks GraphQL and tag
# pushes). Cloud sessions may not create releases: `publish` runs in .github/workflows/release.yml
# when the release PR merges (or by hand there, or locally). The tag is lightweight (it was annotated before v1.102.1).
#
#   scripts/release.sh prepare X.Y.Z "type(scope): summary"
#       from an up-to-date main: checks + tests, branch release/vX.Y.Z, turn
#       "## [Unreleased]" into "## [X.Y.Z] - date" (+ compare links), bump package.json
#       and the README version, commit, push the branch, open the release PR.
#
#   scripts/release.sh publish X.Y.Z
#       after the release PR is merged (CI green): find its merge commit on main (later
#       merges are left for the next release), create the GitHub release from CHANGELOG with its
#       tag on that commit, then fetch the tag.
set -euo pipefail
cd "$(dirname "$0")/.."
REPO=https://github.com/iiogurt/Optica_Viva
API=repos/iiogurt/Optica_Viva
PHASE="${1:-}"; V="${2:-}"
[[ "$V" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "usage: $0 prepare X.Y.Z \"message\" | publish X.Y.Z" >&2; exit 1; }

on_fresh_main() {
  [ "$(git branch --show-current)" = main ] || { echo "switch to main first" >&2; exit 1; }
  [ -z "$(git status --porcelain)" ] || { echo "working tree not clean" >&2; exit 1; }
  git pull -q --ff-only
}

case "$PHASE" in
prepare)
  MSG="${3:?commit subject required}"
  on_fresh_main
  node scripts/check.mjs >/dev/null || { echo "checks failed (npm run check)" >&2; exit 1; }
  npm test >/dev/null || { echo "tests failed (npm test)" >&2; exit 1; }
  grep -q "^## \[Unreleased\]" CHANGELOG.md || { echo "CHANGELOG.md has no [Unreleased] section" >&2; exit 1; }
  grep -q "^## \[$V\]" CHANGELOG.md && { echo "CHANGELOG.md already has [$V]" >&2; exit 1; }
  PREV=$(node -p "require('./package.json').version")
  git switch -q -c "release/v$V"
  # CHANGELOG: open a dated section under Unreleased and update the compare links
  node - "$V" "$PREV" "$REPO" <<'JS'
const fs = require('fs'); const [V, PREV, REPO] = process.argv.slice(2);
let s = fs.readFileSync('CHANGELOG.md', 'utf8');
const date = new Date().toISOString().slice(0, 10);
s = s.replace('## [Unreleased]\n', `## [Unreleased]\n\n## [${V}] - ${date}\n`);
s = s.replace(/^\[Unreleased\]: .*$/m, `[Unreleased]: ${REPO}/compare/v${V}...HEAD\n[${V}]: ${REPO}/compare/v${PREV}...v${V}`);
fs.writeFileSync('CHANGELOG.md', s);
JS
  sed -i -E "s/\"version\": \"[0-9.]+\"/\"version\": \"$V\"/" package.json
  sed -i -E "s/Version \*\*[0-9.]+\*\*/Version **$V**/" README.md
  git add -A
  git commit -q -m "chore(release): v$V" -m "$MSG" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
  git push -q -u origin "release/v$V"
  NOTES=$(awk -v v="$V" '$0 ~ "^## \\[" v "\\]" {f=1; next} /^## \[/ {if (f) exit} f' CHANGELOG.md)
  gh api "$API/pulls" --jq .html_url -f base=main -f head="release/v$V" -f title="chore(release): v$V" -f body="$(printf 'Release **v%s**: %s\n\nAfter merge, the Release workflow runs `scripts/release.sh publish %s` to tag and publish.\n\n%s\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)' "$V" "$MSG" "$V" "$NOTES")"
  ;;
publish)
  on_fresh_main
  # Tag the release PR's merge commit, not HEAD: PRs merged after it belong to the next release.
  REL=$(git log --first-parent --format='%H %s' | awk -v s="chore(release): v$V" 'index($0, s) == 42 && (length($0) == 41 + length(s) || substr($0, 42 + length(s), 2) == " (") {print $1}')
  [ -n "$REL" ] || { echo "no 'chore(release): v$V' commit on main: merge the release PR first" >&2; exit 1; }
  [ "$(wc -l <<<"$REL")" = 1 ] || { echo "more than one 'chore(release): v$V' commit on main" >&2; exit 1; }
  [ "$(git show "$REL:package.json" | node -p "JSON.parse(require('fs').readFileSync(0, 'utf8')).version")" = "$V" ] || { echo "the release commit does not carry version $V" >&2; exit 1; }
  git fetch -q --tags
  git rev-parse -q --verify "refs/tags/v$V" >/dev/null && { echo "tag v$V exists" >&2; exit 1; }
  LATER=$(git rev-list --count "$REL..HEAD")
  [ "$LATER" = 0 ] || echo "note: tagging ${REL:0:7}; the $LATER later commit(s) on main stay unreleased"
  NOTES=$(mktemp)
  # awk reads to the end: quitting early would kill git show with SIGPIPE (exit 141 under pipefail).
  git show "$REL:CHANGELOG.md" | awk -v v="$V" '$0 ~ "^## \\[" v "\\]" {f=1; next} /^## \[/ {f=0} f' > "$NOTES"
  # The release creates the tag on GitHub at the release commit; main is untouched.
  gh api "$API/releases" --jq .html_url -f tag_name="v$V" -f target_commitish="$REL" -f name="v$V" -F body=@"$NOTES"
  git fetch -q origin "refs/tags/v$V:refs/tags/v$V"
  [ "$(git rev-parse "v$V^{commit}")" = "$REL" ] || { echo "tag v$V does not point at ${REL:0:7}: check the release on GitHub" >&2; exit 1; }
  rm -f "$NOTES"
  git branch -q -D "release/v$V" 2>/dev/null || true
  ;;
*) echo "unknown phase '$PHASE' (prepare | publish)" >&2; exit 1 ;;
esac
