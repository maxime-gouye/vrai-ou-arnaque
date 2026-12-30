# Vrai ou arnaque ?

Jeu quotidien du canal Telegram [Le Futur Pratique](https://t.me/LeFuturPratique) : cinq situations fictives, vrai message ou arnaque.

Page statique autonome (`docs/`), sans dépendance, compte ni traceur. Les scores restent dans le stockage local du navigateur.

- Tests : `node --test tests/*.test.js`
- Essai local : `python3 -m http.server 8765 --directory docs`
- Réglages (lien du canal, adresse partagée) : `docs/config.js`
- Contenu : `docs/situations.js` (30 jours, puis le cycle recommence)
- Images : `python3 tools/images.py`
