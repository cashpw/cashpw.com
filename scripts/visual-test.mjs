#!/usr/bin/env node
/**
 * Zero-dependency visual screenshot golden + full-site DOM invariant harness.
 *
 * Uses preinstalled: hugo, google-chrome (CDP over native Node WebSocket),
 * and ImageMagick (`magick compare` / `magick identify`).
 *
 * Usage:
 *   node scripts/visual-test.mjs [--update] [--save-dir <dir>] [--diff-dir <dir>]
 */

import { execFileSync, spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const GOLDENS_DIR = path.join(REPO_ROOT, 'tests', 'visual', 'goldens');

const GOLDEN_PAGES = [
  { name: 'home', route: '/' },
  { name: 'posts', route: '/posts/' },
  { name: 'proj-blog', route: '/posts/21336625-aab6-421f-98c8-988538fc0846/' },
  { name: 'deliberate-practice', route: '/posts/a1d74568-61f0-4a01-8aab-184d1b7a9752/' },
  { name: 'hide-private-links', route: '/posts/3643c979-736a-408e-9122-0cc8aea2ca85/' },
  { name: 'applied-cognitive-task-analysis', route: '/posts/31152f53-1769-454c-be11-643a5405eb5d/' },
];

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 900, mobile: false },
  { name: 'mobile', width: 390, height: 844, mobile: true },
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
};

function parseArgs(argv) {
  const opts = { update: false, saveDir: null, diffDir: null };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--update') {
      opts.update = true;
    } else if (arg === '--save-dir') {
      opts.saveDir = path.resolve(argv[++i]);
    } else if (arg === '--diff-dir') {
      opts.diffDir = path.resolve(argv[++i]);
    } else if (arg === '-h' || arg === '--help') {
      console.log('Usage: node scripts/visual-test.mjs [--update] [--save-dir <dir>] [--diff-dir <dir>]');
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return opts;
}

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const safePath = path.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, '');
      let filePath = path.join(rootDir, safePath);

      try {
        if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
          filePath = path.join(filePath, 'index.html');
        }
        if (!filePath.startsWith(rootDir) || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Not Found');
          return;
        }
        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-store' });
        fs.createReadStream(filePath).pipe(res);
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(String(err));
      }
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

function discoverRoutes(publicDir) {
  const routes = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile() && entry.name === 'index.html') {
        const relDir = path.relative(publicDir, dir);
        routes.push(relDir ? `/${relDir.split(path.sep).join('/')}/` : '/');
      }
    }
  }
  walk(publicDir);
  routes.sort();
  return routes;
}

function launchChrome(profileDir) {
  return new Promise((resolve, reject) => {
    const chrome = spawn('google-chrome', [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--hide-scrollbars',
      '--force-color-profile=srgb',
      '--font-render-hinting=none',
      '--disable-background-networking',
      '--disable-default-apps',
      '--disable-extensions',
      '--disable-sync',
      '--metrics-recording-only',
      '--no-first-run',
      '--remote-debugging-port=0',
      `--user-data-dir=${profileDir}`,
      'about:blank',
    ], { stdio: ['ignore', 'ignore', 'pipe'] });

    let stderr = '';
    const timeout = setTimeout(() => {
      chrome.kill('SIGKILL');
      reject(new Error(`Timed out waiting for Chrome DevTools. stderr:\n${stderr}`));
    }, 15000);

    chrome.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
      const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        clearTimeout(timeout);
        resolve({ chrome, browserWsUrl: match[1] });
      }
    });

    chrome.on('exit', (code) => {
      clearTimeout(timeout);
      reject(new Error(`Chrome exited early with code ${code}. stderr:\n${stderr}`));
    });
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', (e) => reject(e.error || new Error('WebSocket error')), { once: true });
    });
    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id) {
        const entry = this.pending.get(msg.id);
        if (entry) {
          this.pending.delete(msg.id);
          if (msg.error) {
            entry.reject(new Error(`CDP ${msg.error.code}: ${msg.error.message}`));
          } else {
            entry.resolve(msg.result);
          }
        }
      } else if (msg.method) {
        const handlers = this.listeners.get(msg.method);
        if (handlers) {
          for (const fn of handlers) fn(msg.params);
        }
      }
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, new Set());
    this.listeners.get(method).add(fn);
  }

  off(method, fn) {
    this.listeners.get(method)?.delete(fn);
  }

  waitFor(method, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.off(method, handler);
        reject(new Error(`Timed out waiting for CDP event ${method}`));
      }, timeoutMs);
      const handler = (params) => {
        clearTimeout(timer);
        this.off(method, handler);
        resolve(params);
      };
      this.on(method, handler);
    });
  }

  close() {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.close();
    }
  }
}

function getImageDimensions(pngPath) {
  const out = execFileSync('magick', ['identify', '-format', '%w %h', pngPath], { encoding: 'utf8' }).trim();
  const [w, h] = out.split(/\s+/).map(Number);
  return { w, h };
}

function comparePngs(goldenPath, actualPath, diffOutPath, tmpDir) {
  const goldenBuf = fs.readFileSync(goldenPath);
  const actualBuf = fs.readFileSync(actualPath);
  if (sha256(goldenBuf) === sha256(actualBuf)) {
    return { status: 'identical', diffPixels: 0, dimChanged: false };
  }

  const gDim = getImageDimensions(goldenPath);
  const aDim = getImageDimensions(actualPath);
  const dimChanged = gDim.w !== aDim.w || gDim.h !== aDim.h;

  let cmpGolden = goldenPath;
  let cmpActual = actualPath;
  if (dimChanged) {
    const maxW = Math.max(gDim.w, aDim.w);
    const maxH = Math.max(gDim.h, aDim.h);
    cmpGolden = path.join(tmpDir, `pad-g-${path.basename(goldenPath)}`);
    cmpActual = path.join(tmpDir, `pad-a-${path.basename(actualPath)}`);
    execFileSync('magick', [goldenPath, '-background', '#fffff8', '-gravity', 'NorthWest', '-extent', `${maxW}x${maxH}`, cmpGolden]);
    execFileSync('magick', [actualPath, '-background', '#fffff8', '-gravity', 'NorthWest', '-extent', `${maxW}x${maxH}`, cmpActual]);
  }

  const outTarget = diffOutPath || 'null:';
  let diffPixels = 0;
  try {
    execFileSync('magick', ['compare', '-metric', 'AE', cmpGolden, cmpActual, outTarget], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    diffPixels = 0;
  } catch (err) {
    const stderr = (err.stderr || '').toString().trim();
    const num = Number(stderr.split(/\s+/)[0]);
    if (err.status === 1 && Number.isFinite(num)) {
      diffPixels = num;
    } else {
      throw new Error(`magick compare failed (exit ${err.status}): ${stderr}`);
    }
  }

  if (diffPixels === 0 && !dimChanged) {
    if (diffOutPath && fs.existsSync(diffOutPath)) fs.unlinkSync(diffOutPath);
    return { status: 'pixel-identical', diffPixels: 0, dimChanged: false };
  }

  return {
    status: 'diff',
    diffPixels,
    dimChanged,
    goldenDim: gDim,
    actualDim: aDim,
  };
}

async function waitForPageReady(cdp) {
  await cdp.send('Runtime.evaluate', {
    awaitPromise: true,
    returnByValue: true,
    expression: `(async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      const imgs = Array.from(document.images);
      for (const img of imgs) {
        if (img.loading === 'lazy') {
          img.decoding = 'sync';
          img.loading = 'eager';
        }
      }
      for (const img of imgs) {
        if (!img.complete || img.naturalWidth === 0) {
          await new Promise((resolve) => {
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
            // Guard against already-settled broken images.
            setTimeout(resolve, 3000);
          });
        }
        if (img.naturalWidth > 0 && typeof img.decode === 'function') {
          try { await img.decode(); } catch (_) {}
        }
      }
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    })()`,
  });
}

async function checkDomInvariants(cdp) {
  const res = await cdp.send('Runtime.evaluate', {
    returnByValue: true,
    expression: `(() => {
      const brokenImages = Array.from(document.images)
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.currentSrc || img.getAttribute('src') || '(no src)');
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        brokenImages,
      };
    })()`,
  });
  return res.result.value;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'cashpw-visual-'));
  const publicDir = path.join(tmpRoot, 'public');
  const chromeProfileDir = path.join(tmpRoot, 'chrome-profile');
  const actualDir = path.join(tmpRoot, 'actual');
  const padDir = path.join(tmpRoot, 'pad');
  fs.mkdirSync(publicDir, { recursive: true });
  fs.mkdirSync(chromeProfileDir, { recursive: true });
  fs.mkdirSync(actualDir, { recursive: true });
  fs.mkdirSync(padDir, { recursive: true });
  if (opts.saveDir) fs.mkdirSync(opts.saveDir, { recursive: true });
  if (opts.diffDir) fs.mkdirSync(opts.diffDir, { recursive: true });
  if (opts.update) fs.mkdirSync(GOLDENS_DIR, { recursive: true });

  let server = null;
  let chrome = null;
  let cdp = null;

  const cleanup = () => {
    try { cdp?.close(); } catch (_) {}
    try { chrome?.kill('SIGKILL'); } catch (_) {}
    try { server?.close(); } catch (_) {}
    try { fs.rmSync(tmpRoot, { recursive: true, force: true }); } catch (_) {}
  };

  process.on('SIGINT', () => { cleanup(); process.exit(130); });
  process.on('SIGTERM', () => { cleanup(); process.exit(143); });

  const t0 = Date.now();
  try {
    const started = await startStaticServer(publicDir);
    server = started.server;
    const baseOrigin = `http://127.0.0.1:${started.port}`;

    // Build site with local baseURL so every asset, font, and CSS URL resolves locally.
    const tBuild = Date.now();
    execFileSync('hugo', [
      '-s', REPO_ROOT,
      '--noBuildLock',
      '--gc',
      '--minify',
      '--panicOnWarning',
      '-b', `${baseOrigin}/`,
      '--destination', publicDir,
    ], { stdio: 'pipe' });
    const buildMs = Date.now() - tBuild;

    const allRoutes = discoverRoutes(publicDir);
    console.log(`Built ${allRoutes.length} routes in ${buildMs} ms (${baseOrigin})`);

    const launched = await launchChrome(chromeProfileDir);
    chrome = launched.chrome;

    // Locate the initial page target WebSocket URL.
    const portMatch = launched.browserWsUrl.match(/^ws:\/\/127\.0\.0\.1:(\d+)\//);
    const devToolsPort = portMatch[1];
    const targetsRes = await fetch(`http://127.0.0.1:${devToolsPort}/json/list`);
    const targets = await targetsRes.json();
    const pageTarget = targets.find((t) => t.type === 'page');
    if (!pageTarget) throw new Error('No page target found in headless Chrome');

    cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Log.enable');
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    await cdp.send('Fetch.enable', { patterns: [{ urlPattern: '*' }] });

    // Per-navigation collectors.
    let activeExternal = [];
    let activeFailedHttp = [];
    let activeConsoleErrors = [];
    const blockedRequestIds = new Set();

    cdp.on('Fetch.requestPaused', ({ requestId, request }) => {
      const url = request.url;
      const isAllowed =
        url.startsWith(`${baseOrigin}/`) ||
        url === 'about:blank' ||
        url.startsWith('data:');
      if (!isAllowed) {
        activeExternal.push(url);
        blockedRequestIds.add(requestId);
        cdp.send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' }).catch(() => {});
      } else {
        cdp.send('Fetch.continueRequest', { requestId }).catch(() => {});
      }
    });

    cdp.on('Network.responseReceived', ({ response }) => {
      if (response.status >= 400 && response.url.startsWith(`${baseOrigin}/`)) {
        activeFailedHttp.push(`${response.status} ${response.url}`);
      }
    });

    cdp.on('Network.loadingFailed', ({ requestId, errorText, canceled }) => {
      if (canceled || blockedRequestIds.has(requestId) || errorText === 'net::ERR_BLOCKED_BY_CLIENT') {
        return;
      }
      activeFailedHttp.push(`loadingFailed: ${errorText}`);
    });

    cdp.on('Runtime.consoleAPICalled', ({ type, args }) => {
      if (type === 'error') {
        const text = (args || []).map((a) => a.value ?? a.description ?? '').join(' ');
        activeConsoleErrors.push(`console.error: ${text}`);
      }
    });

    cdp.on('Runtime.exceptionThrown', ({ exceptionDetails }) => {
      const msg = exceptionDetails?.exception?.description || exceptionDetails?.text || 'uncaught exception';
      activeConsoleErrors.push(`pageerror: ${msg}`);
    });

    cdp.on('Log.entryAdded', ({ entry }) => {
      if (entry.level === 'error') {
        if (entry.text && entry.text.includes('ERR_BLOCKED_BY_CLIENT')) return;
        activeConsoleErrors.push(`log.error: ${entry.text} (${entry.url || ''})`);
      }
    });

    async function navigateAndCheck(route, vp) {
      activeExternal = [];
      activeFailedHttp = [];
      activeConsoleErrors = [];
      blockedRequestIds.clear();

      const loadPromise = cdp.waitFor('Page.loadEventFired');
      await cdp.send('Page.navigate', { url: `${baseOrigin}${route}` });
      await loadPromise;
      await waitForPageReady(cdp);

      const dom = await checkDomInvariants(cdp);
      return {
        external: [...activeExternal],
        failedHttp: [...activeFailedHttp],
        consoleErrors: [...activeConsoleErrors],
        brokenImages: dom.brokenImages,
        scrollWidth: dom.scrollWidth,
        innerWidth: dom.innerWidth,
        viewportWidth: vp.width,
        overflow: dom.scrollWidth > vp.width || dom.scrollWidth > dom.innerWidth,
      };
    }

    // 1. Capture and verify 12 golden screenshots (6 pages x 2 viewports).
    const visualResults = [];
    let visualFailures = 0;

    for (const vp of VIEWPORTS) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile,
      });

      for (const page of GOLDEN_PAGES) {
        const shotName = `${page.name}__${vp.name}.png`;
        const tShot = Date.now();
        await navigateAndCheck(page.route, vp);
        const { data } = await cdp.send('Page.captureScreenshot', {
          format: 'png',
          captureBeyondViewport: true,
        });
        const pngBuf = Buffer.from(data, 'base64');
        const actualPath = path.join(actualDir, shotName);
        fs.writeFileSync(actualPath, pngBuf);

        if (opts.saveDir) {
          fs.writeFileSync(path.join(opts.saveDir, shotName), pngBuf);
        }

        const goldenPath = path.join(GOLDENS_DIR, shotName);
        if (opts.update) {
          fs.writeFileSync(goldenPath, pngBuf);
          visualResults.push({ shotName, status: 'UPDATED', diffPixels: 0, ms: Date.now() - tShot });
        } else if (!fs.existsSync(goldenPath)) {
          visualFailures++;
          visualResults.push({ shotName, status: 'MISSING_GOLDEN', diffPixels: -1, ms: Date.now() - tShot });
        } else {
          const diffOutPath = opts.diffDir ? path.join(opts.diffDir, shotName) : null;
          const cmp = comparePngs(goldenPath, actualPath, diffOutPath, padDir);
          if (cmp.status === 'diff') {
            visualFailures++;
            const dimInfo = cmp.dimChanged
              ? ` (${cmp.goldenDim.w}x${cmp.goldenDim.h} -> ${cmp.actualDim.w}x${cmp.actualDim.h})`
              : '';
            visualResults.push({
              shotName,
              status: `DIFF ${cmp.diffPixels}px${dimInfo}`,
              diffPixels: cmp.diffPixels,
              ms: Date.now() - tShot,
            });
          } else {
            visualResults.push({
              shotName,
              status: cmp.status === 'identical' ? 'PASS (SHA identical, 0 px)' : 'PASS (0 px)',
              diffPixels: 0,
              ms: Date.now() - tShot,
            });
          }
        }
      }
    }

    console.log('\n=== Visual Goldens (12 shots) ===');
    for (const r of visualResults) {
      console.log(`  ${r.shotName.padEnd(44)} ${r.status} [${r.ms} ms]`);
    }

    // 2. Automated DOM invariant audit across ALL built site pages x 2 viewports.
    const tAudit = Date.now();
    const domViolations = [];
    for (const vp of VIEWPORTS) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile,
      });

      for (const route of allRoutes) {
        const check = await navigateAndCheck(route, vp);
        const issues = [];
        if (check.external.length) issues.push(`external requests: ${check.external.join(', ')}`);
        if (check.failedHttp.length) issues.push(`failed HTTP: ${check.failedHttp.join(', ')}`);
        if (check.consoleErrors.length) issues.push(`console/page errors: ${check.consoleErrors.join('; ')}`);
        if (check.brokenImages.length) issues.push(`broken imgs: ${check.brokenImages.join(', ')}`);
        if (check.overflow) issues.push(`horizontal overflow: scrollWidth=${check.scrollWidth} > viewport=${check.viewportWidth} (innerWidth=${check.innerWidth})`);
        if (issues.length) {
          domViolations.push({ route, viewport: vp.name, issues });
        }
      }
    }

    const auditMs = Date.now() - tAudit;
    const totalChecks = allRoutes.length * VIEWPORTS.length;
    const passedPages = allRoutes.length - new Set(domViolations.map((v) => v.route)).size;
    console.log(`\n=== DOM Invariant Audit (${allRoutes.length} pages x ${VIEWPORTS.length} viewports = ${totalChecks} checks in ${auditMs} ms) ===`);
    console.log(`  Pages passing all invariants: ${passedPages}/${allRoutes.length}`);
    for (const v of domViolations) {
      console.error(`  FAIL [${v.viewport}] ${v.route}: ${v.issues.join(' | ')}`);
    }

    console.log(`\nTotal elapsed: ${Date.now() - t0} ms`);

    if (visualFailures > 0 || domViolations.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    cleanup();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
