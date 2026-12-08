#!/usr/bin/env bash
# Setup for Claude Code cloud sessions: paste this file into the environment's setup script, or
# run it once in a session. Best effort, not yet tried in the cloud: check `node -v` afterwards. The project has no dependencies to install; it only
# needs Node 24 (CI's version; Node >= 22 works) and a Chrome for the browser checks.
set -uo pipefail
major() { node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0; }
if [ "$(major)" -lt 24 ]; then
  # The binary comes from the npm registry (reachable under the default "Limited" network
  # policy; nodejs.org may not be) and goes first on PATH for later shells.
  case "$(uname -m)" in x86_64) A=x64 ;; aarch64|arm64) A=arm64 ;; *) A= ;; esac
  DIR=/opt/node24
  if [ -n "$A" ] && npm install --prefix "$DIR" --no-save --silent "node-linux-$A@24" >/dev/null 2>&1; then
    mkdir -p "$DIR/bin" && ln -sf "$DIR/node_modules/node-linux-$A/bin/node" "$DIR/bin/node"
    echo "export PATH=$DIR/bin:\$PATH" > /etc/profile.d/node24.sh 2>/dev/null || true
    # at the top of ~/.bashrc: Ubuntu's returns early for non-interactive shells
    if ! grep -qs "$DIR/bin" ~/.bashrc; then
      { echo "export PATH=$DIR/bin:\$PATH"; cat ~/.bashrc 2>/dev/null; } > ~/.bashrc.new && mv ~/.bashrc.new ~/.bashrc
    fi
    export PATH="$DIR/bin:$PATH"; hash -r
  else
    echo "cloud-setup: could not install Node 24; staying on $(node -v) (>= 22 is enough)" >&2
  fi
fi
echo "cloud-setup: node $(node -v)"
for c in chromium chromium-browser google-chrome google-chrome-stable; do
  if command -v "$c" >/dev/null; then echo "cloud-setup: browser $(command -v "$c")"; exit 0; fi
done
echo "cloud-setup: no Chrome/Chromium on PATH; npm run smoke and the screenshots will fail" >&2
exit 0
