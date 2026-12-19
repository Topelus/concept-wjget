#!/usr/bin/env node
// Captures d'écran sans dépendance : lance Chrome sans interface et le pilote par
// le protocole DevTools (WebSocket natif de Node ≥ 22).
// Usage : node scripts/capture.mjs <url> <fichier.png> [desktop|mobile] [full]
//   ex. : node scripts/capture.mjs http://localhost:4344/ captures/accueil-mobile.png mobile full
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, out, device = 'desktop'] = process.argv.slice(2);
const full = process.argv.includes('full');
if (!url || !out) { console.error('Usage : node scripts/capture.mjs <url> <out.png> [desktop|mobile] [full]'); process.exit(1); }

const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const port = 9300 + Math.floor(Math.random() * 500);
const profile = mkdtempSync(join(tmpdir(), 'kanvo-cap-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(200);
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch {}
}
if (!target) { chrome.kill(); throw new Error('Chrome injoignable'); }

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map(); const waiters = [];
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
  if (m.method) waiters.filter((w) => w.method === m.method).forEach((w) => w.resolve(m.params));
});
const send = (method, params = {}) => new Promise((resolve) => { const i = ++id; pending.set(i, resolve); ws.send(JSON.stringify({ id: i, method, params })); });
const once = (method) => new Promise((resolve) => waiters.push({ method, resolve }));

const dev = device === 'mobile'
  ? { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }
  : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false };
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', dev);
// Pleine page : animations coupées (« mouvement réduit »), sinon les blocs encore hors écran resteraient invisibles
if (process.argv.includes('full')) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
if (dev.mobile) await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
const loaded = once('Page.loadEventFired');
await send('Page.navigate', { url });
await loaded;
await sleep(900);

if (full) {
  // Pleine page : la fenêtre prend toute la hauteur du document (images différées chargées,
  // barre d'onglets fixe posée en bas de la page).
  // Les sections en content-visibility: auto sont d'abord estimées : on force leur rendu avant de
  // mesurer. Une seule mesure, car le rail (100vh) grandirait avec la fenêtre.
  await send('Runtime.evaluate', { expression: "document.head.insertAdjacentHTML('beforeend','<style>*{content-visibility:visible!important}</style>')" });
  await sleep(300);
  const { result } = await send('Runtime.evaluate', { expression: 'document.documentElement.scrollHeight', returnByValue: true });
  await send('Emulation.setDeviceMetricsOverride', { ...dev, height: result.value });
  await sleep(1500);
}
// Option « eval:<code> » : script lancé avant la capture (ex. défiler jusqu'à une scène animée)
const pre = process.argv.find((x) => x.startsWith('eval:'));
if (pre) { await send('Runtime.evaluate', { expression: pre.slice(5), awaitPromise: true }); await sleep(900); }
const shot = await send('Page.captureScreenshot', { format: 'png' });
writeFileSync(out, Buffer.from(shot.data, 'base64'));
ws.close(); chrome.kill();
console.log(`✓ ${out}`);
