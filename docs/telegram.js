/* Pont Mini App minimal : aucun script tiers, et les données transmises par Telegram ne sont jamais lues. */
var Telegram = (function () {
  var natif = !!window.TelegramWebviewProxy || !!(window.external && "notify" in window.external);
  var dansTelegram = natif || /tgWebApp(Data|Version|Platform)=/.test(location.hash);
  function envoyer(type, donnees) {
    if (!dansTelegram) return false;
    try {
      if (window.TelegramWebviewProxy) window.TelegramWebviewProxy.postEvent(type, JSON.stringify(donnees || ""));
      else if (window.external && "notify" in window.external) window.external.notify(JSON.stringify({ eventType: type, eventData: donnees || "" }));
      else if (window.parent !== window) window.parent.postMessage(JSON.stringify({ eventType: type, eventData: donnees || "" }), "https://web.telegram.org");
      else return false;
      return true;
    } catch (e) { return false; }
  }
  envoyer("web_app_ready");
  envoyer("web_app_expand");
  envoyer("web_app_set_header_color", { color: "#0c0f16" });
  envoyer("web_app_set_background_color", { color: "#0c0f16" });
  return {
    actif: dansTelegram,
    /* Ouvre un lien t.me sans quitter Telegram. */
    ouvrir: function (url) {
      var u = new URL(url);
      if (!dansTelegram || u.hostname !== "t.me") return false;
      /* false : le lien s'ouvre normalement. */
      return envoyer("web_app_open_tg_link", { path_full: u.pathname + u.search });
    }
  };
})();
