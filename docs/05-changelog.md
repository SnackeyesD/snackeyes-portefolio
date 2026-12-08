# 05 — Changelog

## 2026-12-02 — v0.1 « SIGNAL » : première version complète
**Fait**
- Recherche d'inspiration Awwwards (5 portfolios nominés lus en détail) → concept « SIGNAL » défini (`01-vision.md`).
- Audit GitHub `SnackeyesD` : projets retenus, repos privés identifiés, règles de confidentialité (`04-content.md`).
- Projet Vite + React 19 + TypeScript initialisé à la racine ; Motion, Lenis, lottie-react, Fontsource installés.
- **Sections** : Loader « recherche de signal » · Hero (nom réactif au curseur + champ d'ondes canvas + Lottie « ON AIR ») · Marquee à skew lié au scroll · À propos (révélation mot à mot au scroll) · Travaux (liste, aperçu qui suit le curseur, transition partagée vers l'étude de cas) · Expertise (accordéon + Lottie) · Contact (section lime, bouton magnétique) · Footer.
- Détails : curseur custom à labels, barre de progression, grain, horloge Brazzaville, nav à effet de texte glissant, sections qui se chevauchent à coins arrondis.
- 2 animations Lottie originales générées par code.
- 5 posters SVG génératifs animés (un par projet).
- Corrections après revue visuelle : overlay piégé sous la nav (portail), couleurs UI sur fond lime (thème), tracking trop serré, ligatures `fi`.

**Vérifié** : build OK, lint OK, tests Chromium headless desktop + mobile sans erreur console (détails dans `03-architecture.md`).

**À faire (voir aussi TODO de `04-content.md`)**
- [ ] Contenu réel : email, LinkedIn, parcours daté, chiffres d'impact, validation des projets privés
- [ ] Vraies captures/vidéos de projets
- [ ] Version EN
- [ ] Optimiser le bundle (Lottie en lazy)
- [ ] Tests Safari/Firefox, tactile, a11y, Lighthouse
- [ ] Hero : composition à droite du nom (aujourd'hui occupée seulement par le champ d'ondes)
- [ ] Déploiement (Cloudflare Pages / Vercel) + domaine
- [ ] Meta OG image, sitemap/robots
