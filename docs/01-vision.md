# 01 — Vision

## Qui
**SAYI Gloire** — Full-Stack Software Engineer (React · Node.js · TypeScript), spécialisé Telecom VAS & Mobile Money (ex-Huawei), basé à Brazzaville 🇨🇬, ouvert au remote.
Source : profil GitHub `SnackeyesD`.

## Concept : « SIGNAL »
Un ingénieur télécom qui construit des produits pour l'Afrique francophone. Le fil rouge visuel est **le signal** :
une onde qui part de Brazzaville et traverse l'écran. Toute la direction artistique découle de ça :

- **Loader** = recherche de réseau : barres de signal qui montent, compteur 0→100, coordonnées de Brazzaville.
- **Hero** = champ d'ondes (canvas) qui réagit au curseur ; le nom est la « fréquence » dominante.
- **Navigation / détails** = vocabulaire télécom : `ON AIR`, `LATENCY`, `UTC+1`, barres de signal vert/jaune/rouge (clin d'œil discret au drapeau congolais).
- **Projets** = « transmissions » : chaque projet a un poster génératif animé unique (pas de fausses captures d'écran).
- **Contact** = « Open channel ».

Pourquoi ce concept : les portfolios primés d'aujourd'hui (voir références) reposent sur **une idée unique** poussée jusque dans la navigation, pas sur un empilement d'effets.

## Cible
Recruteurs / équipes produit (remote) **et** clients freelance (fintech, edtech, marketplaces en Afrique). À confirmer.

## Ton
Direct, confiant, précis. Peu de mots, des phrases courtes. FR en priorité (EN prévu).

## Références (Awwwards, nominees nov.–déc. 2026)
Relevé par recherche web ; les détails techniques viennent des pages Awwwards de chaque site.

| Site | Ce qu'on retient |
|---|---|
| The Lonely Pixel | Concept unique (tout naît d'un pixel), transitions, typo, minimal |
| Andy Reff — A Portfolio You Can Play | Étude de cas = objet interactif, transition carte → cas, navigation inhabituelle |
| Serhii Rohachov | Index des projets avec preview au survol, transition vers le cas, vrais écrans |
| Amos Cimpean | Loader d'ouverture écrit, panneau qui restyle le site, micro-interactions |
| Andrés Salazar | Hero 3D, carrousel de sélection, galerie d'expériences |

Patterns retenus : concept-first · intro écrite · cas d'étude comme objet interactif · navigation non standard · base typographique sobre sous les effets.
Non vérifié (pages sans info) : palettes, curseurs, marquees — choix faits ici par jugement de design.

## Principes de design
1. Un seul accent, utilisé avec parcimonie.
2. La typographie fait 70 % du travail.
3. Chaque animation a une raison (hiérarchie, feedback, narration) — jamais décorative seule.
4. Performance : 60 fps, pas de layout thrash, `prefers-reduced-motion` respecté.
5. Accessible : contrastes AA, focus visibles, contenu lisible sans JS d'animation.
