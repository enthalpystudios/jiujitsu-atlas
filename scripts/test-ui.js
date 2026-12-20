#!/usr/bin/env node
/* ==========================================================================
   test-ui.js — browser regression tests for the static app.

   Opens the real index.html in headless Chrome, at 320 px and 1440 px, and
   drives it the way a reader does: real mouse clicks, real Tab/Escape keys and
   real localStorage. It covers the things the audit fixed so they cannot
   silently regress:

     - boot: six tabs, 184 cards, no horizontal overflow
     - the belt picker: counts, choosing 5th kyu, "All belts"
     - search that ignores accents (jūji/juji, muneca/muñeca)
     - the card modal: open, Escape, Tab stays inside the dialog
     - the ES/EN switch
     - the reset path in Settings (confirm is answered in the test, not faked)
     - sampled /t/<slug>/ and /t/<slug>/en/ share pages return HTTP 200

   No dependencies. The only prerequisite is Google Chrome, the same browser
   scripts/build-share.js already uses.

   Run: node scripts/test-ui.js
        node scripts/test-ui.js --chrome="/path/to/Google Chrome"
        node scripts/test-ui.js --verbose
   ========================================================================== */

"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const http = require("http");
const net = require("net");
const crypto = require("crypto");
const { spawn } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const ARGS = parseArgs(process.argv.slice(2));
const VERBOSE = Boolean(ARGS.verbose);
const DEFAULT_CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const CHROME = ARGS.chrome || process.env.CHROME || DEFAULT_CHROME;

/* ---------------- tiny test harness ---------------- */

let passed = 0;
let failed = 0;
let skipped = 0;
const failures = [];

function ok(label, condition, detail) {
  if (condition) {
    passed += 1;
    console.log("PASS  " + label + (VERBOSE && detail ? "  (" + detail + ")" : ""));
    return true;
  }
  failed += 1;
  failures.push(label + (detail ? " — " + detail : ""));
  console.log("FAIL  " + label + (detail ? "  — " + detail : ""));
  return false;
}

function skip(label, why) {
  skipped += 1;
  console.log("SKIP  " + label + (why ? "  — " + why : ""));
}

function group(name) {
  console.log("\n" + name);
}

function parseArgs(argv) {
  const out = {};
  argv.forEach((arg) => {
    const m = /^--([^=]+)(?:=(.*))?$/.exec(arg);
    if (!m) return;
    out[m[1]] = m[2] == null ? true : m[2];
  });
  return out;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* Node 14.11 has no fs.rmSync (it arrived in 14.14). Prefer it when present,
   fall back to the recursive rmdir, and retry while Chrome releases the
   profile. */
async function removeDir(dir) {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    try {
      if (typeof fs.rmSync === "function") fs.rmSync(dir, { recursive: true, force: true });
      else fs.rmdirSync(dir, { recursive: true });
      return true;
    } catch (_) {
      if (attempt === 9) return false;
      await sleep(150);
    }
  }
  return false;
}

/* ---------------- static server ---------------- */

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".mp3": "audio/mpeg",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

function startServer() {
  /* In production the service worker serves the shell at the path routes
     (/learn, /teach). The test server mirrors that so a direct navigation to
     /teach exercises the same URL the app rewrites to. */
  const APP_ROUTES = new Set(["/today", "/learn", "/teach", "/glossary"]);
  const server = http.createServer((req, res) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    } catch (_) {
      res.writeHead(400).end("bad request");
      return;
    }
    if (pathname.endsWith("/")) pathname += "index.html";
    let file = path.resolve(ROOT, "." + pathname);
    if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
      res.writeHead(403).end("forbidden");
      return;
    }
    let stat = null;
    try {
      stat = fs.statSync(file);
    } catch (_) {
      stat = null;
    }
    if ((!stat || !stat.isFile()) && APP_ROUTES.has(pathname.replace(/\/$/, ""))) {
      file = path.join(ROOT, "index.html");
      try {
        stat = fs.statSync(file);
      } catch (_) {
        stat = null;
      }
    }
    if (!stat || !stat.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("not found");
      return;
    }
    res.writeHead(200, {
      "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store",
      "Content-Length": stat.size,
    });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve, reject) => {
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => resolve({ server, port: server.address().port }));
  });
}

function httpGet(port, requestPath) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      { host: "127.0.0.1", port, path: requestPath, method: "GET", timeout: 10000 },
      (res) => {
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => resolve({ status: res.statusCode, body, type: res.headers["content-type"] || "" }));
      }
    );
    req.on("timeout", () => req.destroy(new Error("timeout " + requestPath)));
    req.on("error", reject);
    req.end();
  });
}

/* ---------------- raw CDP client (WebSocket over net, no deps) ---------------- */

function httpJson(port, requestPath, method = "GET") {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: "127.0.0.1", port, path: requestPath, method }, (res) => {
      let body = "";
      res.on("data", (d) => (body += d));
      res.on("end", () => {
        try {
          resolve(JSON.parse(body));
        } catch (_) {
          resolve(body);
        }
      });
    });
    req.on("error", reject);
    req.end();
  });
}

class WS {
  constructor(host, port, requestPath) {
    this.host = host;
    this.port = port;
    this.path = requestPath;
    this.buf = Buffer.alloc(0);
    this.frag = [];
    this.id = 0;
    this.pending = new Map();
    this.handlers = [];
  }

  connect() {
    return new Promise((resolve, reject) => {
      const key = crypto.randomBytes(16).toString("base64");
      const sock = net.connect(this.port, this.host, () => {
        sock.write(
          `GET ${this.path} HTTP/1.1\r\nHost: ${this.host}:${this.port}\r\nUpgrade: websocket\r\n` +
            `Connection: Upgrade\r\nSec-WebSocket-Key: ${key}\r\nSec-WebSocket-Version: 13\r\n\r\n`
        );
      });
      this.sock = sock;
      let handshook = false;
      let raw = Buffer.alloc(0);
      sock.on("data", (chunk) => {
        if (!handshook) {
          raw = Buffer.concat([raw, chunk]);
          const idx = raw.indexOf("\r\n\r\n");
          if (idx < 0) return;
          const head = raw.slice(0, idx).toString();
          if (!/ 101 /.test(head.split("\r\n")[0])) {
            reject(new Error("WebSocket handshake: " + head.split("\r\n")[0]));
            return;
          }
          handshook = true;
          const rest = raw.slice(idx + 4);
          if (rest.length) this._data(rest);
          resolve(this);
          return;
        }
        this._data(chunk);
      });
      sock.on("error", reject);
    });
  }

  _data(chunk) {
    this.buf = Buffer.concat([this.buf, chunk]);
    for (;;) {
      if (this.buf.length < 2) return;
      const b0 = this.buf[0];
      const b1 = this.buf[1];
      const fin = b0 & 0x80;
      const op = b0 & 0x0f;
      const masked = b1 & 0x80;
      let len = b1 & 0x7f;
      let off = 2;
      if (len === 126) {
        if (this.buf.length < 4) return;
        len = this.buf.readUInt16BE(2);
        off = 4;
      } else if (len === 127) {
        if (this.buf.length < 10) return;
        len = Number(this.buf.readBigUInt64BE(2));
        off = 10;
      }
      let mask = null;
      if (masked) {
        if (this.buf.length < off + 4) return;
        mask = this.buf.slice(off, off + 4);
        off += 4;
      }
      if (this.buf.length < off + len) return;
      const payload = this.buf.slice(off, off + len);
      if (mask) for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3];
      this.buf = this.buf.slice(off + len);
      if (op === 0x8) {
        this.sock.end();
        return;
      }
      if (op === 0x9) {
        this._frame(0xa, payload);
        continue;
      }
      if (op === 0xa) continue;
      if (op === 0x0) {
        this.frag.push(payload);
        if (fin) {
          const full = Buffer.concat(this.frag);
          this.frag = [];
          this._msg(full);
        }
      } else if (!fin) {
        this.frag = [payload];
      } else {
        this._msg(payload);
      }
    }
  }

  _msg(buf) {
    let obj;
    try {
      obj = JSON.parse(buf.toString());
    } catch (_) {
      return;
    }
    if (obj.id != null && this.pending.has(obj.id)) {
      const pending = this.pending.get(obj.id);
      this.pending.delete(obj.id);
      if (obj.error) pending.reject(new Error(JSON.stringify(obj.error)));
      else pending.resolve(obj.result);
    } else {
      this.handlers.forEach((handler) => handler(obj));
    }
  }

  _frame(op, payload) {
    const mask = crypto.randomBytes(4);
    let header;
    const len = payload.length;
    if (len < 126) {
      header = Buffer.alloc(2);
      header[1] = 0x80 | len;
    } else if (len < 65536) {
      header = Buffer.alloc(4);
      header[1] = 0x80 | 126;
      header.writeUInt16BE(len, 2);
    } else {
      header = Buffer.alloc(10);
      header[1] = 0x80 | 127;
      header.writeBigUInt64BE(BigInt(len), 2);
    }
    header[0] = 0x80 | op;
    const masked = Buffer.alloc(len);
    for (let i = 0; i < len; i++) masked[i] = payload[i] ^ mask[i & 3];
    this.sock.write(Buffer.concat([header, mask, masked]));
  }

  send(obj) {
    this._frame(0x1, Buffer.from(JSON.stringify(obj)));
  }

  cmd(method, params = {}) {
    const id = ++this.id;
    const started = Date.now();
    this.send({ id, method, params });
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error("CDP timeout: " + method));
        }
      }, 20000);
    }).then((result) => {
      if (VERBOSE && Date.now() - started > 500) console.log("      slow CDP: " + method + " (" + (Date.now() - started) + " ms)");
      return result;
    });
  }

  on(handler) {
    this.handlers.push(handler);
  }

  close() {
    try {
      this.sock.end();
    } catch (_) {
      /* already closed */
    }
  }
}

/* ---------------- Chrome ---------------- */

async function waitForFile(file, timeoutMs) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      if (fs.existsSync(file)) {
        const text = fs.readFileSync(file, "utf8").trim();
        if (text) return text;
      }
    } catch (_) {
      /* still writing */
    }
    await sleep(50);
  }
  throw new Error("timed out waiting for " + file);
}

function launchChrome(url, userDataDir) {
  if (!fs.existsSync(CHROME)) {
    throw new Error("Chrome not found at " + CHROME + " (pass --chrome=/path/to/Google Chrome)");
  }
  const args = [
    "--headless=new",
    "--remote-debugging-port=0",
    "--user-data-dir=" + userDataDir,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-background-networking",
    "--disable-background-timer-throttling",
    "--disable-backgrounding-occluded-windows",
    "--disable-renderer-backgrounding",
    "--disable-component-update",
    "--disable-default-apps",
    "--disable-extensions",
    "--disable-sync",
    "--disable-translate",
    "--metrics-recording-only",
    "--mute-audio",
    "--window-size=1440,900",
    url,
  ];
  const child = spawn(CHROME, args, { stdio: "ignore", detached: true });
  child.unref();
  return child;
}

function stopChrome(child) {
  if (!child || !child.pid) return;
  /* detached:true makes the browser a group leader, so the negative pid
     reaches its helpers too. Kill the pid itself as a fallback. */
  try {
    process.kill(-child.pid, "SIGKILL");
  } catch (error) {
    if (VERBOSE) console.log("      chrome group kill: " + (error.code || error.message));
  }
  try {
    child.kill("SIGKILL");
  } catch (error) {
    if (VERBOSE) console.log("      chrome pid kill: " + (error.code || error.message));
  }
}

async function waitForGone(pid, timeoutMs) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      process.kill(pid, 0);
    } catch (_) {
      return true;
    }
    await sleep(100);
  }
  return false;
}

async function waitForPage(port, timeoutMs) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const list = await httpJson(port, "/json/list");
      const target = (Array.isArray(list) ? list : []).find((item) => item.type === "page");
      if (target && target.webSocketDebuggerUrl) return target;
    } catch (_) {
      /* debugger not up yet */
    }
    await sleep(100);
  }
  throw new Error("Chrome did not expose a page target");
}

/* ---------------- page helpers ---------------- */

function makePage(ws) {
  async function evalPage(expression) {
    const result = await ws.cmd("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
      userGesture: true,
    });
    if (result.exceptionDetails) {
      const description =
        (result.exceptionDetails.exception && result.exceptionDetails.exception.description) ||
        result.exceptionDetails.text ||
        "evaluation failed";
      throw new Error(description.split("\n")[0]);
    }
    return result.result ? result.result.value : undefined;
  }

  async function waitFor(expression, timeoutMs = 5000, label = expression) {
    const started = Date.now();
    let lastError = null;
    while (Date.now() - started < timeoutMs) {
      try {
        if (await evalPage(expression)) {
          if (VERBOSE && Date.now() - started > 500) {
            console.log("      slow wait: " + label + " (" + (Date.now() - started) + " ms)");
          }
          return true;
        }
      } catch (error) {
        lastError = error;
      }
      await sleep(50);
    }
    throw new Error("timed out waiting for " + label + (lastError ? " (" + lastError.message + ")" : ""));
  }

  async function setViewport(width, height) {
    await ws.cmd("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 600,
    });
    await sleep(120);
  }

  async function pointFor(selector) {
    return evalPage(`(() => {
      const el = document.querySelector(${JSON.stringify(selector)});
      if (!el) return { error: "not found" };
      el.scrollIntoView({ block: "center", inline: "center" });
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return { error: "zero size" };
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    })()`);
  }

  async function click(selector) {
    const started = Date.now();
    const point = await pointFor(selector);
    if (!point || point.error) throw new Error("cannot click " + selector + ": " + (point && point.error));
    const x = Math.round(point.x);
    const y = Math.round(point.y);
    await ws.cmd("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
    await ws.cmd("Input.dispatchMouseEvent", {
      type: "mousePressed",
      x,
      y,
      button: "left",
      buttons: 1,
      clickCount: 1,
    });
    await ws.cmd("Input.dispatchMouseEvent", {
      type: "mouseReleased",
      x,
      y,
      button: "left",
      buttons: 0,
      clickCount: 1,
    });
    if (VERBOSE && Date.now() - started > 500) console.log("      slow click: " + selector + " (" + (Date.now() - started) + " ms)");
    await sleep(40);
  }

  async function key(keyName, code, keyCode) {
    await ws.cmd("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: keyName,
      code,
      windowsVirtualKeyCode: keyCode,
      nativeVirtualKeyCode: keyCode,
    });
    await ws.cmd("Input.dispatchKeyEvent", {
      type: "keyUp",
      key: keyName,
      code,
      windowsVirtualKeyCode: keyCode,
      nativeVirtualKeyCode: keyCode,
    });
    await sleep(40);
  }

  async function setSearch(value) {
    await evalPage(`(() => {
      const input = document.querySelector("#search");
      input.value = ${JSON.stringify(value)};
      input.dispatchEvent(new Event("input", { bubbles: true }));
      return input.value;
    })()`);
    await sleep(250);
    if (VERBOSE) {
      const state = await evalPage(`(() => ({ value: document.querySelector("#search").value, cards: document.querySelectorAll("#browse-grid .tech-card").length }))()`);
      console.log("      search " + JSON.stringify(value) + " -> input " + JSON.stringify(state.value) + ", " + state.cards + " cards");
    }
  }

  return { evalPage, waitFor, setViewport, click, key, setSearch };
}

/* ---------------- data for share-page sampling ---------------- */

function loadTechniques() {
  global.window = global;
  require(path.join(ROOT, "data.js"));
  const data = global.ATLAS_DATA;
  if (!data || !Array.isArray(data.techniques)) throw new Error("data.js did not expose ATLAS_DATA.techniques");
  return data.techniques;
}

function shareSlug(tech) {
  const id = String((tech && tech.id) || "");
  return id.indexOf(".") >= 0 ? id.slice(id.indexOf(".") + 1) : id;
}

function sample(list, count) {
  if (list.length <= count) return list.slice();
  const picked = [];
  const step = (list.length - 1) / (count - 1);
  for (let i = 0; i < count; i += 1) picked.push(list[Math.round(i * step)]);
  return picked.filter((item, index, all) => all.indexOf(item) === index);
}

/* ---------------- the test run ---------------- */

async function run() {
  if (!fs.existsSync(CHROME)) {
    throw new Error("Chrome not found at " + CHROME + " (pass --chrome=/path/to/Google Chrome)");
  }

  const techniques = loadTechniques();
  const { server, port } = await startServer();
  const base = "http://127.0.0.1:" + port;
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "jj-atlas-ui-"));
  let chrome = null;
  let ws = null;

  try {
    chrome = launchChrome(base + "/", userDataDir);
    const devtoolsPort = Number(await waitForFile(path.join(userDataDir, "DevToolsActivePort"), 15000).then((text) => text.split("\n")[0]));
    const target = await waitForPage(devtoolsPort, 15000);
    const socketUrl = new URL(target.webSocketDebuggerUrl);
    ws = new WS(socketUrl.hostname, Number(socketUrl.port), socketUrl.pathname + socketUrl.search);
    await ws.connect();
    await ws.cmd("Page.enable");
    await ws.cmd("Runtime.enable");
    const pageErrors = [];
    ws.on((event) => {
      if (event.method === "Runtime.exceptionThrown") {
        const details = event.params.exceptionDetails || {};
        pageErrors.push((details.exception && details.exception.description) || details.text || "exception");
      }
      if (event.method === "Runtime.consoleAPICalled" && event.params.type === "error") {
        pageErrors.push(event.params.args.map((arg) => arg.value || arg.description || "").join(" "));
      }
    });
    const page = makePage(ws);

    /* 1. Boot */
    group("Boot");
    let booted = true;
    try {
      await page.waitFor("!!window.ATLAS_APP && document.querySelectorAll('.tab').length === 6", 15000, "app boot");
    } catch (error) {
      booted = false;
      let state = "";
      try {
        state = await page.evalPage(`location.href + " | " + document.readyState + " | tabs " + document.querySelectorAll(".tab").length + " | cards " + document.querySelectorAll("#browse-grid .tech-card").length`);
      } catch (_) {
        /* page is gone */
      }
      ok("app boots", false, error.message + (state ? " | " + state : "") + (pageErrors.length ? " | js: " + pageErrors.slice(0, 3).join(" / ") : ""));
    }
    if (booted) {
      const boot = await page.evalPage(`(() => ({
        tabs: document.querySelectorAll(".tab").length,
        lang: document.documentElement.lang
      }))()`);
      ok("six tabs are present", boot.tabs === 6, String(boot.tabs));

      async function overflow(width) {
        await page.setViewport(width, 900);
        return page.evalPage(`(() => {
          const doc = document.documentElement;
          const body = document.body;
          const scrollWidth = Math.max(doc.scrollWidth, body.scrollWidth);
          const inner = window.innerWidth;
          if (scrollWidth <= inner + 1) return { ok: true, scrollWidth, inner };
          const offenders = Array.from(document.querySelectorAll("body *"))
            .filter((el) => {
              const style = getComputedStyle(el);
              if (style.display === "none" || style.visibility === "hidden") return false;
              const rect = el.getBoundingClientRect();
              return rect.width > 0 && (rect.right > inner + 1 || rect.left < -1);
            })
            .slice(0, 5)
            .map((el) => el.tagName.toLowerCase() + (el.id ? "#" + el.id : ""));
          return { ok: false, scrollWidth, inner, offenders };
        })()`);
      }

      let at320 = await overflow(320);
      ok("no horizontal overflow at 320 px (boot view)", at320.ok, at320.ok ? "" : "scrollWidth " + at320.scrollWidth + " > " + at320.inner + (at320.offenders && at320.offenders.length ? " · " + at320.offenders.join(", ") : ""));
      let at1440 = await overflow(1440);
      ok("no horizontal overflow at 1440 px (boot view)", at1440.ok, at1440.ok ? "" : "scrollWidth " + at1440.scrollWidth + " > " + at1440.inner + (at1440.offenders && at1440.offenders.length ? " · " + at1440.offenders.join(", ") : ""));

      /* 2. Belt picker */
      group("Belt picker");
      await page.click(".tab[data-view='browse']");
      await page.waitFor("document.querySelector('#view-browse') && !document.querySelector('#view-browse').hidden", 3000, "browse view");
      await page.waitFor("document.querySelectorAll('#browse-grid .tech-card').length === 184", 3000, "184 browse cards");
      const browseCards = await page.evalPage("document.querySelectorAll('#browse-grid .tech-card').length");
      ok("#browse-grid renders 184 cards", browseCards === 184, String(browseCards));
      const shareButtons = await page.evalPage(`(() => {
        const cards = Array.from(document.querySelectorAll("#browse-grid .tech-card"));
        return {
          cards: cards.length,
          buttons: document.querySelectorAll("#browse-grid .tech-card .card-share[data-share-tech]").length,
          cardsWithout: cards.filter((card) => !card.querySelector(".card-share[data-share-tech]")).length
        };
      })()`);
      ok("every browse card carries a share button", shareButtons.buttons === 184 && shareButtons.cardsWithout === 0, shareButtons.buttons + " buttons, " + shareButtons.cardsWithout + " cards without");
      const blurLayers = await page.evalPage(`(() => Array.from(document.querySelectorAll("#browse-grid *")).filter((el) => {
        const style = getComputedStyle(el);
        return style.backdropFilter && style.backdropFilter !== "none";
      }).length)()`);
      ok("browse grid paints no backdrop-filter layers", blurLayers === 0, blurLayers + " blurred elements");

      at320 = await overflow(320);
      ok("no horizontal overflow at 320 px (browse)", at320.ok, at320.ok ? "" : "scrollWidth " + at320.scrollWidth + " > " + at320.inner + (at320.offenders && at320.offenders.length ? " · " + at320.offenders.join(", ") : ""));
      await page.setViewport(1440, 900);

      await page.click("#belt-trigger");
      await page.waitFor("!document.querySelector('#sheet-belt').hidden", 3000, "belt sheet opens");

      const options = await page.evalPage(`(() => {
        const rows = {};
        document.querySelectorAll("#belt-list .belt-option").forEach((row) => {
          rows[row.getAttribute("data-grade")] = row.querySelector(".belt-option-meta").textContent.trim();
        });
        return { count: document.querySelectorAll("#belt-list .belt-option").length, rows };
      })()`);
      ok("belt picker lists the full ladder", options.count === 12, options.count + " options");

      const expected = { "5th": 31, "4th": 28, "3rd": 21, "2nd": 18, "1st": 14, dan1: 21 };
      Object.keys(expected).forEach((grade) => {
        const text = options.rows[grade] || "";
        const number = Number((/(\d+)/.exec(text) || [])[1]);
        ok("belt picker shows " + grade + " = " + expected[grade], number === expected[grade], text || "missing");
      });

      await page.click("#belt-list .belt-option[data-grade='5th']");
      await page.waitFor("document.querySelectorAll('#browse-grid .tech-card').length === 31", 3000, "5th kyu cards");
      const fifth = await page.evalPage(`(() => ({
        cards: document.querySelectorAll("#browse-grid .tech-card").length,
        trigger: document.querySelector("#belt-trigger .belt-trigger-label").textContent.trim(),
        count: document.querySelector("#belt-trigger .belt-trigger-count").textContent.trim()
      }))()`);
      ok("choosing 5th kyu scopes Browse to 31 cards", fifth.cards === 31, String(fifth.cards));
      ok("choosing 5th kyu updates the trigger label", /5[º°o]?\s*kyu/i.test(fifth.trigger) && /Amarillo/i.test(fifth.trigger), fifth.trigger);
      ok("choosing 5th kyu updates the trigger count", /^31\b/.test(fifth.count), fifth.count);

      await page.click("#belt-trigger");
      await page.waitFor("!document.querySelector('#sheet-belt').hidden", 3000, "belt sheet reopens");
      await page.click("#belt-list .belt-option[data-grade='all']");
      await page.waitFor("document.querySelectorAll('#browse-grid .tech-card').length === 184", 3000, "all cards restored");
      const all = await page.evalPage(`(() => ({
        cards: document.querySelectorAll("#browse-grid .tech-card").length,
        count: document.querySelector("#belt-trigger .belt-trigger-count").textContent.trim()
      }))()`);
      ok("\"Todos\" restores all 184 cards", all.cards === 184, String(all.cards));
      ok("\"Todos\" restores the trigger count", /^184\b/.test(all.count), all.count);

      /* 3. Search accents */
      group("Search");
      const countCards = "document.querySelectorAll('#browse-grid .tech-card').length";
      await page.setSearch("jūji");
      const jujiAccent = await page.evalPage(countCards);
      await page.setSearch("juji");
      const jujiPlain = await page.evalPage(countCards);
      ok("jūji and juji return the same non-zero count", jujiAccent === jujiPlain && jujiAccent > 0, jujiAccent + " vs " + jujiPlain);

      await page.setSearch("muneca");
      const munecaPlain = await page.evalPage(countCards);
      await page.setSearch("muñeca");
      const munecaAccent = await page.evalPage(countCards);
      ok("muneca and muñeca return the same non-zero count", munecaPlain === munecaAccent && munecaPlain > 0, munecaPlain + " vs " + munecaAccent);

      await page.setSearch("");
      await page.waitFor(countCards + " === 184", 3000, "search cleared");

      /* 4. Modal and focus trap */
      group("Modal");
      await page.click("#browse-grid .tech-card");
      await page.waitFor("!document.querySelector('#modal').hidden", 3000, "modal opens");
      const modalOpen = await page.evalPage(`(() => ({
        title: (document.querySelector("#modal-title") || {}).textContent || "",
        closeFocus: document.activeElement === document.querySelector("#modal .modal-close"),
        panel: Boolean(document.querySelector("#modal .modal-panel"))
      }))()`);
      ok("clicking a card opens the modal", Boolean(modalOpen.panel && modalOpen.title.trim()), modalOpen.title.trim().slice(0, 40));
      ok("the close button takes focus", modalOpen.closeFocus);

      await page.key("Escape", "Escape", 27);
      await page.waitFor("document.querySelector('#modal').hidden", 3000, "Escape closes the modal");
      ok("Escape closes the modal", await page.evalPage("document.querySelector('#modal').hidden"));

      await page.click("#browse-grid .tech-card");
      await page.waitFor("!document.querySelector('#modal').hidden", 3000, "modal reopens");
      let escaped = false;
      let presses = 0;
      for (let i = 0; i < 10; i += 1) {
        await page.key("Tab", "Tab", 9);
        presses += 1;
        const inside = await page.evalPage("Boolean(document.activeElement && document.activeElement.closest('.modal-panel'))");
        if (!inside) {
          escaped = true;
          break;
        }
      }
      ok("Tab stays inside the modal for 10 presses", !escaped, escaped ? "focus left after " + presses + " press(es)" : "10/10");
      await page.key("Escape", "Escape", 27);
      await page.waitFor("document.querySelector('#modal').hidden", 3000, "Escape closes the modal again");

      /* 5. Language */
      group("Language");
      await page.click("#lang-toggle [data-lang='en']");
      await page.waitFor("document.documentElement.lang === 'en'", 3000, "English");
      const english = await page.evalPage(`(() => ({ lang: document.documentElement.lang, tagline: document.querySelector("#tagline").textContent }))()`);
      ok("the EN switch changes the document language", english.lang === "en", english.lang);
      ok("the EN switch changes a known string", /techniques/.test(english.tagline) && !/técnicas/.test(english.tagline), english.tagline);

      await page.click("#lang-toggle [data-lang='es']");
      await page.waitFor("document.documentElement.lang === 'es'", 3000, "Spanish");
      const spanish = await page.evalPage(`(() => ({ lang: document.documentElement.lang, tagline: document.querySelector("#tagline").textContent }))()`);
      ok("switching back restores Spanish", spanish.lang === "es" && /técnicas/.test(spanish.tagline), spanish.tagline);

      /* 6. Reset path. Clicking the real Settings button and the real reset
         button, with confirm answered true by the test (headless has no
         native dialog). This is the production path, not a stub. */
      group("Reset");
      await page.click("#browse-grid .tech-card");
      await page.waitFor("!document.querySelector('#modal').hidden", 3000, "modal opens for mark");
      const knownId = await page.evalPage("document.querySelector('#browse-grid .tech-card').getAttribute('data-id')");
      await page.click("#modal [data-known-toggle]");
      await page.waitFor("Boolean(JSON.parse(localStorage.getItem('jj_atlas_known') || '{}')[" + JSON.stringify(knownId) + "])", 3000, "known mark saved");
      const marked = await page.evalPage(`(() => ({
        stored: Boolean(JSON.parse(localStorage.getItem("jj_atlas_known") || "{}")[${JSON.stringify(knownId)}]),
        pressed: document.querySelector("#modal [data-known-toggle]").classList.contains("is-known")
      }))()`);
      ok("marking a card writes the known store", marked.stored && marked.pressed, knownId);
      await page.key("Escape", "Escape", 27);
      await page.waitFor("document.querySelector('#modal').hidden", 3000, "modal closes after mark");

      await page.click("#settings-btn");
      await page.waitFor("!document.querySelector('#sheet-settings').hidden", 3000, "settings sheet opens");
      await page.evalPage("window.confirm = function () { return true; }; true");
      await page.click("#learn-reset");
      await page.waitFor("localStorage.getItem('jj_atlas_known') === null", 3000, "known store cleared");
      const reset = await page.evalPage(`(() => ({
        stored: localStorage.getItem("jj_atlas_known"),
        known: window.ATLAS_APP.isKnown(${JSON.stringify(knownId)}),
        markHidden: document.querySelector('.tech-card[data-id="${knownId}"] .known-mark').hidden
      }))()`);
      ok("Settings → reset clears the known store", reset.stored === null, String(reset.stored));
      ok("Settings → reset clears the in-memory known mark", reset.known === false && reset.markHidden === true);
      await page.key("Escape", "Escape", 27);

      /* 6b. Today: the landing view, saving a class, and its recap link. */
      group("Today");
      const todayLearnKey = "jj_atlas_learn_v1";
      const todayOriginal = await page.evalPage(`localStorage.getItem(${JSON.stringify(todayLearnKey)})`);
      await page.setViewport(320, 844);
      await ws.cmd("Page.navigate", { url: base + "/" });
      await page.waitFor("!!window.ATLAS_APP && !!window.ATLAS_LEARN && !!document.querySelector('#today-dash .today-pane')", 10000, "Today view renders");
      const todayBoot = await page.evalPage(`(() => ({
        path: location.pathname,
        views: Array.from(document.querySelectorAll(".tab")).map((tab) => tab.getAttribute("data-view")),
        active: document.querySelector(".tab.active")?.getAttribute("data-view") || "",
        visible: !document.querySelector("#view-today").hidden && document.querySelector("#view-learn").hidden,
        title: document.querySelector("#today-dash h2")?.innerText || "",
        rows: document.querySelectorAll(".today-row").length,
        saveDisabled: document.querySelector("[data-today-save]")?.disabled === true
      }))()`);
      ok("the landing view is Today", /\/today$/.test(todayBoot.path) && todayBoot.active === "today" && todayBoot.visible, JSON.stringify(todayBoot));
      ok("the six tabs lead with Today and Learn second", todayBoot.views.join(",") === "today,learn,browse,flashcards,speed,glossary", todayBoot.views.join(","));
      ok("Today shows the picker and a disabled save", /Hoy/.test(todayBoot.title) && todayBoot.rows > 0 && todayBoot.saveDisabled, JSON.stringify(todayBoot));

      async function measureToday(width) {
        await page.setViewport(width, 900);
        return page.evalPage(`(() => {
          const doc = document.documentElement;
          return { scrollWidth: doc.scrollWidth, clientWidth: doc.clientWidth, inner: window.innerWidth };
        })()`);
      }
      const today320 = await measureToday(320);
      ok("Today has no horizontal overflow at 320 px", today320.scrollWidth === today320.clientWidth, today320.scrollWidth + " vs " + today320.clientWidth);
      const today1440 = await measureToday(1440);
      ok("Today has no horizontal overflow at 1440 px", today1440.scrollWidth === today1440.clientWidth, today1440.scrollWidth + " vs " + today1440.clientWidth);
      await page.click("#lang-toggle [data-lang='en']");
      await page.waitFor("document.documentElement.lang === 'en' && /Today/.test(document.querySelector('#today-dash h2').innerText)", 3000, "Today speaks English");
      const todayEn = await page.evalPage(`(() => ({
        title: document.querySelector('#today-dash h2')?.innerText || "",
        pick: document.querySelector('#today-pick-title')?.innerText || "",
        placeholder: document.querySelector('#today-search')?.getAttribute('placeholder') || ''
      }))()`);
      ok("Today follows the language switch", /Today/.test(todayEn.title) && /drill today/i.test(todayEn.pick) && /technique/i.test(todayEn.placeholder), JSON.stringify(todayEn));
      await page.click("#lang-toggle [data-lang='es']");
      await page.waitFor("document.documentElement.lang === 'es' && /Hoy/.test(document.querySelector('#today-dash h2').innerText)", 3000, "Today back in Spanish");
      await page.setViewport(320, 844);

      const todayShareStub = await page.evalPage(`(() => {
        window.__todayShared = null;
        try {
          Object.defineProperty(navigator, "share", {
            configurable: true,
            value: (data) => {
              window.__todayShared = data;
              return Promise.resolve();
            }
          });
          return typeof navigator.share === "function";
        } catch (_) {
          return false;
        }
      })()`);
      async function todaySearch(value) {
        await page.evalPage(`(() => {
          const input = document.querySelector("#today-search");
          input.value = ${JSON.stringify(value)};
          input.dispatchEvent(new Event("input", { bubbles: true }));
          return true;
        })()`);
        await sleep(150);
      }
      await todaySearch("o-soto-gari");
      await page.waitFor("!!document.querySelector('[data-today-pick=\"nage.o-soto-gari\"]')", 3000, "search finds O Soto Gari");
      const todaySearchState = await page.evalPage(`(() => ({
        label: document.querySelector("#today-list-label")?.innerText || "",
        rows: document.querySelectorAll(".today-row").length,
        first: document.querySelector(".today-row-text b")?.innerText || ""
      }))()`);
      ok("Today search finds a technique across the atlas", todaySearchState.rows >= 1 && /O Soto Gari/.test(todaySearchState.first), JSON.stringify(todaySearchState));
      await page.click("[data-today-pick='nage.o-soto-gari']");
      await todaySearch("kesa");
      await page.waitFor("!!document.querySelector('[data-today-pick=\"osae.kesa-gatame\"]')", 3000, "search finds Kesa Gatame");
      await page.click("[data-today-pick='osae.kesa-gatame']");
      const todayPicked = await page.evalPage(`(() => ({
        chips: Array.from(document.querySelectorAll(".today-chip")).map((chip) => chip.innerText.replace("×", "").trim()),
        count: document.querySelector("#today-count")?.innerText || "",
        disabled: document.querySelector("[data-today-save]")?.disabled === true,
        buttons: Array.from(document.querySelectorAll("[data-today-save]")).map((button) => ({
          action: button.getAttribute("data-today-save"),
          label: button.innerText
        }))
      }))()`);
      ok("picking techniques fills the chips and enables save", todayPicked.chips.length === 2 && !todayPicked.disabled && /2 seleccionadas/.test(todayPicked.count), JSON.stringify(todayPicked));
      ok(
        "the picker offers Save and share and Save only",
        todayPicked.buttons.length === 2 && todayPicked.buttons[0].action === "share" && /Guardar y compartir/.test(todayPicked.buttons[0].label) && todayPicked.buttons[1].action === "save" && /Solo guardar/.test(todayPicked.buttons[1].label),
        JSON.stringify(todayPicked.buttons)
      );

      await page.click("[data-today-save='share']");
      await page.waitFor("!!document.querySelector('.today-pane-saved')", 3000, "saved receipt renders");
      await page.click(".today-pane-saved [data-today-share]");
      await page.waitFor("Boolean(window.__todayShared && window.__todayShared.url)", 3000, "saved receipt shares the recap");
      const todaySaved = await page.evalPage(`(() => {
        const store = window.ATLAS_LEARN.getStore();
        const lessons = Object.keys(store.lessons || {}).map((id) => store.lessons[id]);
        const lesson = lessons.find((item) => item.origin === "self") || null;
        return {
          lesson: lesson ? { title: lesson.title, date: lesson.date, origin: lesson.origin, techIds: lesson.techIds, teacher: lesson.teacher, id: lesson.id } : null,
          selected: Boolean(lesson && store.settings.lessonSource === "shared" && (store.settings.lessonIds || []).indexOf(lesson.id) >= 0),
          shared: window.__todayShared ? { title: window.__todayShared.title, text: window.__todayShared.text, url: window.__todayShared.url } : null,
          receipt: document.querySelector(".today-pane-saved .today-saved-title")?.innerText || "",
          history: document.querySelectorAll(".today-history .today-lesson").length,
          savedButton: document.querySelector(".today-pane-saved [data-today-share]")?.innerText || "",
          studyButton: document.querySelector(".today-pane-saved [data-today-study]")?.innerText || ""
        };
      })()`);
      const todayISO = new Date();
      const todayDate = todayISO.getFullYear() + "-" + String(todayISO.getMonth() + 1).padStart(2, "0") + "-" + String(todayISO.getDate()).padStart(2, "0");
      ok(
        "saving a class stores it on this device with today's date",
        Boolean(todaySaved.lesson && todaySaved.lesson.origin === "self" && todaySaved.lesson.date === todayDate && todaySaved.lesson.techIds.join(",") === "nage.o-soto-gari,osae.kesa-gatame"),
        JSON.stringify(todaySaved.lesson)
      );
      ok("saving selects the class for Learn", todaySaved.selected, JSON.stringify(todaySaved.selected));
      ok("the saved receipt offers Share recap and Review", /Compartir resumen/.test(todaySaved.savedButton) && /Repasar/.test(todaySaved.studyButton), JSON.stringify({ share: todaySaved.savedButton, study: todaySaved.studyButton }));
      ok("the saved class joins the Recent classes list", todaySaved.history >= 1 && Boolean(todaySaved.receipt), JSON.stringify({ history: todaySaved.history, receipt: todaySaved.receipt }));
      ok(
        "the recap link points at the first technique's static page",
        Boolean(todaySaved.shared && /\/t\/o-soto-gari\/\?r=u[A-Za-z0-9_-]+$/.test(todaySaved.shared.url)),
        todaySaved.shared && todaySaved.shared.url
      );
      ok(
        "the recap link stays short enough for chat apps",
        Boolean(todaySaved.shared && todaySaved.shared.url.length < 400),
        todaySaved.shared ? String(todaySaved.shared.url.length) : "missing"
      );
      ok(
        "the recap message carries the class and its technique names",
        Boolean(todaySaved.shared && /2 técnicas/.test(todaySaved.shared.text) && /O Soto Gari/.test(todaySaved.shared.text) && /Kesa Gatame/.test(todaySaved.shared.text)),
        todaySaved.shared && todaySaved.shared.text
      );
      const todaySavedFit = await page.evalPage(`(() => {
        const doc = document.documentElement;
        const inner = window.innerWidth;
        const pane = document.querySelector('.today-pane-saved')?.getBoundingClientRect();
        const rows = Array.from(document.querySelectorAll('.today-history .today-lesson')).map((row) => {
          const rect = row.getBoundingClientRect();
          return { left: rect.left, right: rect.right, width: rect.width };
        });
        return {
          scrollWidth: doc.scrollWidth,
          clientWidth: doc.clientWidth,
          inner,
          pane: pane ? { left: pane.left, right: pane.right, width: pane.width } : null,
          rows
        };
      })()`);
      ok(
        "Today saved state and class history fit at 320 px",
        todaySavedFit.scrollWidth === todaySavedFit.clientWidth && todaySavedFit.pane && todaySavedFit.pane.left >= -1 && todaySavedFit.pane.right <= todaySavedFit.inner + 1 && todaySavedFit.rows.length >= 1 && todaySavedFit.rows.every((row) => row.width > 0 && row.left >= -1 && row.right <= todaySavedFit.inner + 1),
        JSON.stringify(todaySavedFit)
      );

      await page.click(".today-pane-saved [data-today-study]");
      await page.waitFor("!document.querySelector('#sheet-class-study').hidden", 3000, "study sheet opens from Today");
      const todayStudy = await page.evalPage(`(() => ({
        rows: document.querySelectorAll("#class-study-body .class-study-row").length,
        progress: document.querySelector("#class-study-body .learn-class-study-progress")?.innerText || ""
      }))()`);
      ok("Review from Today opens its class study list", todayStudy.rows === 2 && /de 2/.test(todayStudy.progress), JSON.stringify(todayStudy));
      await page.evalPage("document.querySelector('#sheet-class-study [data-sheet-close]').click(); true");
      await page.waitFor("document.querySelector('#sheet-class-study').hidden", 3000, "study sheet closes");
      await page.click(".today-pane-saved [data-today-more]");
      await page.waitFor("!!document.querySelector('.today-pane:not(.today-pane-saved)') && document.querySelectorAll('.today-chip').length === 2", 3000, "Add techniques returns to the picker with picks");
      ok("Add techniques returns to the picker with the class selected", true, "");

      await page.evalPage(`(() => {
        const original = ${JSON.stringify(todayOriginal)};
        if (original === null) localStorage.removeItem(${JSON.stringify(todayLearnKey)});
        else localStorage.setItem(${JSON.stringify(todayLearnKey)}, original);
        return true;
      })()`);

      /* A class with more than four techniques keeps the receipt compact. */
      await ws.cmd("Page.navigate", { url: base + "/today?big=1" });
      await page.waitFor("!!window.ATLAS_LEARN && !!document.querySelector('#today-dash .today-pane')", 10000, "Today reloads for a large class");
      await page.evalPage(`(() => {
        try {
          Object.defineProperty(navigator, "share", { configurable: true, value: () => Promise.resolve() });
        } catch (_) {}
        return true;
      })()`);
      await page.evalPage("Array.from(document.querySelectorAll('.today-row')).slice(0, 5).forEach((row) => row.click()); true");
      await page.waitFor("document.querySelectorAll('.today-chip').length === 5", 3000, "five techniques selected");
      await page.click("[data-today-save='save']");
      await page.waitFor("!!document.querySelector('.today-pane-saved')", 3000, "large-class receipt renders");
      const bigReceipt = await page.evalPage(`(() => {
        const pane = document.querySelector('.today-pane-saved');
        const details = pane.querySelector('details.today-saved-details');
        const actions = pane.querySelector('.today-saved-actions');
        const meta = pane.querySelector('.today-saved-meta');
        const detailsRect = details ? details.getBoundingClientRect() : null;
        const actionsRect = actions ? actions.getBoundingClientRect() : null;
        return {
          count: pane.querySelectorAll('.today-saved-list li').length,
          hasDetails: Boolean(details),
          open: details ? details.open : null,
          summary: details ? details.querySelector('summary')?.textContent || '' : '',
          actionsBeforeDetails: Boolean(details && actions && (actions.compareDocumentPosition(details) & Node.DOCUMENT_POSITION_FOLLOWING)),
          actionsTop: actionsRect ? actionsRect.top : 0,
          viewport: window.innerHeight,
          detailsHeight: detailsRect ? detailsRect.height : 0,
          meta: meta?.textContent || ''
        };
      })()`);
      ok(
        "a large class receipt keeps actions first and folds the technique list",
        bigReceipt.count === 5 && bigReceipt.hasDetails && bigReceipt.open === false && /Ver las 5 técnicas/.test(bigReceipt.summary) && bigReceipt.actionsBeforeDetails && bigReceipt.actionsTop < bigReceipt.viewport,
        JSON.stringify(bigReceipt)
      );
      const bigOpened = await page.evalPage(`(() => {
        const details = document.querySelector('.today-saved-details');
        details.open = true;
        return details.querySelectorAll('.today-saved-list li').length;
      })()`);
      ok("the folded receipt list opens on demand", bigOpened === 5, String(bigOpened));
      await page.evalPage(`(() => {
        const original = ${JSON.stringify(todayOriginal)};
        if (original === null) localStorage.removeItem(${JSON.stringify(todayLearnKey)});
        else localStorage.setItem(${JSON.stringify(todayLearnKey)}, original);
        return true;
      })()`);

      /* Learn: resume an unfinished session, category focus and belt filters. */
      group("Learn resume and categories");
      const sessionKey = "jj_atlas_learn_session_v1";
      await ws.cmd("Page.navigate", { url: base + "/learn" });
      await page.waitFor("!!window.ATLAS_APP && !!window.ATLAS_LEARN && !!document.querySelector('#learn-dash .learn-hero')", 10000, "Learn view reloads");
      await page.evalPage(`localStorage.removeItem(${JSON.stringify(sessionKey)}); true`);
      await page.evalPage(`(() => {
        document.querySelector("[data-learn-open-lessons]").click();
        return true;
      })()`);
      await page.waitFor("!document.querySelector('#sheet-lesson').hidden", 3000, "lesson source sheet opens");
      await page.evalPage("document.querySelector('[data-learn-category=\"kihon\"]').click(); true");
      await page.waitFor("!!document.querySelector('#learn-dash .learn-source-btn b')", 3000, "category source updates the dashboard");
      const categoryState = await page.evalPage(`(() => {
        const store = window.ATLAS_LEARN.getStore();
        return {
          source: store.settings.lessonSource,
          category: store.settings.lessonCategory,
          label: document.querySelector('#learn-dash .learn-source-btn b')?.innerText || "",
          found: document.querySelectorAll("[data-learn-category]").length
        };
      })()`);
      ok(
        "a category can be chosen as the lesson source",
        categoryState.source === "category" && categoryState.category === "kihon" && /Kihon/i.test(categoryState.label) && categoryState.found === 8,
        JSON.stringify(categoryState)
      );
      await page.evalPage("document.querySelector('[data-learn-source-done]').click(); true");
      await page.waitFor("document.querySelector('#sheet-lesson').hidden", 3000, "source sheet closes");
      await page.evalPage("document.querySelector('[data-learn-start]').click(); true");
      await page.waitFor("!document.querySelector('#learn-session').hidden", 3000, "category lesson starts");
      const firstStep = await page.evalPage(`(() => {
        const next = document.querySelector('#learn-session [data-learn-next]');
        const choice = document.querySelector('#learn-session [data-learn-choice]');
        return { next: Boolean(next), choice: Boolean(choice) };
      })()`);
      if (firstStep.next) {
        await page.evalPage("document.querySelector('#learn-session [data-learn-next]').click(); true");
      } else if (firstStep.choice) {
        await page.evalPage("document.querySelector('#learn-session [data-learn-choice]').click(); true");
      }
      await sleep(80);
      const midSession = await page.evalPage(`(() => {
        const raw = localStorage.getItem(${JSON.stringify(sessionKey)});
        const snap = raw ? JSON.parse(raw) : null;
        return { saved: Boolean(snap), index: snap ? snap.index : -1, total: snap ? snap.queue.length : 0 };
      })()`);
      ok("an unfinished lesson is saved after a step", midSession.saved && midSession.index > 0, JSON.stringify(midSession));
      await page.evalPage("document.querySelector('#learn-exit').click(); true");
      await page.waitFor("document.querySelector('#learn-session').hidden", 3000, "lesson closes");
      const resumeCard = await page.evalPage(`(() => ({
        card: Boolean(document.querySelector('#learn-dash .learn-resume')),
        title: document.querySelector('#learn-dash .learn-resume-title')?.innerText || "",
        progress: document.querySelector('#learn-dash .learn-resume-meta')?.innerText || "",
        button: document.querySelector('#learn-dash [data-learn-resume]')?.innerText || ""
      }))()`);
      ok(
        "closing a lesson offers to resume it",
        resumeCard.card && /Kihon/i.test(resumeCard.title) && resumeCard.progress.indexOf("/") >= 0 && /Reanudar/i.test(resumeCard.button),
        JSON.stringify(resumeCard)
      );
      await ws.cmd("Page.reload");
      await page.waitFor("!!window.ATLAS_LEARN && !!document.querySelector('#learn-dash .learn-resume')", 10000, "resume card survives a reload");
      await page.evalPage("document.querySelector('#learn-dash [data-learn-resume]').click(); true");
      await page.waitFor("!document.querySelector('#learn-session').hidden", 3000, "resume opens the session");
      const resumed = await page.evalPage(`(() => ({
        count: Number(document.querySelector('#learn-count')?.textContent || 0),
        overlay: !document.querySelector('#learn-session').hidden
      }))()`);
      ok(
        "resuming continues at the saved position",
        resumed.overlay && resumed.count === midSession.index + 1,
        JSON.stringify({ resumed, savedIndex: midSession.index })
      );
      await page.evalPage("document.querySelector('#learn-exit').click(); true");
      await page.waitFor("document.querySelector('#learn-session').hidden", 3000, "resumed lesson closes");
      await page.evalPage("window.confirm = function () { return true; }; true");
      await page.evalPage("document.querySelector('#learn-dash [data-learn-resume-discard]').click(); true");
      await page.waitFor("!document.querySelector('#learn-dash .learn-resume')", 3000, "discarded lesson clears the card");
      const discarded = await page.evalPage(`localStorage.getItem(${JSON.stringify(sessionKey)})`);
      ok("discarding removes the saved session", discarded === null, String(discarded));

      await page.evalPage("document.querySelector('[data-learn-open-lessons]').click(); true");
      await page.waitFor("!document.querySelector('#sheet-lesson').hidden", 3000, "lesson source sheet reopens");
      await page.evalPage("document.querySelector('[data-learn-source=\"manual\"]').click(); true");
      await page.waitFor("!!document.querySelector('#lesson-pick-grade')", 3000, "manual picker shows belt and category filters");
      const filterCounts = await page.evalPage(`(() => {
        const set = (selector, value) => {
          const el = document.querySelector(selector);
          el.value = value;
          el.dispatchEvent(new Event("change", { bubbles: true }));
        };
        set("#lesson-pick-grade", "5th");
        const fifth = document.querySelectorAll("#lesson-pick-list .learn-pick-row").length;
        set("#lesson-pick-category", "kihon");
        const kihon = document.querySelectorAll("#lesson-pick-list .learn-pick-row").length;
        document.querySelector("[data-learn-pick-all]").click();
        return {
          fifth: fifth,
          kihon: kihon,
          picked: document.querySelectorAll("#lesson-pick-list .learn-pick-row.is-picked").length,
          count: document.querySelector("#lesson-pick-count")?.innerText || ""
        };
      })()`);
      ok(
        "manual picks filter by belt and category",
        filterCounts.fifth === 31 && filterCounts.kihon === 16,
        JSON.stringify(filterCounts)
      );
      ok(
        "select all shown picks the filtered techniques",
        filterCounts.picked === 16 && /16/.test(filterCounts.count),
        JSON.stringify(filterCounts)
      );
      await page.evalPage("document.querySelector('[data-learn-lesson-back]').click(); true");
      await page.waitFor("!!document.querySelector('[data-learn-source-done]')", 3000, "back returns to the source options");
      await page.evalPage("document.querySelector('[data-learn-source-done]').click(); true");
      await page.waitFor("document.querySelector('#sheet-lesson').hidden", 3000, "source sheet closes again");
      await page.evalPage(`(() => {
        const original = ${JSON.stringify(todayOriginal)};
        if (original === null) localStorage.removeItem(${JSON.stringify(todayLearnKey)});
        else localStorage.setItem(${JSON.stringify(todayLearnKey)}, original);
        localStorage.removeItem(${JSON.stringify(sessionKey)});
        return true;
      })()`);

      /* Glossary map: linked from Learn, walkable, searchable, history-aware. */
      group("Glossary map");
      await page.evalPage(`document.querySelector('#belt-list .belt-option[data-grade="all"]').click(); true`);
      const learnMapLink = await page.evalPage(`(() => { const b = document.querySelector('[data-learn-map]'); return b ? b.textContent.trim() : ''; })()`);
      await page.evalPage(`document.querySelector('[data-learn-map]').click(); true`);
      await page.waitFor("!!document.querySelector('#view-glossary:not([hidden]) #glossary-map:not([hidden]) .map-center-title')", 5000, "map opens from Learn");
      const mapOpened = await page.evalPage(`(() => ({
        center: document.querySelector('.map-center-title')?.textContent || '',
        mode: document.querySelector('#glossary-modes [data-gloss-mode="map"]')?.getAttribute('aria-pressed'),
        mapMode: document.body.classList.contains('map-mode'),
        printBtn: Boolean(document.querySelector('[data-map-print]')),
        search: Boolean(document.querySelector('#map-search-input'))
      }))()`);
      ok(
        "Learn links to the map and it opens in the Glossary",
        Boolean(learnMapLink) && mapOpened.center.length > 0 && mapOpened.mode === "true" && mapOpened.mapMode && mapOpened.printBtn && mapOpened.search,
        JSON.stringify({ learnMapLink, mapOpened })
      );
      await page.evalPage(`window.ATLAS_APP.openMap({ kind: "name", id: "nage.o-soto-otoshi" }); true`);
      await page.waitFor("/O Soto Otoshi/.test(document.querySelector('.map-center-title')?.textContent || '')", 3000, "known name opens at centre");
      const nameCard = await page.evalPage(`(() => ({
        cue: (document.querySelector('.map-center-def')?.textContent || '').trim(),
        meta: document.querySelector('.map-center-meta')?.textContent || ''
      }))()`);
      ok(
        "a name node card carries its category, grade and cue",
        nameCard.cue.length > 0 && /palabras/.test(nameCard.meta) && /kyu|dan/.test(nameCard.meta),
        JSON.stringify(nameCard)
      );
      const firstNameNode = await page.evalPage(`(() => ({
        words: document.querySelectorAll('.map-node-word').length,
        crumbs: document.querySelectorAll('[data-map-crumb]').length,
        hash: location.hash,
        backDisabled: document.querySelector('[data-map-back]')?.disabled,
        forwardDisabled: document.querySelector('[data-map-forward]')?.disabled
      }))()`);
      ok(
        "a name shows its words and starts a one-step trail",
        firstNameNode.words === 3 && firstNameNode.crumbs === 1 && firstNameNode.backDisabled && firstNameNode.forwardDisabled,
        JSON.stringify(firstNameNode)
      );
      ok(
        "the map writes the current node into the URL",
        firstNameNode.hash === "#map/name/nage.o-soto-otoshi",
        firstNameNode.hash
      );
      const firstWord = await page.evalPage(`(() => { const node = document.querySelector('.map-node-word'); return node ? node.querySelector('b')?.textContent || '' : ''; })()`);
      await page.evalPage(`document.querySelector('.map-node-word').click(); true`);
      await page.waitFor("document.querySelectorAll('[data-map-crumb]').length === 2", 3000, "map moves to a word");
      const wordNode = await page.evalPage(`(() => ({
        center: document.querySelector('.map-center-title')?.textContent || '',
        names: document.querySelectorAll('.map-node-name').length,
        hash: location.hash,
        backDisabled: document.querySelector('[data-map-back]')?.disabled
      }))()`);
      ok(
        "tapping a word centres it, lists its names and updates the URL",
        wordNode.center === firstWord &&
          wordNode.names >= 2 &&
          wordNode.hash === "#map/word/" + encodeURIComponent(firstWord) &&
          !wordNode.backDisabled,
        JSON.stringify({ firstWord, wordNode })
      );
      await page.evalPage(`document.querySelector('[data-map-back]').click(); true`);
      await page.waitFor("/O Soto Otoshi/.test(document.querySelector('.map-center-title')?.textContent || '')", 3000, "back returns to the name");
      const afterBack = await page.evalPage(`({ forwardDisabled: document.querySelector('[data-map-forward]')?.disabled })`);
      ok("forward is available after going back", !afterBack.forwardDisabled, JSON.stringify(afterBack));
      await page.evalPage(`document.querySelector('[data-map-forward]').click(); true`);
      await page.waitFor("document.querySelectorAll('[data-map-crumb]').length === 2", 3000, "forward returns to the word");
      await page.evalPage(`document.querySelector('[data-map-crumb="0"]').click(); true`);
      await page.waitFor("/O Soto Otoshi/.test(document.querySelector('.map-center-title')?.textContent || '')", 3000, "crumb returns to the first node");

      await page.evalPage(`(() => {
        const input = document.querySelector('#map-search-input');
        input.value = "otoshi";
        input.dispatchEvent(new Event('input', { bubbles: true }));
        return true;
      })()`);
      await page.waitFor("document.querySelectorAll('.map-result').length > 0", 3000, "map search shows results");
      await page.evalPage(`document.querySelector('.map-result').click(); true`);
      await page.waitFor("!document.querySelector('#map-search-input').value", 3000, "choosing a result clears the search");
      const afterResult = await page.evalPage(`({ center: document.querySelector('.map-center-title')?.textContent || '' })`);
      ok("search jumps to a name or word and clears itself", afterResult.center.length > 0, JSON.stringify(afterResult));

      await page.evalPage(`document.querySelector('#glossary-modes [data-gloss-mode="words"]').click(); true`);
      await page.waitFor("document.querySelector('#glossary-map').hidden && !document.querySelector('#glossary-words').hidden", 3000, "words mode returns");
      const selectedFromMap = await page.evalPage(`(() => ({
        selected: document.querySelector('#glossary-grid .glossary-card.is-selected')?.getAttribute('data-slug') || '',
        search: document.querySelector('#glossary-search')?.value || '',
        visible: (() => {
          const card = document.querySelector('#glossary-grid .glossary-card.is-selected');
          if (!card) return false;
          const rect = card.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0;
        })()
      }))()`);
      ok(
        "leaving the map on a word selects it in the glossary",
        selectedFromMap.selected === "otoshi" && /otoshi/i.test(selectedFromMap.search) && selectedFromMap.visible,
        JSON.stringify(selectedFromMap)
      );
      await page.evalPage(`document.querySelector('#glossary-modes [data-gloss-mode="map"]').click(); true`);
      await page.waitFor("!document.querySelector('#glossary-map').hidden && /otoshi/i.test(document.querySelector('.map-center-title')?.textContent || '')", 3000, "the selected term becomes the map node");
      const backToMap = await page.evalPage(`({ center: document.querySelector('.map-center-title')?.textContent || '', crumbs: document.querySelectorAll('[data-map-crumb]').length })`);
      ok("returning to the map centres the selected word", /otoshi/i.test(backToMap.center) && backToMap.crumbs === 1, JSON.stringify(backToMap));

      await page.evalPage(`document.querySelector('#glossary-modes [data-gloss-mode="words"]').click(); true`);
      await page.waitFor("document.querySelector('#glossary-map').hidden", 3000, "words mode again");
      await page.evalPage(`(() => {
        const input = document.querySelector('#glossary-search');
        input.value = "";
        input.dispatchEvent(new Event('input', { bubbles: true }));
        return true;
      })()`);
      await sleep(250);
      await page.evalPage(`(() => {
        const card = document.querySelector('#glossary-grid .glossary-card[data-slug="gari"]');
        const target = card ? card.querySelector('.glossary-meaning') || card : null;
        if (target) target.click();
        return true;
      })()`);
      const pickedCard = await page.evalPage(`document.querySelector('#glossary-grid .glossary-card.is-selected')?.getAttribute('data-slug') || ''`);
      ok("clicking a glossary card selects that term", pickedCard === "gari", pickedCard);
      await page.evalPage(`document.querySelector('#glossary-modes [data-gloss-mode="map"]').click(); true`);
      await page.waitFor("!document.querySelector('#glossary-map').hidden && /gari/i.test(document.querySelector('.map-center-title')?.textContent || '')", 3000, "selected card becomes the map node");
      const cardMap = await page.evalPage(`({ center: document.querySelector('.map-center-title')?.textContent || '', crumbs: document.querySelectorAll('[data-map-crumb]').length })`);
      ok("selecting a glossary term then Map opens that word", /gari/i.test(cardMap.center) && cardMap.crumbs === 1, JSON.stringify(cardMap));

      /* Belt scope: only the current belt is listed; other belts wait in a disclosure. */
      await page.evalPage(`document.querySelector('#belt-list .belt-option[data-grade="5th"]').click(); true`);
      await page.evalPage(`window.ATLAS_APP.openMap({ kind: "word", id: "soto" }); true`);
      await page.waitFor("/soto/i.test(document.querySelector('.map-center-title')?.textContent || '') && /2 nombres en/.test(document.querySelector('.map-center-meta')?.textContent || '')", 3000, "soto is scoped to 5th kyu");
      const scopeState = await page.evalPage(`(() => {
        const all = Array.from(document.querySelectorAll('.map-node-name'));
        const more = document.querySelector('.map-more');
        const visible = all.filter((node) => !node.closest('.map-more'));
        return {
          meta: document.querySelector('.map-center-meta')?.textContent || '',
          visible: visible.length,
          visibleGrades: visible.map((node) => node.querySelector('.map-grade')?.textContent || ''),
          more: Boolean(more),
          moreNames: more ? more.querySelectorAll('.map-node-name').length : 0,
          moreOpen: more ? more.open : null
        };
      })()`);
      ok(
        "with a belt selected only names from that belt are shown",
        scopeState.visible === 2 &&
          scopeState.visibleGrades.every((grade) => /5º kyu|5th kyu/.test(grade)) &&
          scopeState.more &&
          scopeState.moreNames === 4 &&
          scopeState.moreOpen === false,
        JSON.stringify(scopeState)
      );
      await page.evalPage(`document.querySelector('.map-more summary').click(); true`);
      await sleep(60);
      const moreOpened = await page.evalPage(`document.querySelector('.map-more')?.open === true`);
      ok("names from other belts are one tap away", moreOpened, String(moreOpened));

      await page.evalPage(`window.ATLAS_APP.openMap({ kind: "name", id: "nage.o-soto-otoshi" }); true`);
      await page.waitFor("/O Soto Otoshi/.test(document.querySelector('.map-center-title')?.textContent || '')", 3000, "name opens under 5th kyu");
      const otherHints = await page.evalPage(`document.querySelectorAll('.map-node-word .map-other-hint').length`);
      ok("word chips hint at uses in other belts", otherHints > 0, String(otherHints));

      /* Explore: full directory for breadth search, scoped by belt, category or slot. */
      await page.evalPage(`document.querySelector('[data-map-explore]').click(); true`);
      await page.waitFor("!document.querySelector('#map-directory').hidden && document.querySelectorAll('#map-directory-list .map-directory-item').length > 0", 3000, "explore opens the directory");
      const dirStart = await page.evalPage(`({
        count: document.querySelectorAll('#map-directory-list .map-directory-item').length,
        belt: document.querySelector('#map-dir-belt')?.value,
        namesOnly: Array.from(document.querySelectorAll('#map-directory-list .map-directory-item')).every((b) => b.hasAttribute('data-map-name')),
        countText: document.querySelector('.map-directory-count')?.textContent || ''
      })`);
      ok(
        "Explore lists names scoped to the selected belt",
        dirStart.count === 31 && dirStart.belt === "5th" && dirStart.namesOnly && /31/.test(dirStart.countText),
        JSON.stringify(dirStart)
      );
      await page.evalPage(`(() => { const input = document.querySelector('#map-search-input'); input.value = 'otoshi'; input.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
      await sleep(80);
      const dirQuery = await page.evalPage(`document.querySelectorAll('#map-directory-list .map-directory-item').length`);
      ok("typing filters the Explore list live", dirQuery === 1, String(dirQuery));
      await page.evalPage(`(() => {
        const input = document.querySelector('#map-search-input');
        input.value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        const belt = document.querySelector('#map-dir-belt');
        belt.value = 'all';
        belt.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      })()`);
      await sleep(100);
      const dirAllNames = await page.evalPage(`document.querySelectorAll('#map-directory-list .map-directory-item').length`);
      ok("the belt filter can open up to every name", dirAllNames === 177, String(dirAllNames));

      await page.evalPage(`document.querySelector('[data-map-dir-kind="word"]').click(); true`);
      await sleep(80);
      const dirWords = await page.evalPage(`({
        count: document.querySelectorAll('#map-directory-list .map-directory-item').length,
        wordsOnly: Array.from(document.querySelectorAll('#map-directory-list .map-directory-item')).every((b) => b.hasAttribute('data-map-word')),
        hasSlot: Boolean(document.querySelector('#map-dir-slot'))
      })`);
      ok(
        "the Words tab lists every word and offers the role filter",
        dirWords.count === 148 && dirWords.wordsOnly && dirWords.hasSlot,
        JSON.stringify(dirWords)
      );
      await page.evalPage(`(() => {
        const slot = document.querySelector('#map-dir-slot');
        slot.value = 'size';
        slot.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      })()`);
      await sleep(100);
      const dirSlot = await page.evalPage(`document.querySelectorAll('#map-directory-list .map-directory-item').length`);
      ok("the role filter narrows the word list", dirSlot > 0 && dirSlot < 148, String(dirSlot));
      const centerBeforePick = await page.evalPage(`document.querySelector('.map-center-title')?.textContent || ''`);
      await page.evalPage(`document.querySelector('#map-directory-list .map-directory-item').click(); true`);
      await page.waitFor("document.querySelector('#map-directory').hidden === true", 3000, "picking a directory row closes Explore");
      const afterPick = await page.evalPage(`({ center: document.querySelector('.map-center-title')?.textContent || '', hash: location.hash })`);
      ok(
        "choosing a directory row centres that node and closes Explore",
        afterPick.center.length > 0 && /^#map\/word\//.test(afterPick.hash) && afterPick.center !== centerBeforePick,
        JSON.stringify({ centerBeforePick, afterPick })
      );

      await page.setViewport(320, 800);
      const mapOverflow = await page.evalPage(`(() => {
        const doc = document.documentElement;
        const sw = Math.max(doc.scrollWidth, document.body.scrollWidth);
        return { ok: sw <= window.innerWidth + 1, sw, iw: window.innerWidth };
      })()`);
      ok("the map does not overflow a 320 px phone", mapOverflow.ok, JSON.stringify(mapOverflow));
      await page.setViewport(1440, 900);

      /* Deep links: URL restores the exact node, hash navigation works, leaving clears it. */
      await ws.cmd("Page.navigate", { url: base + "/glossary#map/word/soto" });
      await page.waitFor(
        "!!window.ATLAS_APP && !!document.querySelector('#glossary-map:not([hidden]) .map-center-title') && /soto/i.test(document.querySelector('.map-center-title')?.textContent || '')",
        10000,
        "a map deep link opens its word"
      );
      const deepLink = await page.evalPage(`({
        center: document.querySelector('.map-center-title')?.textContent || '',
        hash: location.hash,
        crumbs: document.querySelectorAll('[data-map-crumb]').length,
        mapVisible: !document.querySelector('#glossary-map').hidden
      })`);
      ok(
        "a map deep link opens the exact word after a reload",
        /soto/i.test(deepLink.center) &&
          deepLink.hash === "#map/word/soto" &&
          deepLink.crumbs === 1 &&
          deepLink.mapVisible,
        JSON.stringify(deepLink)
      );
      await page.evalPage(`(() => {
        history.pushState(null, "", location.pathname + "#map/name/nage.o-soto-otoshi");
        window.dispatchEvent(new PopStateEvent("popstate"));
        return true;
      })()`);
      await page.waitFor(
        "/O Soto Otoshi/.test(document.querySelector('.map-center-title')?.textContent || '')",
        3000,
        "hash navigation opens the name node"
      );
      const hashNav = await page.evalPage(`({ center: document.querySelector('.map-center-title')?.textContent || '', hash: location.hash })`);
      ok(
        "browser history navigation follows the map hash",
        /O Soto Otoshi/.test(hashNav.center) && hashNav.hash === "#map/name/nage.o-soto-otoshi",
        JSON.stringify(hashNav)
      );
      await page.evalPage(`document.querySelector('#glossary-modes [data-gloss-mode="words"]').click(); true`);
      await page.waitFor("!document.querySelector('#glossary-words').hidden", 3000, "words mode opens from a deep link");
      const clearedLink = await page.evalPage(`({
        hash: location.hash,
        mapHidden: document.querySelector('#glossary-map').hidden
      })`);
      ok(
        "leaving the map clears the map hash",
        clearedLink.mapHidden && !/^#map/.test(clearedLink.hash),
        JSON.stringify(clearedLink)
      );

      /* Recap page: a static technique page with ?r= draws the class band. */
      group("Recap page");
      const todayRecapUrl = todaySaved.shared ? todaySaved.shared.url : "";
      const todayRecapCode = (/[?&]r=([A-Za-z0-9_-]+)/.exec(todayRecapUrl) || [])[1] || "";
      ok("the share sheet was stubbed for the recap flow", todayShareStub && Boolean(todayRecapCode), JSON.stringify({ stub: todayShareStub, url: todayRecapUrl }));
      const recapStatic = await httpGet(port, "/t/o-soto-gari/?r=" + todayRecapCode);
      ok(
        "a recap URL serves the static technique page with its own preview",
        recapStatic.status === 200 && /property="og:title" content="O Soto Gari — Gran siega exterior"/.test(recapStatic.body),
        "HTTP " + recapStatic.status
      );
      await ws.cmd("Page.navigate", { url: todayRecapUrl });
      await page.waitFor("!!document.querySelector('.recap')", 10000, "recap band renders");
      const recapBand = await page.evalPage(`(() => {
        const band = document.querySelector('.recap');
        const links = Array.from(band.querySelectorAll('.recap-list a')).map((a) => ({ text: a.textContent.trim(), href: a.getAttribute('href') }));
        const cta = band.querySelector('.recap-cta');
        return {
          kicker: band.querySelector('.recap-kicker')?.textContent || '',
          title: band.querySelector('.recap-title')?.textContent || '',
          meta: band.querySelector('.recap-meta')?.textContent || '',
          list: links,
          ctaText: cta?.textContent || '',
          ctaHref: cta?.href || '',
          hero: document.querySelector('.hero h1')?.textContent || '',
          first: band === document.querySelector('main').firstElementChild
        };
      })()`);
      ok("the recap band sits above the host technique", recapBand.first && /O Soto Gari/.test(recapBand.hero), JSON.stringify({ first: recapBand.first, hero: recapBand.hero }));
      ok(
        "the recap names the class and lists its techniques",
        /Resumen de clase/.test(recapBand.kicker) && /2 técnicas/.test(recapBand.meta) && recapBand.list.length === 2 && /O Soto Gari/.test(recapBand.list[0].text) && /Kesa Gatame/.test(recapBand.list[1].text),
        JSON.stringify(recapBand)
      );
      ok(
        "the recap rows link to each technique page and keep the session",
        /(^|\/)t\/o-soto-gari\/\?r=u[A-Za-z0-9_-]+$/.test(recapBand.list[0].href) && /(^|\/)t\/kesa-gatame\/\?r=u[A-Za-z0-9_-]+$/.test(recapBand.list[1].href),
        JSON.stringify(recapBand.list)
      );
      ok(
        "the recap offers to add the class to the app",
        /Añadir esta clase/.test(recapBand.ctaText) && /[?&]l=u/.test(recapBand.ctaHref),
        recapBand.ctaHref.slice(0, 140)
      );
      const recapPagerStart = await page.evalPage(`(() => {
        const pager = document.querySelector('.recap-pager');
        return {
          exists: Boolean(pager),
          next: pager?.querySelector('.recap-step.next')?.getAttribute('href') || '',
          prev: Boolean(pager?.querySelector('.recap-step.prev')),
          pos: pager?.querySelector('.recap-pos')?.textContent || ''
        };
      })()`);
      ok(
        "the recap has a next link to continue through the class",
        recapPagerStart.exists && /\/t\/kesa-gatame\/\?r=u/.test(recapPagerStart.next) && !recapPagerStart.prev && recapPagerStart.pos === "1 de 2",
        JSON.stringify(recapPagerStart)
      );
      await page.click(".recap-list li:nth-child(2) a");
      await page.waitFor("location.pathname.indexOf('/t/kesa-gatame/') >= 0 && !!document.querySelector('.recap')", 10000, "class list opens Kesa Gatame with the recap");
      const recapSecond = await page.evalPage(`(() => ({
        path: location.pathname + location.search,
        hero: document.querySelector('.hero h1')?.textContent || '',
        current: document.querySelector('.recap-list a[aria-current="page"]')?.textContent.trim() || '',
        prev: document.querySelector('.recap-pager .recap-step.prev')?.getAttribute('href') || '',
        hasNext: Boolean(document.querySelector('.recap-pager .recap-step.next')),
        pos: document.querySelector('.recap-pager .recap-pos')?.textContent || ''
      }))()`);
      ok(
        "choosing a technique keeps the class session",
        /\/t\/kesa-gatame\/\?r=u/.test(recapSecond.path) && /Kesa Gatame/.test(recapSecond.hero) && /Kesa Gatame/.test(recapSecond.current) && /\/t\/o-soto-gari\/\?r=u/.test(recapSecond.prev) && !recapSecond.hasNext && recapSecond.pos === "2 de 2",
        JSON.stringify(recapSecond)
      );
      await page.click(".recap-pager .recap-step.prev");
      await page.waitFor("location.pathname.indexOf('/t/o-soto-gari/') >= 0 && !!document.querySelector('.recap')", 10000, "Previous returns to O Soto Gari with the recap");
      const recapBack = await page.evalPage("location.pathname + location.search");
      ok("Previous moves within the class without losing the recap", /\/t\/o-soto-gari\/\?r=u/.test(recapBack), recapBack);

      await page.click("#lang");
      await page.waitFor("location.pathname.indexOf('/en/') >= 0 && !!document.querySelector('.recap')", 10000, "recap follows the language switch");
      const recapEn = await page.evalPage(`(() => ({
        path: location.pathname + location.search,
        kicker: document.querySelector('.recap-kicker')?.textContent || '',
        cta: document.querySelector('.recap-cta')?.textContent || '',
        items: document.querySelectorAll('.recap-list li').length,
        next: document.querySelector('.recap-pager .recap-step.next')?.textContent || ''
      }))()`);
      ok(
        "the language switch keeps the recap on the English page",
        /\/t\/o-soto-gari\/en\/\?r=/.test(recapEn.path) && recapEn.kicker === "Class recap" && recapEn.items === 2 && /Add this class/.test(recapEn.cta) && /Next/.test(recapEn.next),
        JSON.stringify(recapEn)
      );
      const recapImportHref = await page.evalPage("document.querySelector('.recap-cta').href");
      await ws.cmd("Page.navigate", { url: recapImportHref });
      await page.waitFor("!document.querySelector('#sheet-class-study').hidden", 10000, "recap CTA adds the class and opens its study list");
      const recapImport = await page.evalPage(`(() => {
        const store = window.ATLAS_LEARN.getStore();
        const saved = Object.keys(store.lessons || {}).map((id) => store.lessons[id]).find((item) => (item.techIds || []).length === 2) || null;
        return {
          lang: document.documentElement.lang,
          view: window.ATLAS_APP.getView(),
          previewOpen: !document.querySelector('#sheet-lesson-import').hidden,
          rows: document.querySelectorAll('#class-study-body .class-study-row').length,
          saved: saved ? { techIds: saved.techIds, selected: store.settings.lessonSource === 'shared' && (store.settings.lessonIds || []).indexOf(saved.id) >= 0 } : null
        };
      })()`);
      ok(
        "the recap CTA adds the class in one tap without a preview sheet",
        recapImport.lang === "en" && recapImport.view === "learn" && !recapImport.previewOpen && recapImport.rows === 2 && Boolean(recapImport.saved && recapImport.saved.selected && recapImport.saved.techIds.indexOf("nage.o-soto-gari") >= 0 && recapImport.saved.techIds.indexOf("osae.kesa-gatame") >= 0),
        JSON.stringify(recapImport)
      );
      await page.evalPage("document.querySelector('#sheet-class-study [data-sheet-close]').click(); true");
      await page.waitFor("document.querySelector('#sheet-class-study').hidden", 3000, "recap study sheet closes");
      const sharedGap = await page.evalPage(`(() => {
        const hero = document.querySelector('#view-learn .learn-hero');
        const guide = document.querySelector('#view-learn .learn-guide-banner');
        if (!hero || !guide) return { found: false };
        const a = hero.getBoundingClientRect();
        const b = guide.getBoundingClientRect();
        return { found: true, order: a.bottom <= b.top, gap: Math.round(b.top - a.bottom) };
      })()`);
      ok(
        "the Learn hero and guide banner have a gap when a class is selected",
        sharedGap.found && sharedGap.order && sharedGap.gap >= 10,
        JSON.stringify(sharedGap)
      );
      await page.evalPage(`(() => {
        const original = ${JSON.stringify(todayOriginal)};
        if (original === null) localStorage.removeItem(${JSON.stringify(todayLearnKey)});
        else localStorage.setItem(${JSON.stringify(todayLearnKey)}, original);
        return true;
      })()`);
      await ws.cmd("Page.navigate", { url: base + "/t/o-soto-gari/?r=uAAAA" });
      await page.waitFor("!!document.querySelector('.hero h1')", 10000, "host page loads with a bad recap code");
      const badRecap = await page.evalPage(`(() => ({ band: Boolean(document.querySelector('.recap')), hero: document.querySelector('.hero h1')?.textContent || '' }))()`);
      ok("a broken recap code falls back to the normal technique page", !badRecap.band && /O Soto Gari/.test(badRecap.hero), JSON.stringify(badRecap));
      await ws.cmd("Page.navigate", { url: base + "/learn" });
      await page.waitFor("!!window.ATLAS_LEARN", 10000, "app ready for a titled recap");
      const titledCode = await page.evalPage(`ATLAS_LEARN.encodeLesson({
        title: "3C",
        date: "2026-12-15",
        teacher: "Dojo Atlas",
        techIds: ["kihon.ritsu-rei", "nage.o-soto-gari", "osae.kesa-gatame"],
        note: "Entrada y salida."
      })`);
      await ws.cmd("Page.navigate", { url: base + "/t/ritsu-rei/?r=" + titledCode });
      await page.waitFor("!!document.querySelector('.recap')", 10000, "titled recap band renders");
      const titledBand = await page.evalPage(`(() => {
        const band = document.querySelector('.recap');
        return {
          title: band.querySelector('.recap-title')?.textContent || '',
          meta: band.querySelector('.recap-meta')?.textContent || '',
          memo: band.querySelector('.recap-memo')?.textContent || '',
          items: band.querySelectorAll('.recap-list li').length
        };
      })()`);
      ok(
        "a titled class recap shows its name, date, teacher and note",
        titledBand.title === "3C" && /15/.test(titledBand.meta) && /Dojo Atlas/.test(titledBand.meta) && /3 técnicas/.test(titledBand.meta) && /Entrada y salida\./.test(titledBand.memo) && titledBand.items === 3,
        JSON.stringify(titledBand)
      );

      await ws.cmd("Page.navigate", { url: base + "/learn" });
      await page.waitFor("!!window.ATLAS_LEARN", 10000, "app ready for a large class recap");
      const manyCode = await page.evalPage(`ATLAS_LEARN.encodeLesson({
        title: "6C",
        date: "2026-12-15",
        teacher: "Dojo Atlas",
        techIds: ["kihon.ritsu-rei", "kihon.za-rei", "kihon.shizentai", "kihon.jigotai", "kihon.shiko-dachi", "nage.o-soto-gari"]
      })`);
      const sixteenCode = await page.evalPage(`ATLAS_LEARN.encodeLesson({
        title: "",
        date: "2026-12-15",
        teacher: "",
        techIds: window.ATLAS_DATA.techniques.slice(0, 16).map((tech) => tech.id)
      })`);
      ok(
        "a 16-technique recap code stays short enough to share",
        manyCode.length < 400 && sixteenCode.length < 500,
        JSON.stringify({ six: manyCode.length, sixteen: sixteenCode.length })
      );
      await page.setViewport(320, 844);
      await ws.cmd("Page.navigate", { url: base + "/t/ritsu-rei/?r=" + manyCode });
      await page.waitFor("!!document.querySelector('.recap-list.is-rail')", 10000, "large class band uses a horizontal rail");
      const railStart = await page.evalPage(`(() => {
        const band = document.querySelector('.recap');
        const rail = band.querySelector('.recap-list.is-rail');
        const links = Array.from(rail.querySelectorAll('a'));
        const cur = rail.querySelector('a.is-current');
        const pager = document.querySelector('.recap-pager');
        return {
          links: links.length,
          nums: links.filter((a) => a.querySelector('.recap-num')).length,
          current: cur ? cur.textContent.trim() : '',
          scrollable: rail.scrollWidth > rail.clientWidth,
          overflow: getComputedStyle(rail).overflowX,
          bandHeight: band.getBoundingClientRect().height,
          heroTop: document.querySelector('.hero').getBoundingClientRect().top,
          viewport: window.innerHeight,
          pos: pager?.querySelector('.recap-pos')?.textContent || '',
          add: pager?.querySelector('.recap-pager-add')?.textContent || '',
          ctaHref: band.querySelector('.recap-cta')?.href || ''
        };
      })()`);
      ok(
        "a large class shows a compact horizontal rail with numbered chips",
        railStart.links === 6 && railStart.nums === 6 && /Ritsu Rei/.test(railStart.current) && railStart.scrollable && railStart.overflow === "auto" && railStart.bandHeight < 380,
        JSON.stringify(railStart)
      );
      ok(
        "the technique stays on the first screen below a large class band",
        railStart.heroTop < railStart.viewport,
        JSON.stringify({ heroTop: railStart.heroTop, bandHeight: railStart.bandHeight, viewport: railStart.viewport })
      );
      ok(
        "the large class pager keeps position, previous/next and add",
        railStart.pos === "1 de 6" && /Añadir esta clase/.test(railStart.add) && /[?&]l=u/.test(railStart.ctaHref),
        JSON.stringify(railStart)
      );
      await page.click(".recap-list.is-rail li:nth-child(5) a");
      await page.waitFor("location.pathname.indexOf('/t/shiko-dachi/') >= 0 && !!document.querySelector('.recap-list.is-rail')", 10000, "a middle technique opens from the rail with the recap");
      const railMid = await page.evalPage(`(() => {
        const rail = document.querySelector('.recap-list.is-rail');
        return {
          path: location.pathname + location.search,
          current: rail.querySelector('a.is-current')?.textContent.trim() || '',
          scrollLeft: rail.scrollLeft,
          pos: document.querySelector('.recap-pos')?.textContent || '',
          prev: Boolean(document.querySelector('.recap-pager .recap-step.prev')),
          next: Boolean(document.querySelector('.recap-pager .recap-step.next'))
        };
      })()`);
      ok(
        "opening a middle technique centres it in the rail and keeps the session",
        /\/t\/shiko-dachi\/\?r=u/.test(railMid.path) && /Shiko Dachi/.test(railMid.current) && railMid.scrollLeft > 0 && railMid.pos === "5 de 6" && railMid.prev && railMid.next,
        JSON.stringify(railMid)
      );
      await page.evalPage("localStorage.setItem('jj_atlas_lang', 'es'); true");
      await ws.cmd("Page.navigate", { url: base + "/today" });
      await page.waitFor("!!window.ATLAS_APP && !!window.ATLAS_LEARN && document.documentElement.lang === 'es'", 10000, "app reloads before the class tests");

      /* 7. Class view on a phone. Two seeded lessons exercise the row layout:
         the date tile had collapsed and the actions row was forced wider than
         the screen. Seed the real store, reload, and measure. */
      group("Class (phone)");
      const learnKey = "jj_atlas_learn_v1";
      const seed = await page.evalPage(`(() => {
        const key = ${JSON.stringify(learnKey)};
        const original = localStorage.getItem(key);
        const store = window.ATLAS_LEARN.getStore();
        const now = Date.now();
        store.version = 1;
        store.lessons = store.lessons || {};
        store.lessons["ui-seed-a"] = {
          id: "ui-seed-a",
          title: "Lección de prueba con un título bastante largo para el móvil",
          date: "2026-09-30",
          teacher: "Dojo Atlas",
          techIds: ["kihon.ritsu-rei", "kihon.za-rei"],
          createdAt: now + 1000
        };
        store.lessons["ui-seed-b"] = {
          id: "ui-seed-b",
          title: "Otra clase de prueba",
          date: "2026-10-07",
          teacher: "Dojo Atlas",
          techIds: ["kihon.shizentai"],
          createdAt: now
        };
        localStorage.setItem(key, JSON.stringify(store));
        return { original, lessons: Object.keys(store.lessons) };
      })()`);

      await page.setViewport(320, 900);
      await ws.cmd("Page.navigate", { url: base + "/teach?seeded=1" });
      await page.waitFor("!!window.ATLAS_APP && !!window.ATLAS_LEARN && Object.keys(window.ATLAS_LEARN.getStore().lessons || {}).indexOf('ui-seed-a') >= 0", 10000, "seeded learn store loads");
      await page.waitFor("!document.querySelector('#view-teach').hidden", 3000, "Class view opens");
      await page.waitFor("document.querySelectorAll('.teach-lesson').length === 2", 3000, "two lesson rows render");

      async function measureClass(width) {
        await page.setViewport(width, 900);
        return page.evalPage(`(() => {
          const doc = document.documentElement;
          const inner = window.innerWidth;
          const rows = Array.from(document.querySelectorAll(".teach-lesson")).map((row) => {
            const rect = row.getBoundingClientRect();
            return { left: rect.left, right: rect.right, width: rect.width };
          });
          const dates = Array.from(document.querySelectorAll(".teach-date")).map((tile) => {
            const rect = tile.getBoundingClientRect();
            const kids = Array.from(tile.children).map((kid) => {
              const kidRect = kid.getBoundingClientRect();
              return {
                tag: kid.tagName.toLowerCase(),
                clipped: kid.scrollWidth > kid.clientWidth + 1,
                out: kidRect.right > rect.right + 1 || kidRect.left < rect.left - 1
              };
            });
            return {
              width: rect.width,
              scrollWidth: tile.scrollWidth,
              clientWidth: tile.clientWidth,
              kids
            };
          });
          const actions = Array.from(document.querySelectorAll(".teach-lesson-actions")).map((node) => getComputedStyle(node).paddingLeft);
          return { scrollWidth: doc.scrollWidth, clientWidth: doc.clientWidth, inner, rows, dates, actions };
        })()`);
      }

      const class320 = await measureClass(320);
      ok("Class page has no horizontal overflow at 320 px", class320.scrollWidth === class320.clientWidth, class320.scrollWidth + " vs " + class320.clientWidth);
      ok("every Class lesson row fits at 320 px", class320.rows.length === 2 && class320.rows.every((row) => row.width > 0 && row.left >= -1 && row.right <= class320.inner + 1), JSON.stringify(class320.rows.map((row) => Math.round(row.right))));
      ok("the Class date tile is at least 50 px at 320 px", class320.dates.length === 2 && class320.dates.every((tile) => tile.width >= 50), class320.dates.map((tile) => Math.round(tile.width)).join(", "));
      ok("the Class date text is not clipped at 320 px", class320.dates.length === 2 && class320.dates.every((tile) => tile.scrollWidth <= tile.clientWidth + 1 && tile.kids.every((kid) => !kid.clipped && !kid.out)));
      ok("Class lesson actions have no left padding at 320 px", class320.actions.length === 2 && class320.actions.every((value) => value === "0px"), class320.actions.join(", "));

      const class390 = await measureClass(390);
      ok("Class page has no horizontal overflow at 390 px", class390.scrollWidth === class390.clientWidth, class390.scrollWidth + " vs " + class390.clientWidth);
      ok("every Class lesson row fits at 390 px", class390.rows.length === 2 && class390.rows.every((row) => row.width > 0 && row.left >= -1 && row.right <= class390.inner + 1), JSON.stringify(class390.rows.map((row) => Math.round(row.right))));
      ok("the Class date tile is at least 50 px at 390 px", class390.dates.length === 2 && class390.dates.every((tile) => tile.width >= 50), class390.dates.map((tile) => Math.round(tile.width)).join(", "));
      ok("the Class date text is not clipped at 390 px", class390.dates.length === 2 && class390.dates.every((tile) => tile.scrollWidth <= tile.clientWidth + 1 && tile.kids.every((kid) => !kid.clipped && !kid.out)));
      ok("Class lesson actions have no left padding at 390 px", class390.actions.length === 2 && class390.actions.every((value) => value === "0px"), class390.actions.join(", "));

      /* Every row in the Class list can delete its lesson, with confirm. */
      const deleteRow = await page.evalPage(`(() => {
        const rows = Array.from(document.querySelectorAll(".teach-lesson"));
        const row = rows.find((node) => (node.querySelector(".teach-lesson-text b")?.innerText || "") === "Otra clase de prueba");
        const btn = row && row.querySelector("[data-learn-lesson-delete]");
        if (!btn) return { found: false, label: "" };
        window.confirm = function () { return true; };
        btn.click();
        return { found: true, label: btn.innerText };
      })()`);
      await page.waitFor("document.querySelectorAll('.teach-lesson').length === 1", 3000, "deleted class row disappears");
      const afterDelete = await page.evalPage(`(() => ({
        gone: !window.ATLAS_LEARN.getStore().lessons["ui-seed-b"],
        remaining: Array.from(document.querySelectorAll(".teach-lesson-text b")).map((b) => b.innerText)
      }))()`);
      ok("each Class row has a Delete action", deleteRow.found && /Eliminar|Delete/.test(deleteRow.label), deleteRow.label);
      ok("deleting a Class row removes the lesson", afterDelete.gone && afterDelete.remaining.length === 1, afterDelete.remaining.join(", "));

      /* The lesson editor is a full-screen sheet on a phone: the header and
         the create button must be visible without scrolling, only the middle
         scrolls, and iOS must not auto-zoom a sub-16px input. */
      async function measureBuilder(width) {
        await page.setViewport(width, 900);
        /* Reload after changing the emulated viewport: a live-resize can keep
           the old mobile visual-viewport offset and make a fixed sheet look
           hundreds of pixels down the document. */
        await ws.cmd("Page.navigate", { url: base + "/teach?editor=" + width });
        await page.waitFor("!!window.ATLAS_APP && !document.querySelector('#view-teach').hidden", 10000, "Class view loads at " + width);
        await page.evalPage("window.scrollTo(0, 0); true");
        await page.evalPage("document.querySelector('[data-learn-teach]').click(); true");
        await page.waitFor("!document.querySelector('#sheet-lesson').hidden", 3000, "lesson editor opens at " + width);
        /* The sheet slides up over 280ms; measure after it has settled. */
        await sleep(420);
        await page.evalPage("document.querySelector('#sheet-lesson .sheet-panel').getAnimations().forEach((a) => a.finish()); true");
        const measured = await page.evalPage(`(() => {
          const doc = document.documentElement;
          const panel = document.querySelector("#sheet-lesson .sheet-panel");
          const head = document.querySelector("#sheet-lesson .sheet-head");
          const body = document.querySelector("#lesson-sheet-body");
          const foot = document.querySelector("#lesson-sheet-footer");
          const rect = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; };
          const inputs = Array.from(document.querySelectorAll("#sheet-lesson input, #sheet-lesson select, #sheet-lesson textarea"));
          return {
            scrollWidth: doc.scrollWidth,
            clientWidth: doc.clientWidth,
            inner: window.innerWidth,
            innerHeight: window.innerHeight, panelTransform: getComputedStyle(panel).transform, anims: panel.getAnimations().map((a) => a.playState),
            panel: rect(panel),
            head: rect(head),
            body: rect(body),
            foot: rect(foot),
            bodyScroll: body.scrollHeight,
            bodyClient: body.clientHeight,
            inputs: inputs.map((el) => ({ size: parseFloat(getComputedStyle(el).fontSize), left: el.getBoundingClientRect().left, right: el.getBoundingClientRect().right }))
          };
        })()`);
        await page.evalPage("document.querySelector('#sheet-lesson [data-sheet-close]').click(); true");
        await page.waitFor("document.querySelector('#sheet-lesson').hidden", 3000, "lesson editor closes at " + width);
        return measured;
      }
      for (const width of [320, 390]) {
        const editor = await measureBuilder(width);
        ok("lesson editor has no horizontal overflow at " + width + " px", editor.scrollWidth === editor.clientWidth, editor.scrollWidth + " vs " + editor.clientWidth);
        ok("lesson editor panel fits the phone at " + width + " px", editor.panel.left >= -1 && editor.panel.right <= editor.inner + 1 && editor.panel.width <= editor.inner + 1, JSON.stringify(editor.panel));
        ok("lesson editor header is on screen at " + width + " px", editor.head.top >= -1 && editor.head.bottom <= editor.innerHeight + 1, JSON.stringify({ head: editor.head, innerHeight: editor.innerHeight, panel: editor.panel, transform: editor.panelTransform, anims: editor.anims }));
        ok("lesson editor footer is on screen at " + width + " px", editor.foot.top >= -1 && editor.foot.bottom <= editor.innerHeight + 1, JSON.stringify(editor.foot));
        ok("lesson editor body is the scrolling area at " + width + " px", editor.bodyScroll > editor.bodyClient && editor.body.height > 0, editor.bodyScroll + "/" + editor.bodyClient);
        ok("lesson editor inputs are 16px to stop iOS zoom at " + width + " px", editor.inputs.length > 0 && editor.inputs.every((input) => input.size >= 16 && input.left >= -1 && input.right <= editor.inner + 1), JSON.stringify(editor.inputs.map((input) => input.size)));
      }

      /* A phone keyboard shrinks the visual viewport; the editor must shrink
         with it and lift the focused search field above the keys. */
      await page.setViewport(320, 640);
      await ws.cmd("Page.navigate", { url: base + "/teach?keyboard=1" });
      await page.waitFor("!!window.ATLAS_APP && !document.querySelector('#view-teach').hidden", 10000, "Class view loads for keyboard test");
      await page.evalPage("document.querySelector('[data-learn-teach]').click(); true");
      await page.waitFor("!document.querySelector('#sheet-lesson').hidden", 3000, "lesson editor opens for keyboard test");
      await sleep(420);
      await page.evalPage("document.querySelector('#sheet-lesson .sheet-panel').getAnimations().forEach((a) => a.finish()); true");
      const editorKeyboardHeight = await page.evalPage(`(() => {
        document.documentElement.style.setProperty("--app-vh", "380px");
        document.documentElement.style.setProperty("--app-vtop", "0px");
        window.__focusCount = 0;
        document.querySelector("#lesson-sheet-body").addEventListener("focusin", () => { window.__focusCount += 1; });
        const panel = document.querySelector("#sheet-lesson .sheet-panel");
        return panel.getBoundingClientRect().height;
      })()`);
      await page.click("#lesson-pick-search");
      await sleep(420);
      const keyboardFit = await page.evalPage(`(() => {
        const panel = document.querySelector("#sheet-lesson .sheet-panel").getBoundingClientRect();
        const body = document.querySelector("#lesson-sheet-body");
        const bodyRect = body.getBoundingClientRect();
        const searchWrap = document.querySelector("#sheet-lesson .sheet-body .search-wrap");
        const input = document.querySelector("#lesson-pick-search").getBoundingClientRect();
        const state = {
          panelHeight: panel.height,
          panelTop: panel.top,
          bodyTop: bodyRect.top,
          bodyBottom: bodyRect.bottom,
          inputTop: input.top,
          inputBottom: input.bottom,
          inputHeight: input.height,
          sticky: getComputedStyle(searchWrap).position,
          scrollTop: body.scrollTop,
          scrollHeight: body.scrollHeight,
          clientHeight: body.clientHeight,
          listHeight: document.querySelector("#lesson-pick-list").getBoundingClientRect().height,
          rows: document.querySelectorAll("#lesson-pick-list .learn-pick-row").length,
          focusCount: window.__focusCount,
          active: document.activeElement === document.querySelector("#lesson-pick-search")
        };
        document.documentElement.style.removeProperty("--app-vh");
        document.documentElement.style.removeProperty("--app-vtop");
        return state;
      })()`);
      ok(
        "the lesson editor follows the keyboard-shrunk visual viewport",
        Math.abs(editorKeyboardHeight - 380) <= 1 && Math.abs(keyboardFit.panelHeight - 380) <= 1,
        JSON.stringify({ before: editorKeyboardHeight, after: keyboardFit.panelHeight })
      );
      ok(
        "focusing search lifts it above the keyboard and keeps it sticky",
        keyboardFit.sticky === "sticky" && keyboardFit.inputHeight > 0 && keyboardFit.inputTop >= keyboardFit.bodyTop - 1 && keyboardFit.inputBottom <= keyboardFit.panelTop + 380 && keyboardFit.inputTop - keyboardFit.bodyTop <= 32,
        JSON.stringify(keyboardFit)
      );
      await page.evalPage("document.querySelector('#sheet-lesson [data-sheet-close]').click(); true");
      await page.waitFor("document.querySelector('#sheet-lesson').hidden", 3000, "keyboard editor closes");

      const duplicate = await page.evalPage(`(() => {
        const phrase = window.ATLAS_APP.t("teach.students");
        const text = document.querySelector("#teach-dash").textContent;
        let count = 0;
        let index = 0;
        while ((index = text.indexOf(phrase, index)) >= 0) {
          count += 1;
          index += phrase.length;
        }
        return { phrase, count };
      })()`);
      ok("the Class page does not repeat the students note", duplicate.count <= 1, duplicate.count + " occurrence(s) of " + JSON.stringify(duplicate.phrase));

      await page.setViewport(320, 900);
      await ws.cmd("Page.navigate", { url: base + "/learn?seeded=1" });
      await page.waitFor("!!window.ATLAS_APP && !document.querySelector('#view-learn').hidden", 10000, "Learn view opens");
      const longDate = await page.evalPage(`(() => {
        const el = document.querySelector("#learn-date");
        el.textContent = "MIÉRCOLES, 30 DE SEPTIEMBRE";
        const doc = document.documentElement;
        const rect = el.getBoundingClientRect();
        return {
          scrollWidth: doc.scrollWidth,
          clientWidth: doc.clientWidth,
          inner: window.innerWidth,
          width: rect.width,
          right: rect.right,
          elScroll: el.scrollWidth,
          elClient: el.clientWidth
        };
      })()`);
      ok(
        "a long date fits or wraps at 320 px",
        (longDate.scrollWidth === longDate.clientWidth) || (longDate.width > 0 && longDate.elScroll <= longDate.elClient + 1 && longDate.right <= longDate.inner + 1),
        longDate.scrollWidth + " vs " + longDate.clientWidth + " · date " + Math.round(longDate.elScroll) + "/" + Math.round(longDate.elClient)
      );

      const cleanup = await page.evalPage(`(() => {
        const key = ${JSON.stringify(learnKey)};
        const original = ${JSON.stringify(seed.original)};
        const store = window.ATLAS_LEARN.getStore();
        delete store.lessons["ui-seed-a"];
        delete store.lessons["ui-seed-b"];
        if (original === null) localStorage.removeItem(key);
        else localStorage.setItem(key, original);
        return {
          lessons: Object.keys(store.lessons || {}),
          restored: localStorage.getItem(key) === original
        };
      })()`);
      ok("seeded Class lessons are cleaned up", cleanup.restored && cleanup.lessons.indexOf("ui-seed-a") < 0 && cleanup.lessons.indexOf("ui-seed-b") < 0, cleanup.lessons.join(", ") || "empty");

      /* 7b. Create a class on a phone: group name, note and immediate share. */
      group("Class creation");
      await page.setViewport(320, 844);
      await ws.cmd("Page.navigate", { url: base + "/teach?create=1" });
      await page.waitFor("!!window.ATLAS_APP && !document.querySelector('#view-teach').hidden", 10000, "Class view loads for creation");
      const shareStub = await page.evalPage(`(() => {
        window.__shared = null;
        try {
          Object.defineProperty(navigator, "share", {
            configurable: true,
            value: (data) => {
              window.__shared = data;
              return Promise.resolve();
            }
          });
          return typeof navigator.share === "function";
        } catch (_) {
          return false;
        }
      })()`);
      await page.evalPage("document.querySelector('[data-learn-teach]').click(); true");
      await page.waitFor("!document.querySelector('#sheet-lesson').hidden", 3000, "lesson editor opens for creation");
      const fields = await page.evalPage(`(() => ({
        title: Boolean(document.querySelector('#lesson-title-input')),
        teacher: Boolean(document.querySelector('#lesson-teacher-input')),
        date: Boolean(document.querySelector('#lesson-date-input')),
        note: Boolean(document.querySelector('#lesson-note-input'))
      }))()`);
      ok("lesson editor asks for a class/group name", fields.title, JSON.stringify(fields));
      ok("lesson editor asks for a note", fields.note, JSON.stringify(fields));
      await page.evalPage(`(() => {
        const set = (selector, value) => {
          const el = document.querySelector(selector);
          el.value = value;
          el.dispatchEvent(new Event('input', { bubbles: true }));
        };
        set('#lesson-title-input', '3C');
        set('#lesson-teacher-input', 'Dojo Atlas');
        set('#lesson-note-input', 'Entrada y salida.');
        return true;
      })()`);
      await page.evalPage("document.querySelector('[data-learn-pick]').click(); true");
      await page.evalPage("document.querySelector('[data-learn-lesson-confirm]').click(); true");
      await page.waitFor("document.querySelector('#sheet-lesson').hidden", 3000, "lesson editor closes after creation");
      await page.waitFor("document.querySelector('.teach-lesson-text b')?.innerText.indexOf('3C') >= 0", 3000, "created class appears in the list");
      const created = await page.evalPage(`(() => {
        const store = window.ATLAS_LEARN.getStore();
        const lesson = Object.keys(store.lessons || {})
          .map((id) => store.lessons[id])
          .find((item) => item.title === '3C') || null;
        return {
          lesson: lesson ? {
            title: lesson.title,
            teacher: lesson.teacher,
            note: lesson.note,
            techniques: (lesson.techIds || []).length
          } : null,
          shared: window.__shared ? {
            title: window.__shared.title,
            text: window.__shared.text,
            url: window.__shared.url
          } : null,
          label: document.querySelector('.teach-lesson-text b')?.innerText || ""
        };
      })()`);
      ok("a class is saved with its group name and note", Boolean(created.lesson && created.lesson.title === "3C" && created.lesson.teacher === "Dojo Atlas" && created.lesson.note === "Entrada y salida." && created.lesson.techniques === 1), JSON.stringify(created.lesson));
      ok("the Class list shows the group name", /3C/.test(created.label), created.label);
      if (shareStub) {
        ok("creating a class on a phone opens the share sheet", Boolean(created.shared && /3C/.test(created.shared.title || "")), JSON.stringify(created.shared));
        ok("the shared message carries the class details", Boolean(created.shared && /3C/.test(created.shared.text) && /Dojo Atlas/.test(created.shared.text) && /Entrada y salida/.test(created.shared.text) && /técnica/.test(created.shared.text)), created.shared && created.shared.text);
      } else {
        skip("creating a class on a phone opens the share sheet", "navigator.share cannot be stubbed");
        skip("the shared message carries the class details", "navigator.share cannot be stubbed");
      }
      await page.evalPage("window.alert = function () { return true; }; true");
      const clipStub = await page.evalPage(`(() => {
        window.__copied = null;
        try {
          const clipboard = navigator.clipboard || {};
          Object.defineProperty(clipboard, "writeText", {
            configurable: true,
            value: (text) => {
              window.__copied = text;
              return Promise.resolve();
            }
          });
          Object.defineProperty(navigator, "clipboard", {
            configurable: true,
            value: clipboard
          });
          return true;
        } catch (_) {
          return false;
        }
      })()`);
      await page.evalPage("document.querySelector('[data-learn-lesson-view]').click(); true");
      await page.waitFor("!document.querySelector('#sheet-lesson-view').hidden", 3000, "lesson view opens for copy");
      await page.evalPage("document.querySelector('[data-learn-lesson-copy]').click(); true");
      await page.waitFor("window.__copied && window.__copied.indexOf('3C') >= 0", 3000, "copy message runs");
      const copied = await page.evalPage("window.__copied || ''");
      if (clipStub) {
        ok("copy message uses the app language", /técnicas/.test(copied), copied);
        ok("copy message carries the details and the link", /3C/.test(copied) && /Dojo Atlas/.test(copied) && /Entrada y salida\./.test(copied) && /https?:\/\//.test(copied), copied);
      } else {
        skip("copy message uses the app language", "clipboard cannot be stubbed");
        skip("copy message carries the details and the link", "clipboard cannot be stubbed");
      }
      await page.evalPage("document.querySelector('#sheet-lesson-view [data-sheet-close]').click(); true");
      await page.waitFor("document.querySelector('#sheet-lesson-view').hidden", 3000, "lesson view closes");
      const createdCleanup = await page.evalPage(`(() => {
        const store = window.ATLAS_LEARN.getStore();
        Object.keys(store.lessons || {}).forEach((id) => {
          if (store.lessons[id] && store.lessons[id].title === '3C') delete store.lessons[id];
        });
        store.settings.lessonSource = "app";
        store.settings.lessonIds = [];
        localStorage.setItem("jj_atlas_learn_v1", JSON.stringify(store));
        return Object.keys(store.lessons || {}).filter((id) => store.lessons[id] && store.lessons[id].title === '3C');
      })()`);
      ok("the created class is cleaned up", createdCleanup.length === 0, JSON.stringify(createdCleanup));

      /* 8. Imported lesson: preview, study list, progress, completion. */
      group("Imported lesson");
      const flowStore = await page.evalPage(`localStorage.getItem("jj_atlas_learn_v1")`);
      await page.setViewport(320, 844);
      await ws.cmd("Page.navigate", { url: base + "/learn?flow=1" });
      await page.waitFor("!!window.ATLAS_LEARN", 10000, "app ready for import");
      const lessonCode = await page.evalPage(`ATLAS_LEARN.encodeLesson({
        title: "3C",
        date: "2026-12-15",
        teacher: "Dojo Atlas",
        techIds: ["kihon.ritsu-rei", "nage.o-soto-gari", "osae.kesa-gatame"],
        note: "Repasad la entrada y la salida."
      })`);
      await ws.cmd("Page.navigate", { url: base + "/learn?flow=2&l=" + lessonCode });
      await page.waitFor("!document.querySelector('#sheet-lesson-import').hidden", 5000, "import preview opens");
      await page.evalPage("document.querySelector('#sheet-lesson-import .sheet-panel').getAnimations().forEach((a) => a.finish()); true");
      const importFit = await page.evalPage(`(() => {
        const doc = document.documentElement;
        const inner = window.innerWidth;
        const panel = document.querySelector("#sheet-lesson-import .sheet-panel");
        const panelRect = panel.getBoundingClientRect();
        const rows = Array.from(document.querySelectorAll("#lesson-import-body .learn-pick-row")).map((row) => {
          const rect = row.getBoundingClientRect();
          return { left: rect.left, right: rect.right, width: rect.width, scrollWidth: row.scrollWidth, clientWidth: row.clientWidth };
        });
        const eyes = Array.from(document.querySelectorAll("#lesson-import-body [data-learn-open-tech]")).map((button) => {
          const rect = button.getBoundingClientRect();
          return { left: rect.left, right: rect.right, width: rect.width };
        });
        const names = Array.from(document.querySelectorAll("#lesson-import-body .learn-pick-text b")).map((node) => ({ scrollWidth: node.scrollWidth, clientWidth: node.clientWidth }));
        return {
          scrollWidth: doc.scrollWidth,
          clientWidth: doc.clientWidth,
          inner,
          panel: { left: panelRect.left, right: panelRect.right, width: panelRect.width },
          rows,
          eyes,
          names
        };
      })()`);
      ok("import sheet has no horizontal overflow at 320 px", importFit.scrollWidth === importFit.clientWidth, importFit.scrollWidth + " vs " + importFit.clientWidth);
      ok("import sheet panel fits at 320 px", importFit.panel.left >= -1 && importFit.panel.right <= importFit.inner + 1 && importFit.panel.width <= importFit.inner + 1, JSON.stringify(importFit.panel));
      ok("every import row fits at 320 px", importFit.rows.length === 3 && importFit.rows.every((row) => row.width > 0 && row.left >= -1 && row.right <= importFit.inner + 1), JSON.stringify(importFit.rows.map((row) => Math.round(row.right))));
      ok("the eye buttons stay on screen at 320 px", importFit.eyes.length === 3 && importFit.eyes.every((eye) => eye.width > 0 && eye.left >= -1 && eye.right <= importFit.inner + 1), JSON.stringify(importFit.eyes.map((eye) => Math.round(eye.right))));
      ok("technique names wrap instead of clipping at 320 px", importFit.names.length === 3 && importFit.names.every((name) => name.scrollWidth <= name.clientWidth + 1), JSON.stringify(importFit.names));
      const preview = await page.evalPage(`(() => ({
        note: document.querySelector('#lesson-import-body .learn-import-teacher-note')?.innerText || "",
        heading: document.querySelector('#lesson-import-body .learn-import-title')?.innerText || "",
        meta: document.querySelector('#lesson-import-body .learn-sheet-note')?.innerText || "",
        buttons: Array.from(document.querySelectorAll('#lesson-import-body .learn-import-actions button')).map((b) => b.innerText),
        rows: document.querySelectorAll('#lesson-import-body [data-import-known]').length,
        selected: document.querySelectorAll('#lesson-import-body [data-import-known][aria-pressed="true"]').length,
        hint: document.querySelector('#lesson-import-body .learn-import-known-head')?.innerText || ""
      }))()`);
      ok("import preview shows the teacher note", /entrada y la salida/.test(preview.note), preview.note);
      ok("import preview title shows the class group", /3C/.test(preview.heading), preview.heading);
      ok("import preview shows date, teacher and count", /15/.test(preview.meta) && /Dojo Atlas/.test(preview.meta) && /3 técnicas/.test(preview.meta), preview.meta);
      ok("import preview shows every technique", preview.rows === 3, String(preview.rows));
      ok("import preview starts with no techniques assumed known", preview.selected === 0, String(preview.selected));
      ok("import preview leads with Add and study", /estudiar/i.test(preview.buttons[0] || ""), preview.buttons.join(" / "));
      ok("import preview asks which techniques are already known", /sabes/i.test(preview.hint), preview.hint);

      await page.evalPage("document.querySelector('[data-import-known]').click(); true");
      const knownPreview = await page.evalPage(`(() => ({
        summary: document.querySelector('[data-import-known-summary]')?.innerText || "",
        pressed: document.querySelector('[data-import-known]')?.getAttribute('aria-pressed'),
        modal: !document.querySelector('#modal').hidden
      }))()`);
      ok("known techniques are counted separately", /1 ya sabidas/.test(knownPreview.summary) && /2 por estudiar/.test(knownPreview.summary), knownPreview.summary);
      ok("a known technique is pressed", knownPreview.pressed === "true", String(knownPreview.pressed));
      ok("selecting a known technique does not open the card", !knownPreview.modal, String(knownPreview.modal));
      ok("Add only stays available while there are new techniques", !(await page.evalPage("document.querySelector('[data-learn-import-add]')?.hidden === true")), "hidden");

      await page.evalPage(`(() => {
        Array.from(document.querySelectorAll('#lesson-import-body [data-import-known][aria-pressed="false"]')).forEach((row) => row.click());
        return true;
      })()`);
      const allKnown = await page.evalPage(`(() => ({
        primary: document.querySelector('[data-learn-import-study]')?.innerText || "",
        addHidden: document.querySelector('[data-learn-import-add]')?.hidden === true,
        summary: document.querySelector('[data-import-known-summary]')?.innerText || ""
      }))()`);
      ok("an all-known class offers one add action", /añadir clase/i.test(allKnown.primary) && allKnown.addHidden, JSON.stringify(allKnown));
      await page.evalPage(`(() => {
        Array.from(document.querySelectorAll('#lesson-import-body [data-import-known][aria-pressed="true"]')).slice(1).forEach((row) => row.click());
        return true;
      })()`);

      await page.evalPage("document.querySelector('[data-learn-import-study]').click(); true");
      await page.waitFor("!document.querySelector('#sheet-class-study').hidden", 3000, "class study sheet opens");
      await page.evalPage("document.querySelector('#sheet-class-study .sheet-panel').getAnimations().forEach((a) => a.finish()); true");
      const importedLesson = await page.evalPage(`(() => {
        const store = window.ATLAS_LEARN.getStore();
        const lesson = Object.keys(store.lessons || {})
          .map((id) => store.lessons[id])
          .find((item) => item.title === '3C') || null;
        return lesson ? { title: lesson.title, note: lesson.note } : null;
      })()`);
      ok("importing keeps the class name and note", Boolean(importedLesson && importedLesson.title === "3C" && /entrada y la salida/.test(importedLesson.note)), JSON.stringify(importedLesson));
      const studyFit = await page.evalPage(`(() => {
        const inner = window.innerWidth;
        const rows = Array.from(document.querySelectorAll(".class-study-row")).map((row) => {
          const rect = row.getBoundingClientRect();
          return { left: rect.left, right: rect.right, width: rect.width };
        });
        const mains = Array.from(document.querySelectorAll(".class-study-main")).map((main) => ({
          scrollWidth: main.scrollWidth,
          clientWidth: main.clientWidth
        }));
        const eyes = Array.from(document.querySelectorAll("[data-class-study-open]")).map((button) => {
          const rect = button.getBoundingClientRect();
          return { left: rect.left, right: rect.right, width: rect.width };
        });
        return { inner, rows, mains, eyes };
      })()`);
      ok("class study rows fit at 320 px", studyFit.rows.length === 3 && studyFit.rows.every((row) => row.width > 0 && row.left >= -1 && row.right <= studyFit.inner + 1), JSON.stringify(studyFit.rows.map((row) => Math.round(row.right))));
      ok("class study eye buttons stay on screen at 320 px", studyFit.eyes.length === 3 && studyFit.eyes.every((eye) => eye.width > 0 && eye.left >= -1 && eye.right <= studyFit.inner + 1), JSON.stringify(studyFit.eyes.map((eye) => Math.round(eye.right))));
      ok("class study names do not clip at 320 px", studyFit.mains.length === 3 && studyFit.mains.every((main) => main.scrollWidth <= main.clientWidth + 1), JSON.stringify(studyFit.mains));
      const studyStart = await page.evalPage(`(() => ({
        rows: document.querySelectorAll('[data-class-study-tech]').length,
        openers: document.querySelectorAll('[data-class-study-open]').length,
        progress: document.querySelector('.learn-class-study-progress')?.innerText || "",
        panel: document.querySelector('.learn-class-panel')?.innerText || "",
        hint: document.querySelector('.learn-class-study-hint')?.innerText || ""
      }))()`);
      ok("class study lists the shared techniques", studyStart.rows === 3, String(studyStart.rows));
      ok("class study gives every row an eye to open the card", studyStart.openers === 3, String(studyStart.openers));
      ok("known techniques start studied", /1 de 3/.test(studyStart.progress), studyStart.progress);
      ok("class panel appears on Learn", /1 de 3/.test(studyStart.panel), studyStart.panel);
      ok("class study explains the tap and the eye", /ojo/i.test(studyStart.hint), studyStart.hint);

      await page.evalPage("document.querySelector('[data-class-study-tech][aria-pressed=\"false\"]').click(); true");
      const tapped = await page.evalPage(`(() => ({
        progress: document.querySelector('.learn-class-study-progress')?.innerText || "",
        modal: !document.querySelector('#modal').hidden
      }))()`);
      ok("tapping a class technique marks it studied", /2 de 3/.test(tapped.progress), tapped.progress);
      ok("tapping a class technique does not open the card", !tapped.modal, String(tapped.modal));

      await page.evalPage("document.querySelector('[data-class-study-open]').click(); true");
      await page.waitFor("!document.querySelector('#modal').hidden", 3000, "class eye opens the card");
      const eyeProgress = await page.evalPage("document.querySelector('.learn-class-study-progress')?.innerText || ''");
      ok("opening the card from the eye does not change progress", /2 de 3/.test(eyeProgress), eyeProgress);
      await page.evalPage("document.querySelector('.modal-close').click(); true");
      await page.waitFor("document.querySelector('#modal').hidden", 3000, "technique card closes");

      await page.evalPage("document.querySelector('[data-class-study-tech][aria-pressed=\"true\"]').click(); true");
      const unstudied = await page.evalPage("document.querySelector('.learn-class-study-progress')?.innerText || ''");
      ok("tapping a studied technique takes it back out", /1 de 3/.test(unstudied), unstudied);
      await page.evalPage("document.querySelector('[data-class-study-tech][aria-pressed=\"false\"]').click(); true");

      for (let i = 0; i < 5; i += 1) {
        const left = await page.evalPage("document.querySelectorAll('[data-class-study-tech][aria-pressed=\"false\"]').length");
        if (!left) break;
        await page.evalPage("document.querySelector('[data-class-study-tech][aria-pressed=\"false\"]').click(); true");
      }
      const complete = await page.evalPage("document.querySelector('.learn-class-study-progress')?.innerText || ''");
      ok("class reaches completion", /3 de 3/.test(complete), complete);
      await page.evalPage("document.querySelector('#sheet-class-study [data-sheet-close]').click(); true");
      await page.waitFor("document.querySelector('#sheet-class-study').hidden", 3000, "study sheet closes");
      const afterClass = await page.evalPage(`(() => ({
        notice: document.querySelector('.learn-notice')?.innerText || "",
        panel: Boolean(document.querySelector('.learn-class-panel')),
        start: Boolean(document.querySelector('[data-learn-start]'))
      }))()`);
      ok("completion returns to the app plan", afterClass.start && !afterClass.panel, JSON.stringify(afterClass));
      ok("completion is announced", /completada/i.test(afterClass.notice), afterClass.notice);
      await page.evalPage(`(() => {
        const key = "jj_atlas_learn_v1";
        const original = ${JSON.stringify(flowStore)};
        if (original === null) localStorage.removeItem(key);
        else localStorage.setItem(key, original);
        return true;
      })()`);

      /* 9. Share pages for a sample of techniques. */
      group("Share pages");
      const picked = sample(techniques, 10);
      for (const tech of picked) {
        const slug = shareSlug(tech);
        for (const suffix of ["/", "/en/"]) {
          const sharePath = "/t/" + slug + suffix;
          const response = await httpGet(port, sharePath);
          ok("share page " + sharePath + " returns 200", response.status === 200 && /text\/html/.test(response.type) && response.body.length > 0, "HTTP " + response.status);
        }
      }

      ok("the page raised no uncaught JavaScript errors", pageErrors.length === 0, pageErrors.slice(0, 2).join(" / "));
    }
  } finally {
    if (ws) ws.close();
    stopChrome(chrome);
    const gone = chrome ? await waitForGone(chrome.pid, 4000) : true;
    if (!gone && VERBOSE) console.log("      chrome did not exit before cleanup");
    try {
      server.closeAllConnections && server.closeAllConnections();
    } catch (_) {
      /* older Node */
    }
    server.close();
    await removeDir(userDataDir);
  }
}

/* ---------------- entry point ---------------- */

const startedAt = process.hrtime.bigint();
run()
  .then(() => finalise())
  .catch((error) => {
    failed += 1;
    failures.push("test run crashed — " + (error && error.stack ? error.stack.split("\n").slice(0, 3).join(" | ") : String(error)));
    console.error("\nFAIL  test run crashed — " + (error && error.message ? error.message : error));
    if (VERBOSE && error && error.stack) console.error(error.stack);
    finalise();
  });

function finalise() {
  const seconds = Number(process.hrtime.bigint() - startedAt) / 1e9;
  console.log("\n" + passed + " passed, " + failed + " failed" + (skipped ? ", " + skipped + " skipped" : "") + " (" + seconds.toFixed(1) + "s)");
  if (failures.length) {
    console.log("\nFailures:");
    failures.forEach((failure) => console.log("  - " + failure));
  }
  const code = failed ? 1 : 0;
  /* Exit once, after cleanup has run in the finally block. */
  process.exit(code);
}
