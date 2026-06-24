#!/usr/bin/env bash
# MBA Link — Expo / EAS deployment helper
set -euo pipefail
cd "$(dirname "$0")"

echo "→ Checking Expo login..."
eas whoami

echo "→ Project info"
eas project:info

PLATFORM="${1:-android}"
PROFILE="${2:-preview}"

echo "→ Starting EAS build ($PLATFORM / $PROFILE)..."
eas build --platform "$PLATFORM" --profile "$PROFILE"

echo "→ Done. Open dashboard:"
eas open
