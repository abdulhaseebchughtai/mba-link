#!/usr/bin/env node
/**
 * Trigger a Metro reload for all connected Expo Go / simulator clients.
 * Called by the auto-reload file watcher when source files change.
 */
const http = require('http');

const port = process.env.MOBILE_PORT || 8081;

function triggerReload() {
  return new Promise((resolve) => {
    const req = http.request(
      { hostname: '127.0.0.1', port, path: '/reload', method: 'POST', timeout: 3000 },
      (res) => {
        res.resume();
        resolve(res.statusCode === 200);
      }
    );
    req.on('error', () => resolve(false));
    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });
    req.end();
  });
}

triggerReload().then((ok) => {
  const time = new Date().toLocaleTimeString();
  console.log(ok ? `[${time}] Auto-reload sent to Metro` : `[${time}] Metro reload skipped (server not ready)`);
});
