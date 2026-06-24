#!/usr/bin/env node
/**
 * Watches source files and triggers Metro reload on save.
 */
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const ROOT = path.join(__dirname, '..');
const DEBOUNCE_MS = 600;
const WATCH_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx', '.css', '.json']);

let debounceTimer;
let pending = false;

function triggerReload() {
  const script = path.join(__dirname, 'trigger-reload.js');
  spawn(process.execPath, [script], {
    cwd: ROOT,
    env: process.env,
    stdio: 'inherit',
  });
}

function scheduleReload() {
  if (pending) return;
  pending = true;
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    pending = false;
    triggerReload();
  }, DEBOUNCE_MS);
}

function shouldWatchFile(filename) {
  if (!filename || filename.includes('node_modules')) return false;
  return WATCH_EXTENSIONS.has(path.extname(filename));
}

function watchPath(targetPath) {
  if (!fs.existsSync(targetPath)) return;

  fs.watch(targetPath, { recursive: true }, (_, filename) => {
    if (shouldWatchFile(filename)) scheduleReload();
  });
}

console.log('Auto-reload watcher running — save a file to refresh the app');

watchPath(path.join(ROOT, 'src'));

for (const file of ['App.tsx', 'index.ts', 'global.css', 'app.json']) {
  const filePath = path.join(ROOT, file);
  if (fs.existsSync(filePath)) {
    fs.watch(filePath, () => scheduleReload());
  }
}

process.on('SIGINT', () => process.exit(0));
process.on('SIGTERM', () => process.exit(0));
