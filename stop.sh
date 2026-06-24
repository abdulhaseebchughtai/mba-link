#!/bin/bash
# Stop MBA Link Expo dev server and emulators
ROOT="$(cd "$(dirname "$0")" && pwd)"
LOG_DIR="$ROOT/.logs"

red() { echo -e "\033[0;31m$*\033[0m"; }
green() { echo -e "\033[0;32m$*\033[0m"; }

echo ""
red "🛑 Stopping MBA Link..."
echo ""

stop_pid_file() {
  local name="$1"
  local file="$LOG_DIR/$name.pid"
  if [ -f "$file" ]; then
    local pid
    pid=$(cat "$file")
    if kill -0 "$pid" 2>/dev/null; then
      kill "$pid" 2>/dev/null || true
      sleep 1
      kill -9 "$pid" 2>/dev/null || true
      green "✓ Stopped $name (pid $pid)"
    fi
    rm -f "$file"
  fi
}

stop_pid_file "expo"
stop_pid_file "auto-reload"
stop_pid_file "android-emulator"

for port in 8081 8082; do
  if lsof -ti:"$port" &>/dev/null; then
    lsof -ti:"$port" | xargs kill -9 2>/dev/null || true
    green "✓ Freed port $port"
  fi
done

echo ""
green "Done."
echo ""
