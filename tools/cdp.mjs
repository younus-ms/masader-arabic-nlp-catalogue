// Minimal Chrome DevTools Protocol driver (no dependencies): Node 22 has global WebSocket.
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";

const PORT = 9333 + (Number(process.env.CDP_OFFSET || 0));
const CHROME = "/usr/bin/google-chrome";

export async function launch() {
  const proc = spawn(CHROME, [
    "--headless=new", `--remote-debugging-port=${PORT}`, "--no-sandbox", "--disable-gpu",
    "--disable-dev-shm-usage", "--hide-scrollbars", "--force-device-scale-factor=1",
    `--user-data-dir=/tmp/cdp-profile-${PORT}`, "--window-size=1440,1000", "about:blank"
  ], { stdio: "ignore" });
  let info = null;
  for (let i = 0; i < 100; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      info = await r.json();
      break;
    } catch (e) { await new Promise(r => setTimeout(r, 150)); }
  }
  if (!info) throw new Error("chrome did not start");
  const ws = new WebSocket(info.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  const events = [];
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
    } else if (msg.method) events.push(msg);
  };
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
    const mid = ++id;
    pending.set(mid, { res, rej });
    ws.send(JSON.stringify({ id: mid, method, params, sessionId }));
    setTimeout(() => { if (pending.has(mid)) { pending.delete(mid); rej(new Error("timeout " + method)); } }, 120000);
  });
  return { proc, ws, send, events, port: PORT };
}

export async function newPage(b, url) {
  const { targetId } = await b.send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await b.send("Target.attachToTarget", { targetId, flatten: true });
  const page = {
    targetId, sessionId,
    send: (m, p) => b.send(m, p, sessionId),
    errors: [],
    async goto(u) {
      await page.send("Page.enable");
      await page.send("Runtime.enable");
      await page.send("Log.enable");
      const loaded = new Promise((res) => {
        const t = setInterval(() => {
          const hit = b.events.find(e => e.method === "Page.loadEventFired" && e.sessionId === sessionId);
          if (hit) { clearInterval(t); res(); }
        }, 60);
        setTimeout(() => { clearInterval(t); res(); }, 20000);
      });
      await page.send("Page.navigate", { url: u });
      await loaded;
    },
    async eval(expr, awaitPromise = true) {
      const r = await page.send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise, allowUnsafeEvalBlockedByCSP: true });
      if (r.exceptionDetails) throw new Error("eval: " + (r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text));
      return r.result.value;
    },
    async shot(path, opts = {}) {
      const m = await page.send("Page.getLayoutMetrics");
      const w = opts.width || 1440;
      const h = Math.min(opts.height || 1400, Math.ceil(m.cssContentSize.height));
      const r = await page.send("Page.captureScreenshot", {
        format: "png", captureBeyondViewport: true,
        clip: { x: 0, y: opts.y || 0, width: w, height: h, scale: 1 }
      });
      mkdirSync(path.replace(/\/[^/]+$/, ""), { recursive: true });
      writeFileSync(path, Buffer.from(r.data, "base64"));
      return { path, width: w, height: h, full: Math.ceil(m.cssContentSize.height) };
    },
    consoleErrors() {
      const out = [];
      for (const e of b.events) {
        if (e.sessionId !== sessionId) continue;
        if (e.method === "Runtime.exceptionThrown") out.push("exception: " + (e.params.exceptionDetails.exception?.description || e.params.exceptionDetails.text));
        if (e.method === "Log.entryAdded" && e.params.entry.level === "error") out.push("log: " + e.params.entry.text);
        if (e.method === "Runtime.consoleAPICalled" && e.params.type === "error") out.push("console: " + e.params.args.map(a => a.value ?? a.description).join(" "));
      }
      return out;
    }
  };
  return page;
}
