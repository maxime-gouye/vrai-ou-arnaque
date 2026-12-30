const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const vm = require("node:vm");
const code = fs.readFileSync(__dirname + "/../docs/telegram.js", "utf8");

function charger(window, hash) {
  const ctx = { window, location: { hash }, URL, JSON };
  vm.createContext(ctx);
  vm.runInContext(code, ctx);
  return ctx.Telegram;
}

test("application Telegram : prêt, agrandi, liens ouverts dans Telegram", () => {
  const recu = [];
  const w = { TelegramWebviewProxy: { postEvent: (t, d) => recu.push([t, JSON.parse(d)]) } };
  w.parent = w;
  const tg = charger(w, "");
  assert.ok(tg.actif);
  assert.deepStrictEqual(recu.slice(0, 2).map((r) => r[0]), ["web_app_ready", "web_app_expand"]);
  assert.ok(tg.ouvrir("https://t.me/+abc"));
  assert.deepStrictEqual(recu.at(-1), ["web_app_open_tg_link", { path_full: "/+abc" }]);
});

test("Telegram Web : messages limités à web.telegram.org", () => {
  const recu = [];
  const w = { parent: { postMessage: (d, o) => recu.push([JSON.parse(d).eventType, o]) } };
  const tg = charger(w, "#tgWebAppData=x&tgWebAppVersion=8.0");
  assert.ok(tg.ouvrir("https://t.me/LeFuturPratique"));
  assert.ok(recu.every((r) => r[1] === "https://web.telegram.org"));
});

test("navigateur ordinaire : aucun message, liens normaux", () => {
  const w = {};
  w.parent = w;
  const tg = charger(w, "");
  assert.strictEqual(tg.actif, false);
  assert.strictEqual(tg.ouvrir("https://t.me/LeFuturPratique"), false);
  assert.strictEqual(charger(w, "#tgWebAppVersion=8.0").ouvrir("https://t.me/x"), false);
});
