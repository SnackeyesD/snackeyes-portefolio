# 02 — Design system

## Couleurs
| Token | Valeur | Usage |
|---|---|---|
| `--ink` | `#0a0b0a` | Fond principal |
| `--ink-2` | `#121412` | Surfaces / cartes |
| `--line` | `rgba(237,235,228,.12)` | Filets |
| `--paper` | `#edebe4` | Texte principal, sections claires |
| `--mute` | `rgba(237,235,228,.55)` | Texte secondaire |
| `--signal` | `#d4ff3a` | **Accent unique** (acid lime) |
| `--cg-green` / `--cg-yellow` / `--cg-red` | `#00a651` / `#fbde4a` / `#ef3b2d` | Uniquement les barres de signal (clin d'œil drapeau 🇨🇬) |

## Typographie (Fontsource, auto-hébergée)
- **Display** : Bricolage Grotesque Variable (axes `wght`, `wdth`, `opsz`) — titres massifs, serrés.
- **Accent** : Instrument Serif *italic* — un mot par titre, pour la tension.
- **Mono** : JetBrains Mono — labels, métadonnées, compteurs.
- Échelle fluide en `clamp()` ; titre hero ≈ 18vw.

## Motion tokens
| Token | Valeur |
|---|---|
| `ease-out-expo` | `[0.16, 1, 0.3, 1]` |
| `ease-in-out` | `[0.76, 0, 0.24, 1]` |
| spring UI | `stiffness 220, damping 26` |
| spring curseur | `stiffness 500, damping 40, mass .4` |
| durée entrée de section | 0.9–1.2 s, stagger 40–80 ms |

Bibliothèques : **Motion** (`motion/react`) pour layout/scroll/gestures, **Lenis** pour le smooth scroll, **Lottie** (`lottie-react`) pour les micro-illustrations, **Canvas 2D** pour le champ d'ondes.

## Composants clés
- `Loader` — recherche de signal + rideau.
- `Cursor` — point + anneau à ressort, état « view » / « drag » / lien.
- `SignalField` — canvas d'ondes réactives (pause hors écran).
- `Magnetic` — attire les boutons vers le curseur.
- `Poster` — visuel génératif SVG par projet.
- `CaseStudy` — overlay avec transition partagée (`layoutId`).
- `SignalBars` — 3 barres vert/jaune/rouge animées.

## Accessibilité & perf
- `prefers-reduced-motion` : désactive Lenis, canvas statique, transitions simplifiées.
- Curseur custom uniquement sur `(pointer: fine)`.
- Canvas : `requestAnimationFrame` suspendu quand hors viewport (IntersectionObserver).
