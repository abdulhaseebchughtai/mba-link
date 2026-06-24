#!/bin/bash
# MBA Link — start Expo on iOS Simulator (default) and print QR code
#
# Usage:
#   ./start.sh           → iOS Simulator + Expo Go (default)
#   ./start.sh ios       → same as default
#   ./start.sh web       → app in browser
#   ./start.sh android   → Android Emulator + QR (optional)
#   ./start.sh all       → iOS Simulator + QR + DevTools (no Android emulator)
#
# Stop: ./stop.sh

set -e

ROOT="$(cd "$(dirname "$0")" && pwd)"
LOG_DIR="$ROOT/.logs"
MOBILE_PORT="${MOBILE_PORT:-8081}"
IOS_SIMULATOR_NAME="${IOS_SIMULATOR_NAME:-iPhone 16}"
XCODE_DEV_DIR="/Applications/Xcode.app/Contents/Developer"
EXPO_GO_IOS_VERSION="${EXPO_GO_IOS_VERSION:-56.0.3}"
EXPO_GO_ANDROID_VERSION="${EXPO_GO_ANDROID_VERSION:-56.0.1}"
EXPO_GO_CACHE_DIR="$ROOT/.cache/expo-go"
EXPO_GO_IOS_APP_PATH="$EXPO_GO_CACHE_DIR/ios/Expo Go.app"
EXPO_GO_IOS_TARBALL_URL="https://github.com/expo/expo-go-releases/releases/download/Expo-Go-${EXPO_GO_IOS_VERSION}/Expo-Go-${EXPO_GO_IOS_VERSION}.tar.gz"

MODE=""

red() { echo -e "\033[0;31m$*\033[0m"; }
green() { echo -e "\033[0;32m$*\033[0m"; }
yellow() { echo -e "\033[0;33m$*\033[0m"; }
cyan() { echo -e "\033[0;36m$*\033[0m"; }

usage() {
  echo ""
  echo "Usage: ./start.sh [ios|web|android|all]"
  echo ""
  echo "  (no args)  iOS Simulator + Expo Go (default)"
  echo "  ios        Same as default"
  echo "  all        iOS Simulator + QR + DevTools"
  echo "  web        Open app in browser"
  echo "  android    Android Emulator + QR (optional)"
  echo ""
  echo "  Stop:      ./stop.sh"
  echo ""
}

for arg in "$@"; do
  case "$arg" in
    web|ios|android|all) MODE="$arg" ;;
    -h|--help) usage; exit 0 ;;
    *)
      red "Unknown argument: $arg"
      usage
      exit 1
      ;;
  esac
done

if [ -z "$MODE" ]; then
  MODE="ios"
fi

detect_lan_ip() {
  local ip=""
  ip=$(ipconfig getifaddr en0 2>/dev/null) || true
  if [ -z "$ip" ]; then
    ip=$(ipconfig getifaddr en1 2>/dev/null) || true
  fi
  echo "${ip:-127.0.0.1}"
}

print_expo_qr() {
  local expo_url="$1"
  local label="${2:-Scan this QR in Expo Go on a physical device}"
  local png_path="$ROOT/expo-qr.png"

  cyan "  $label"
  echo ""
  yellow "  (Rendering QR…)"
  if npx -y qrcode-terminal@0.12.0 "$expo_url" 2>/dev/null; then
    echo ""
  else
    yellow "  (Could not render QR in terminal — use the PNG or enter the URL manually.)"
    echo ""
  fi

  if command -v python3 &>/dev/null; then
    if python3 -c "
import urllib.parse, urllib.request
url = '$expo_url'
qr = 'https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=' + urllib.parse.quote(url)
urllib.request.urlretrieve(qr, '$png_path')
" 2>/dev/null; then
      green "  QR PNG:    $png_path"
      command -v open &>/dev/null && open "$png_path" 2>/dev/null || true
    else
      yellow "  Could not save QR PNG (network required)."
    fi
  fi
  echo ""
}

print_expo_links() {
  local lan_ip="$1"
  local mode="$2"

  local devtools_url="http://localhost:${MOBILE_PORT}"
  local expo_ios="exp://127.0.0.1:${MOBILE_PORT}"
  local expo_localhost="exp://localhost:${MOBILE_PORT}"
  local expo_lan="exp://${lan_ip}:${MOBILE_PORT}"

  echo ""
  green "════════════════════════════════════════"
  green "  MBA Link — Expo links"
  green "════════════════════════════════════════"
  echo ""
  cyan "  Metro / Dev tools (browser on Mac):"
  green "  $devtools_url"
  echo ""

  case "$mode" in
    web)
      cyan "  Web app:"
      green "  $devtools_url"
      ;;
    ios)
      cyan "  iOS Simulator (Expo Go):"
      green "  $expo_ios"
      echo "  alt:       $expo_localhost"
      yellow "  Opens automatically in the Simulator."
      ;;
    android)
      cyan "  Android Emulator (Expo Go):"
      green "  $expo_ios"
      echo ""
      cyan "  Physical Android phone (same Wi‑Fi as Mac):"
      green "  $expo_lan"
      echo ""
      print_expo_qr "$expo_lan"
      ;;
    all)
      cyan "  iOS Simulator (Expo Go):"
      green "  $expo_ios"
      echo "  alt:       $expo_localhost"
      echo ""
      cyan "  Physical device on same Wi‑Fi (optional):"
      green "  $expo_lan"
      echo ""
      print_expo_qr "$expo_lan"
      ;;
  esac

  echo ""
}

setup_xcode() {
  if [ -d "$XCODE_DEV_DIR" ]; then
    export DEVELOPER_DIR="$XCODE_DEV_DIR"
    export PATH="$XCODE_DEV_DIR/usr/bin:$PATH"
  else
    yellow "Xcode not found at $XCODE_DEV_DIR — iOS Simulator will be skipped."
    return 1
  fi
}

setup_android_sdk() {
  if [ -n "$ANDROID_HOME" ] && [ -d "$ANDROID_HOME" ]; then
    export PATH="$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$PATH"
    return 0
  fi
  if [ -d "$HOME/Library/Android/sdk" ]; then
    export ANDROID_HOME="$HOME/Library/Android/sdk"
    export PATH="$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$PATH"
    return 0
  fi
  return 1
}

mkdir -p "$LOG_DIR"

echo ""
green "📱 MBA Link — starting ($MODE)..."
echo ""

for port in "$MOBILE_PORT" 8082; do
  if lsof -ti:"$port" &>/dev/null; then
    yellow "Stopping old process on port $port..."
    lsof -ti:"$port" | xargs kill -9 2>/dev/null || true
    sleep 1
  fi
done

if [ ! -d "$ROOT/node_modules" ]; then
  yellow "Installing dependencies..."
  (cd "$ROOT" && npm install)
fi

LAN_IP="$(detect_lan_ip)"
WEB_URL="http://localhost:${MOBILE_PORT}"

# Use --host lan so Metro listens on all interfaces (including IPv4 127.0.0.1).
# --host localhost binds IPv6-only on macOS; Expo Go uses 127.0.0.1 and fails to connect.
EXPO_HOST="lan"

start_expo() {
  local expo_args=("$@")
  yellow "Starting Expo on host: $EXPO_HOST (port $MOBILE_PORT, manifest 127.0.0.1)..."
  cd "$ROOT"
  local clear_flag=()
  [ "${CLEAR:-0}" = "1" ] && clear_flag=(--clear)
  # Empty CI="" breaks Expo CLI (GetEnv.NoBoolean); force a valid value.
  nohup env CI=0 FAST_REFRESH=true REACT_NATIVE_PACKAGER_HOSTNAME=127.0.0.1 \
    npx expo start "${clear_flag[@]}" --port "$MOBILE_PORT" --host "$EXPO_HOST" "${expo_args[@]}" \
    >> "$LOG_DIR/expo.log" 2>&1 < /dev/null &
  disown $! 2>/dev/null || true
  sleep 2
  if lsof -ti:"$MOBILE_PORT" &>/dev/null; then
    lsof -ti:"$MOBILE_PORT" | head -1 > "$LOG_DIR/expo.pid"
  fi
}

metro_ready() {
  curl -sf "http://127.0.0.1:${MOBILE_PORT}/status" 2>/dev/null | grep -q "running"
}

wait_for_metro() {
  for i in {1..90}; do
    if metro_ready; then
      green "✓ Expo dev server ready — http://127.0.0.1:${MOBILE_PORT}"
      return 0
    fi
    if curl -sf "$WEB_URL" &>/dev/null; then
      green "✓ Expo dev server ready — $WEB_URL"
      return 0
    fi
    sleep 2
    if [ "$i" -eq 90 ]; then
      red "✗ Expo failed to start. See $LOG_DIR/expo.log"
      tail -20 "$LOG_DIR/expo.log" 2>/dev/null || true
      exit 1
    fi
  done
}

verify_metro_running() {
  if metro_ready; then
    green "✓ Metro is running on 127.0.0.1 — Expo Go can connect"
    return 0
  fi
  red "✗ Metro not reachable at 127.0.0.1:${MOBILE_PORT}. Run ./start.sh again or check $LOG_DIR/expo.log"
  return 1
}

start_auto_reload() {
  stop_pid_file() {
    local file="$LOG_DIR/auto-reload.pid"
    if [ -f "$file" ]; then
      local pid
      pid=$(cat "$file")
      kill "$pid" 2>/dev/null || true
      rm -f "$file"
    fi
  }
  stop_pid_file

  yellow "Starting auto-reload watcher..."
  nohup env MOBILE_PORT="$MOBILE_PORT" \
    node "$ROOT/scripts/auto-reload.js" \
    >> "$LOG_DIR/auto-reload.log" 2>&1 < /dev/null &
  disown $! 2>/dev/null || true
  echo $! > "$LOG_DIR/auto-reload.pid"
  green "✓ Auto-reload enabled — save any file to refresh the app"
}

wait_for_ios_bundle() {
  yellow "Building iOS bundle (first run may take ~30s)..."
  local bundle_url="${WEB_URL}/index.ts.bundle?platform=ios&dev=true&minify=false"
  for i in {1..90}; do
    if curl -sf "$bundle_url" -o /dev/null 2>/dev/null; then
      green "✓ iOS bundle ready"
      return 0
    fi
    if grep -q "iOS Bundled" "$LOG_DIR/expo.log" 2>/dev/null; then
      sleep 2
      if curl -sf "$bundle_url" -o /dev/null 2>/dev/null; then
        green "✓ iOS bundle ready"
        return 0
      fi
    fi
    sleep 2
  done
  red "✗ iOS bundle did not finish. See $LOG_DIR/expo.log"
  return 1
}

ios_simulator_udid() {
  xcrun simctl list devices available 2>/dev/null | grep -F "$IOS_SIMULATOR_NAME (" | head -1 | sed -E 's/^[[:space:]]*//; s/.*\(([A-F0-9-]+)\).*/\1/'
}

open_ios_simulator() {
  setup_xcode || return 1
  yellow "Opening iOS Simulator ($IOS_SIMULATOR_NAME)..."

  local udid
  udid="$(ios_simulator_udid)"
  if [ -z "$udid" ]; then
    red "✗ No available simulator named \"$IOS_SIMULATOR_NAME\""
    yellow "  Available devices:"
    xcrun simctl list devices available 2>/dev/null | grep -i iphone | head -5 || true
    return 1
  fi

  xcrun simctl boot "$udid" 2>/dev/null || true
  open -a Simulator --args -CurrentDeviceUDID "$udid"
  sleep 3
  green "✓ iOS Simulator opened"
}

install_expo_go_ios() {
  setup_xcode || return 1

  if [ ! -f "$EXPO_GO_IOS_APP_PATH/Info.plist" ]; then
    yellow "Downloading Expo Go ${EXPO_GO_IOS_VERSION} for iOS Simulator (~60MB, one-time)..."
    mkdir -p "$EXPO_GO_CACHE_DIR/ios"
    local tarball="$EXPO_GO_CACHE_DIR/ios/Expo-Go-${EXPO_GO_IOS_VERSION}.tar.gz"
    local staging="$EXPO_GO_CACHE_DIR/ios/staging"

    rm -rf "$staging" "$EXPO_GO_IOS_APP_PATH"
    mkdir -p "$staging"
    curl -fL --progress-bar -o "$tarball" "$EXPO_GO_IOS_TARBALL_URL"
    tar -xzf "$tarball" -C "$staging"
    mv "$staging" "$EXPO_GO_IOS_APP_PATH"
    green "✓ Expo Go ${EXPO_GO_IOS_VERSION} cached for iOS"
  else
    green "✓ Expo Go ${EXPO_GO_IOS_VERSION} already cached for iOS"
  fi

  yellow "Installing Expo Go on iOS Simulator..."
  xcrun simctl uninstall booted host.exp.Exponent 2>/dev/null || true
  xcrun simctl install booted "$EXPO_GO_IOS_APP_PATH"
  green "✓ Expo Go ${EXPO_GO_IOS_VERSION} installed on iOS Simulator"
}

launch_ios_expo_go() {
  setup_xcode || return 1
  local expo_url="exp://127.0.0.1:${MOBILE_PORT}"

  if ! metro_ready; then
    red "✗ Metro is not running on 127.0.0.1 — cannot launch Expo Go"
    return 1
  fi

  install_expo_go_ios || return 1

  yellow "Opening MBA Link in Expo Go (iOS)..."
  sleep 2
  xcrun simctl openurl booted "$expo_url" 2>/dev/null || true
  green "✓ Launched $expo_url"

  # Expo Go often opens before Metro is fully reachable; retry once if needed.
  sleep 4
  if ! metro_ready; then
    yellow "Metro dropped — skipping Expo Go retry"
    return 1
  fi
  yellow "Reloading Expo Go (ensures 127.0.0.1 connection)..."
  xcrun simctl openurl booted "$expo_url" 2>/dev/null || true
}

android_emulator_name() {
  emulator -list-avds 2>/dev/null | head -1
}

open_android_emulator() {
  setup_android_sdk || return 1
  if ! command -v emulator &>/dev/null; then
    yellow "Android emulator not found."
    return 1
  fi
  local avd
  avd="$(android_emulator_name)"
  if [ -z "$avd" ]; then
    yellow "No Android AVD found."
    return 1
  fi
  yellow "Opening Android Emulator ($avd)..."
  if ! adb devices 2>/dev/null | grep -q "emulator"; then
    nohup emulator -avd "$avd" -no-snapshot-load >> "$LOG_DIR/android-emulator.log" 2>&1 &
    echo $! > "$LOG_DIR/android-emulator.pid"
  fi
  for i in {1..60}; do
    if adb shell getprop sys.boot_completed 2>/dev/null | grep -q "1"; then
      green "✓ Android Emulator ready"
      return 0
    fi
    sleep 3
  done
  return 1
}

install_expo_go_android() {
  setup_android_sdk || return 1
  local apk_path="$EXPO_GO_CACHE_DIR/android/Expo-Go-${EXPO_GO_ANDROID_VERSION}.apk"
  local apk_url="https://github.com/expo/expo-go-releases/releases/download/Expo-Go-${EXPO_GO_ANDROID_VERSION}/Expo-Go-${EXPO_GO_ANDROID_VERSION}.apk"
  if [ ! -f "$apk_path" ]; then
    mkdir -p "$EXPO_GO_CACHE_DIR/android"
    curl -fL --progress-bar -o "$apk_path" "$apk_url"
  fi
  adb install -r "$apk_path" >> "$LOG_DIR/android.log" 2>&1 || true
}

launch_android_expo_go() {
  setup_android_sdk || return 1
  adb reverse tcp:"$MOBILE_PORT" tcp:"$MOBILE_PORT" 2>/dev/null || true
  adb shell am start -a android.intent.action.VIEW -d "exp://127.0.0.1:${MOBILE_PORT}" host.exp.exponent 2>/dev/null || true
}

start_ios_flow() {
  local show_qr="${1:-no}"
  # Match food-delivery order: simulator → metro → bundle → THEN open Expo Go
  open_ios_simulator || true
  start_expo
  wait_for_metro
  wait_for_ios_bundle || exit 1
  start_auto_reload
  launch_ios_expo_go || true
  verify_metro_running || true
  if [ "$show_qr" = "yes" ]; then
    print_expo_links "$LAN_IP" "all"
    command -v open &>/dev/null && open "$WEB_URL" && green "✓ Opened Expo DevTools in browser"
  else
    print_expo_links "$LAN_IP" "ios"
  fi
}

case "$MODE" in
  web)
    start_expo --web
    wait_for_metro
    start_auto_reload
    command -v open &>/dev/null && open "$WEB_URL" && green "✓ Opened browser"
    print_expo_links "$LAN_IP" "web"
    ;;
  ios)
    start_ios_flow "no"
    ;;
  all)
    start_ios_flow "yes"
    ;;
  android)
    open_android_emulator || true
    start_expo
    wait_for_metro
    start_auto_reload
    install_expo_go_android || true
    launch_android_expo_go || true
    print_expo_links "$LAN_IP" "android"
    ;;
esac

echo ""
cyan "  Auto-reload: save any .ts/.tsx/.css file — the app refreshes automatically."
cyan "  Manual reload: ⌘R in Simulator, or run ./reload-ios.sh"
echo ""
cyan "  If Expo Go shows \"Could not connect\", tap Try again (Metro must stay running)."
cyan "  Demo: tap \"Continue as guest\" on login, or use any email + password (6+ chars)"
echo ""
echo "  Logs: $LOG_DIR/expo.log"
echo ""
yellow "  Stop: ./stop.sh"
echo ""
