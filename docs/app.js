(function () {
  "use strict";
  var CLE = "vrai-ou-arnaque.v1";
  var SUPPORTS = { sms: "SMS", mail: "E-mail", appel: "Appel", notif: "Notification", message: "Messagerie", "réseau social": "Réseau social", "page web": "Page web", rue: "Dans la vraie vie" };
  var scene = document.getElementById("scene");
  var annonce = document.getElementById("annonce");
  var n, situations, jours, stockageOk = true, minuterie = null;

  function lire() {
    try { return Logique.nettoyer(localStorage.getItem(CLE)); }
    catch (e) { stockageOk = false; return {}; }
  }
  function ecrire() {
    try { localStorage.setItem(CLE, JSON.stringify({ jours: jours })); }
    catch (e) { stockageOk = false; }
  }

  function el(tag, attrs, enfants) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "texte") e.textContent = attrs[k];
      else if (k === "clic") e.addEventListener("click", attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    (enfants || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function vider() {
    if (minuterie) { clearInterval(minuterie); minuterie = null; }
    scene.textContent = "";
  }
  function focaliser(e) {
    e.setAttribute("tabindex", "-1");
    e.focus({ preventScroll: true });
    e.scrollIntoView({ block: "nearest" });
  }
  function dire(t) {
    annonce.textContent = "";
    setTimeout(function () { annonce.textContent = t; }, 50);
  }
  function partie() { return jours[n] || []; }

  function majSerie() {
    var s = Logique.serie(jours, n), badge = document.getElementById("serie");
    badge.hidden = s < 1;
    badge.textContent = "Série : " + s + (s > 1 ? " jours" : " jour");
  }

  function progression(courant) {
    var p = partie();
    return el("ol", { "class": "progres", "aria-label": "Progression" }, situations.map(function (_, i) {
      var etat = i < p.length ? (p[i] ? "juste" : "faux") : i === courant ? "courant" : "avenir";
      var libelle = { juste: "réussie", faux: "ratée", courant: "en cours", avenir: "à venir" }[etat];
      var li = el("li", { "class": etat }, [el("span", { "class": "cache", texte: "Situation " + (i + 1) + " : " + libelle })]);
      if (i === courant) li.setAttribute("aria-current", "step");
      return li;
    }));
  }

  function carte(s) {
    return el("article", { "class": "carte support-" + s[0].replace(/[^a-z]+/g, "-") }, [
      el("p", { "class": "support", texte: SUPPORTS[s[0]] }),
      el("p", { "class": "expediteur", texte: s[1] }),
      el("p", { "class": "contexte", texte: s[2] }),
      el("blockquote", {}, [el("p", { texte: s[3] })])
    ]);
  }

  function question(i, deplacerFocus) {
    vider();
    var s = situations[i];
    var titre = el("h2", { "class": "compteur", texte: "Situation " + (i + 1) + " sur 5" });
    var zone = el("div", { "class": "choix", role: "group", "aria-label": "Ton verdict" }, [
      el("button", { type: "button", "class": "vrai", texte: "Vrai", clic: function () { repondre(i, 0); } }),
      el("button", { type: "button", "class": "arnaque", texte: "Arnaque", clic: function () { repondre(i, 1); } })
    ]);
    scene.append(progression(i), titre, carte(s), zone);
    if (deplacerFocus) focaliser(titre);
  }

  function repondre(i, choix) {
    if (partie().length !== i) return;
    var s = situations[i], juste = choix === s[4] ? 1 : 0;
    jours[n] = partie().concat(juste);
    ecrire();
    scene.querySelector(".progres").replaceWith(progression(-1));
    var verdict = el("h3", { texte: (juste ? "Bien vu. " : "Raté. ") + (s[4] ? "C'était une arnaque." : "Ce message était normal.") });
    var bloc = el("div", { "class": "correction " + (juste ? "juste" : "faux") }, [
      verdict,
      el("p", { texte: s[5] }),
      el("button", { type: "button", "class": "principal", texte: i < 4 ? "Situation suivante" : "Voir mon score", clic: function () { if (i < 4) question(i + 1, true); else bilan(true); } })
    ]);
    scene.querySelector(".choix").replaceWith(bloc);
    focaliser(verdict);
  }

  function copier(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).catch(function () { return copieAncienne(t); });
    return copieAncienne(t);
  }
  function copieAncienne(t) {
    var z = el("textarea", { readonly: "", "class": "cache", "aria-hidden": "true" });
    z.value = t;
    document.body.appendChild(z);
    z.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    z.remove();
    return ok ? Promise.resolve() : Promise.reject(new Error("copie refusée"));
  }

  function lienTelegram(url, attrs) {
    attrs.href = url;
    attrs.rel = "noopener noreferrer";
    attrs.target = "_blank";
    attrs.clic = function (ev) { if (Telegram.ouvrir(url)) ev.preventDefault(); };
    return el("a", attrs);
  }

  function partage(p, serie) {
    var texte = Logique.texte(n, p, serie);
    var complet = texte + "\n" + CONFIG.partage;
    var etat = el("p", { "class": "etat", role: "status" });
    var secours = el("textarea", { "class": "secours", readonly: "", rows: "5", "aria-label": "Résultat à copier", hidden: "" });
    secours.value = complet;
    var boutons = [];
    if (navigator.share && !Telegram.actif) {
      boutons.push(el("button", { type: "button", "class": "principal", texte: "Partager mon score", clic: function () {
        navigator.share({ text: complet }).catch(function (e) { if (e.name !== "AbortError") etat.textContent = "Partage impossible ici. Utilise « Copier »."; });
      } }));
    }
    boutons.push(lienTelegram("https://t.me/share/url?url=" + encodeURIComponent(CONFIG.partage) + "&text=" + encodeURIComponent(texte),
      { "class": "bouton" + (boutons.length ? "" : " principal"), texte: "Envoyer sur Telegram" }));
    boutons.push(el("button", { type: "button", "class": "bouton", texte: "Copier", clic: function () {
      copier(complet).then(function () { etat.textContent = "Résultat copié. Colle-le où tu veux."; }, function () {
        secours.hidden = false;
        secours.select();
        etat.textContent = "Sélectionne le texte ci-dessous pour le copier.";
      });
    } }));
    return el("div", { "class": "partage" }, [
      el("p", { "class": "grille", role: "img", "aria-label": p.map(function (x, i) { return "situation " + (i + 1) + (x ? " réussie" : " ratée"); }).join(", "), texte: Logique.grille(p) }),
      el("div", { "class": "actions" }, boutons), etat, secours
    ]);
  }

  function compteARebours() {
    var e = el("p", { "class": "rebours" });
    function maj() {
      if (Logique.numero(new Date(), CONFIG.debut) !== n) { demarrer(); return; }
      var m = new Date(), minuit = new Date(m.getFullYear(), m.getMonth(), m.getDate() + 1);
      var min = Math.ceil((minuit - m) / 60000);
      e.textContent = "Prochain jeu dans " + Math.floor(min / 60) + " h " + String(min % 60).padStart(2, "0");
    }
    maj();
    minuterie = setInterval(maj, 30000);
    return e;
  }

  function bilan(deplacerFocus) {
    vider();
    majSerie();
    var p = partie(), st = Logique.stats(jours, n), sc = Logique.score(p);
    var mots = ["Ça arrive à tout le monde.", "Les pièges étaient bien faits.", "Encore quelques réflexes à prendre.", "Pas mal du tout.", "Très bon flair.", "Sans faute !"];
    var titre = el("h2", { "class": "score" }, [el("strong", { texte: sc + "/5" }), el("span", { texte: mots[sc] })]);
    function stat(v, l) { return el("div", {}, [el("dt", { texte: l }), el("dd", { texte: String(v) })]); }
    var revue = el("details", { "class": "revue" }, [el("summary", { texte: "Revoir les 5 situations" })].concat(situations.map(function (s, i) {
      return el("section", {}, [
        el("h3", { texte: (i + 1) + ". " + (s[4] ? "Arnaque" : "Vrai") + " · " + (p[i] ? "réussie" : "ratée") }),
        carte(s), el("p", { texte: s[5] })
      ]);
    })));
    scene.append(
      titre,
      partage(p, st.serie),
      el("aside", { "class": "canal" }, [
        el("h3", { texte: "Le Futur Pratique" }),
        el("p", { texte: "Des découvertes numériques utiles, vérifiées, en français. Le canal Telegram derrière ce jeu." }),
        lienTelegram(CONFIG.canal, { "class": "bouton", texte: "Voir le canal" })
      ]),
      el("dl", { "class": "stats" }, [stat(st.serie, "Série"), stat(st.meilleure, "Record"), stat(st.joues, "Jours joués"), stat(st.moyenne.toFixed(1).replace(".", ","), "Moyenne")]),
      compteARebours(),
      revue,
      el("details", { "class": "aide" }, [
        el("summary", { texte: "Un doute sur un vrai message ?" }),
        el("ul", {}, [
          "Ne clique pas, ne rappelle pas : passe par l'appli, le site ou le numéro que tu connais déjà.",
          "SMS indésirable : transfère-le au 33700.",
          "Arnaque subie ou doute sérieux : 17cyber.gouv.fr.",
          "Carte bancaire communiquée : fais opposition tout de suite auprès de ta banque."
        ].map(function (t) { return el("li", { texte: t }); }))
      ])
    );
    if (!stockageOk) scene.prepend(el("p", { "class": "etat", texte: "Ton navigateur bloque la sauvegarde : la série ne sera pas conservée." }));
    if (deplacerFocus) { focaliser(titre); dire(sc + " sur 5"); }
  }

  function demarrer() {
    n = Logique.numero(new Date(), CONFIG.debut);
    situations = JOURS[Logique.indexJour(n, JOURS.length)];
    jours = lire();
    document.getElementById("numero").textContent = "n°" + n;
    majSerie();
    if (Logique.complet(jours[n])) bilan(false);
    else question(partie().length, false);
  }

  document.getElementById("effacer").addEventListener("click", function () {
    if (!window.confirm("Effacer ta série et tes scores sur cet appareil ?")) return;
    try { localStorage.removeItem(CLE); } catch (e) { stockageOk = false; }
    demarrer();
    dire("Données effacées.");
  });
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && Logique.numero(new Date(), CONFIG.debut) !== n) demarrer();
  });
  demarrer();
})();
