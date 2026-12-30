const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const docs = path.join(__dirname, "..", "docs");
const JOURS = require("../docs/situations.js");
const L = require("../docs/logique.js");

test("au moins 30 jours de 5 situations variées et uniques", () => {
  assert.ok(JOURS.length >= 30);
  const messages = new Set();
  JOURS.forEach((jour, i) => {
    assert.strictEqual(jour.length, 5, "jour " + (i + 1));
    const a = jour.filter((s) => s[4] === 1).length;
    assert.ok(a >= 1 && a <= 4, "mélange au jour " + (i + 1));
    jour.forEach((s) => {
      assert.strictEqual(s.length, 6);
      assert.ok([0, 1].includes(s[4]));
      assert.ok(s.every((v) => v !== ""));
      messages.add(s[3]);
    });
  });
  assert.strictEqual(messages.size, JOURS.length * 5);
});

test("aucun lien ou numéro réel dans les messages", () => {
  JOURS.flat().forEach((s) => {
    const m = s[3];
    assert.doesNotMatch(m, /https?:|www\./);
    (m.match(/\b[a-z0-9-]+\.(fr|com|net|org|io|info|eu)\b/gi) || []).forEach((d) => assert.fail("domaine " + d));
    (m.match(/\b0[1-9](?: \d\d){4}\b/g) || []).forEach((tel) => assert.match(tel, /^01 99 00 /));
  });
});

test("numéro du jour selon la date locale", () => {
  assert.strictEqual(L.numero(new Date(2026, 11, 30, 0, 1), "2026-12-30"), 1);
  assert.strictEqual(L.numero(new Date(2026, 11, 30, 23, 59), "2026-12-30"), 1);
  assert.strictEqual(L.numero(new Date(2027, 0, 1), "2026-12-30"), 3);
  assert.strictEqual(L.numero(new Date(2027, 2, 29, 0, 30), "2027-03-27"), 3);
  assert.strictEqual(L.numero(new Date(2020, 0, 1), "2026-12-30"), 1);
  assert.strictEqual(L.indexJour(31, 30), 0);
});

test("série, record et moyenne", () => {
  const p = [1, 1, 0, 1, 1];
  const jours = { 1: p, 2: p, 3: p, 5: p, 6: [1] };
  assert.strictEqual(L.serie(jours, 6), 1);
  assert.strictEqual(L.serie(jours, 7), 0);
  assert.strictEqual(L.serie(jours, 4), 3);
  assert.deepStrictEqual(L.stats(jours, 6), { joues: 4, serie: 1, meilleure: 3, moyenne: 4 });
});

test("le partage ne dévoile pas les réponses", () => {
  const t = L.texte(12, [1, 1, 0, 1, 1], 3);
  assert.match(t, /n°12 : 4\/5\n🟩🟩🟥🟩🟩\nSérie : 3 jours/);
  assert.doesNotMatch(t.split("\n").slice(1).join(" "), /vrai|arnaque/i);
});

test("sauvegarde abîmée ignorée", () => {
  for (const b of [null, "", "{", "[]", '{"jours":{"x":[1]}}', '{"jours":{"1":[7]}}']) assert.deepStrictEqual(L.nettoyer(b), {});
  assert.deepStrictEqual(L.nettoyer('{"jours":{"2":[1,0]}}'), { 2: [1, 0] });
});

test("page autonome : aucune ressource externe ni traceur", () => {
  const html = fs.readFileSync(path.join(docs, "index.html"), "utf8");
  assert.doesNotMatch(html, /<(script|link)[^>]+(src|href)="https?:/);
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(html, /<(form|input)\b/);
  const js = ["app.js", "telegram.js", "logique.js"].map((f) => fs.readFileSync(path.join(docs, f), "utf8")).join("");
  assert.doesNotMatch(js, /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|document\.cookie|innerHTML|initData/);
});
