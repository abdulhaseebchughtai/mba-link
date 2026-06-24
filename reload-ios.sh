#!/bin/bash
# Reload MBA Link in iOS Simulator (Metro must already be running)
ROOT="$(cd "$(dirname "$0")" && pwd)"
MOBILE_PORT="${MOBILE_PORT:-8081}"
XCODE_DEV_DIR="/Applications/Xcode.app/Contents/Developer"

export DEVELOPER_DIR="$XCODE_DEV_DIR"
export PATH="$XCODE_DEV_DIR/usr/bin:$PATH"

if ! curl -sf "http://127.0.0.1:${MOBILE_PORT}/status" 2>/dev/null | grep -q "running"; then
  echo "Metro is not reachable at 127.0.0.1:${MOBILE_PORT}. Run ./start.sh first."
  exit 1
fi

echo "Reloading exp://127.0.0.1:${MOBILE_PORT} in iOS Simulator..."
xcrun simctl openurl booted "exp://127.0.0.1:${MOBILE_PORT}"
echo "Done. If Expo Go shows an error, tap Try again."
