/* Fonctions pures, partagées entre le jeu et les tests. */
var Logique = (function () {
  function utc(a, m, j) { return Date.UTC(a, m - 1, j) / 86400000; }
  /* Numéro du jeu selon la date locale du joueur. */
  function numero(date, debut) {
    var d = debut.split("-").map(Number);
    var n = utc(date.getFullYear(), date.getMonth() + 1, date.getDate()) - utc(d[0], d[1], d[2]) + 1;
    return Math.max(1, n);
  }
  function indexJour(n, total) { return (n - 1) % total; }
  function complet(partie) { return Array.isArray(partie) && partie.length === 5; }
  /* Jours consécutifs terminés ; la série tient tant que la veille a été jouée. */
  function serie(jours, n) {
    var i = complet(jours[n]) ? n : n - 1, s = 0;
    while (i > 0 && complet(jours[i])) { s++; i--; }
    return s;
  }
  function stats(jours, n) {
    var nums = Object.keys(jours).map(Number).filter(function (k) { return complet(jours[k]); }).sort(function (a, b) { return a - b; });
    var meilleure = 0, cours = 0, prec = null, total = 0;
    nums.forEach(function (k) {
      cours = prec === k - 1 ? cours + 1 : 1;
      prec = k;
      meilleure = Math.max(meilleure, cours);
      total += score(jours[k]);
    });
    return { joues: nums.length, serie: serie(jours, n), meilleure: meilleure, moyenne: nums.length ? total / nums.length : 0 };
  }
  function score(partie) { return partie.filter(function (x) { return x === 1; }).length; }
  function grille(partie) { return partie.map(function (x) { return x ? "🟩" : "🟥"; }).join(""); }
  /* Le texte dit seulement où le joueur a vu juste, jamais les réponses. */
  function texte(n, partie, s) {
    return "Vrai ou arnaque ? n°" + n + " : " + score(partie) + "/5\n" + grille(partie) +
      (s > 1 ? "\nSérie : " + s + " jours" : "") + "\nEt toi, tu te ferais avoir ?";
  }
  /* Lecture défensive de la sauvegarde locale. */
  function nettoyer(brut) {
    var out = {};
    try {
      var o = JSON.parse(brut);
      Object.keys(o.jours || {}).forEach(function (k) {
        var p = o.jours[k];
        if (/^\d+$/.test(k) && Array.isArray(p) && p.length <= 5 && p.every(function (x) { return x === 0 || x === 1; })) out[k] = p;
      });
    } catch (e) { /* sauvegarde absente ou illisible : on repart de zéro */ }
    return out;
  }
  return { numero: numero, indexJour: indexJour, complet: complet, serie: serie, stats: stats, score: score, grille: grille, texte: texte, nettoyer: nettoyer };
})();
if (typeof module !== "undefined") module.exports = Logique;
