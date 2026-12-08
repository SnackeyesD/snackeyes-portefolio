# 03 — Architecture

## Stack
| Rôle | Choix | Pourquoi |
|---|---|---|
| Build / dev | **Vite 8** + React 19 + TypeScript | Demandé ; HMR instantané |
| Animation UI | **Motion** (`motion/react`) | layout/shared transitions (`layoutId`), scroll-linked, springs, gestures |
| Smooth scroll | **Lenis** | Inertie fluide, compatible `useScroll` de Motion |
| Micro-illustrations | **lottie-react v3** (`LottieSvg`) | Lottie SVG-only (plus léger que le build complet) |
| Visuel signature | **Canvas 2D** maison (`SignalField`) | Contrôle total, zéro dépendance WebGL |
| Styles | CSS pur + variables (`src/styles.css`) | Design system lisible, pas de runtime |
| Polices | Fontsource (auto-hébergées) | Pas de requête Google Fonts, RGPD-friendly |
| Lint | oxlint | Fourni par le template |

> Note API : `lottie-react` v3 a changé d'API — import **nommé** `{ Lottie, LottieSvg }` et prop `src` (et non `animationData`).

## Arborescence
```
docs/                      documentation (ce dossier)
public/favicon.svg         favicon : 3 barres de signal vert/jaune/lime
src/
  main.tsx                 entrée, import des polices + styles
  App.tsx                  loader → sections, init Lenis / thème
  styles.css               tokens + tous les styles
  data/projects.ts         projets, expertise, mots du marquee (source unique du contenu)
  lib/
    lenis.ts               init/destroy, lockScroll, scrollToId
    lottieData.ts          générateurs de JSON Lottie (pulse, bars) — 100 % originaux
    theme.ts               thème dark/light de l'UI fixe selon la section sous la nav
  hooks/useClock.ts        heure de Brazzaville (UTC+1)
  components/
    Loader, Cursor, Nav, Hero, SignalField, Marquee, About,
    Work (+ aperçu curseur), CaseStudy (overlay), Poster (SVG génératif),
    Services (accordéon + Lottie), Contact (+ footer), Magnetic, SignalBars
```

## Décisions techniques notables
- **Transition carte → cas d'étude** : l'aperçu qui suit le curseur et le visuel de l'overlay partagent le même `layoutId` (`poster-<id>`) dans un `LayoutGroup` ; Motion anime l'un vers l'autre.
- **Overlay en portail** (`createPortal` → `body`) : sinon il est piégé dans le contexte d'empilement de la section (`.sheet`, `z-index:1`) et passe sous la nav.
- **Thème de l'UI fixe** : `mix-blend-mode: difference` donnait du violet sur le fond lime. À la place, `theme.ts` lit la section sous la nav (`data-theme="light"`) et pose `html[data-theme]` ; nav et curseur lisent `--ui`.
- **Lottie générés par code** : pas d'asset externe ni de licence à gérer ; recolorables (`LIME`, `INK`).
- **Posters génératifs** plutôt que fausses captures : cohérents, légers, animés en CSS. À compléter par de vraies captures.
- **Accessibilité** : overlay `role="dialog"` + `aria-modal`, `Esc` pour fermer, focus déplacé sur « Fermer », `prefers-reduced-motion` (Lenis off, canvas statique, animations CSS neutralisées), curseur custom seulement si `pointer: fine`.
- **Perf** : canvas suspendu hors écran (IntersectionObserver), DPR plafonné à 2, rAF unique.

## Vérification effectuée (2 déc. 2026)
Build `tsc -b && vite build` OK, oxlint 0 alerte. Test Chromium headless (desktop 1440×900 + mobile 390×844) : aucune erreur/warning console, parcours loader → hero → sections → ouverture/fermeture d'une étude de cas OK, 0 px de débordement horizontal mobile.
**Non testé** : Safari/Firefox, vrai appareil tactile, lecteur d'écran, Lighthouse.

## Pistes d'optimisation
- Bundle JS ≈ 746 kB (218 kB gzip), dominé par `lottie-web` : charger Lottie en `lazy()` après le premier rendu, ou le remplacer par des SVG animés Motion.
- Warnings de build `eval` : viennent de `lottie-web` (tiers), sans impact.
