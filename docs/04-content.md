# 04 — Contenu

## Règle de confidentialité (important)
La majorité des repos sont **privés**. Le site n'expose que : nom du produit, pitch, rôle, stack **générale**. Jamais de code, clés, URLs internes, données clients.
**À valider par SAYI Gloire** avant mise en ligne : quels projets privés peuvent être montrés publiquement.

Exclu par défaut : `TCONNECTOR-v3-BAYO` (probable travail employeur), `training`, `factura-test`, forks de templates (`argon-*`, `tabler`, `soft-ui-*`).

## Projets mis en avant (source : READMEs/descriptions GitHub)
| # | Projet | Pitch | Stack (déclarée) | Visibilité repo |
|---|---|---|---|---|
| 01 | **EduTalent** (`talenter-app`) | SaaS qui transforme les données scolaires en opportunités pro pour les lycéens en Afrique | Node, Express, TS, Prisma, PostgreSQL, Redis, React, Tailwind, Docker | privé |
| 02 | **WifiSell** | Marketplace pour monétiser sa connexion WiFi auprès des passants, via app mobile | Node (Clean Architecture), Prisma, Redis, React + Vite, Zustand, Docker | privé |
| 03 | **Free QR Code** | SaaS de QR codes statiques/dynamiques avec suivi, déployé sur l'edge Cloudflare | React 19, TS, Hono, Workers, MongoDB Atlas, pnpm | **public** (démo live) |
| 04 | **ForgetPorn** | Bloqueur de contenu adulte Android, hors ligne, sans compte, VPN local DNS | React Native, Android, APK signé | binaires publics |
| 05 | **See The Future** | App desktop local-first « bring your own AI », simulations Monte Carlo, sandbox Pyodide | Tauri/Rust, TS, Python, Pyodide | public |
| 06 | **Get-Conseil** | Site corporate avec CMS headless pour un cabinet de conseil congolais | React 19, TypeScript, Material UI, React Router v7, Cloudflare Pages | en ligne (getcongo.com) |
| 07 | **Top Info** | Plateformes de facturation et de certification électronique SFEC | Node.js, Express, EJS, Python, FastAPI, PHP, Laravel, MySQL, SQLite, Oracle, Docker, API SFEC | privé (collaboration) |

## Parcours
- Telecom VAS & Mobile Money — ex-Huawei (source : bio GitHub). **Dates, postes, réalisations chiffrées : à fournir.**
- Collaboration **Top Info** (2026) — Project Manager, Architecte, Testeur & Reviewer sur les plateformes de facturation et de certification SFEC.
  - Affichée publiquement dans le portfolio : bloc « Collaborations » de la section À propos + badge « Collaboration » sur le projet 07 dans Travaux (données `collaboration` / `scope` dans `src/data/projects.ts`).

## CV téléchargeable
- `public/CV-SAYI-Gloire-FullStack-FR.pdf` / `.docx` (français, ATS-friendly, 2 pages)
- `public/CV-SAYI-Gloire-FullStack-EN.pdf` / `.docx` (anglais, ATS-friendly, 2 pages)
- Liens de téléchargement dans le Hero et la section Contact (`CvDownload`).

## TODO contenu (bloquant pour la v1 « finale »)
- [ ] Email de contact public à afficher (non fourni — ne pas utiliser l'email du compte sans accord)
- [ ] LinkedIn / autres liens
- [ ] Validation des projets privés à montrer
- [ ] Chiffres d'impact réels (utilisateurs, volumes, perfs) — rien n'est inventé dans la v0
- [ ] Parcours daté (Huawei, etc.)
- [ ] Captures d'écran / démos vidéo réelles pour remplacer/compléter les posters génératifs
- [x] CV PDF
- [ ] Nom de domaine
