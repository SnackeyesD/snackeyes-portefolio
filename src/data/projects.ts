export type PosterKind = 'orbit' | 'waves' | 'qr' | 'shield' | 'monte'

export type Project = {
  id: string
  index: string
  name: string
  tag: string
  year: string
  kind: PosterKind
  hue: number
  pitch: string
  role: string
  status: string
  challenge: string
  solution: string
  stack: string[]
  link?: { label: string; href: string }
}

/**
 * Sources : READMEs / descriptions GitHub de SnackeyesD.
 * Rien d'inventé : pas de chiffres d'impact tant que SAYI Gloire ne les a pas fournis (voir docs/04-content.md).
 * Les repos privés ne sont décrits qu'au niveau produit.
 */
export const projects: Project[] = [
  {
    id: 'edutalent',
    index: '01',
    name: 'EduTalent',
    tag: 'EdTech · FinTech',
    year: '2026',
    kind: 'orbit',
    hue: 135,
    pitch: 'Transformer les données scolaires en opportunités professionnelles.',
    role: 'Conception & développement full-stack',
    status: 'Plateforme SaaS · repo privé',
    challenge:
      'En Afrique, les résultats et les talents des élèves du secondaire restent enfermés dans les écoles. Ni les familles ni les entreprises ne les voient.',
    solution:
      'Une plateforme SaaS qui structure les données scolaires et les met en relation avec le monde professionnel : modules écoles, talents, entreprises et paiement, derrière une API modulaire.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Redis', 'Docker', 'Nginx'],
  },
  {
    id: 'wifisell',
    index: '02',
    name: 'WifiSell',
    tag: 'Marketplace · Mobile',
    year: '2026',
    kind: 'waves',
    hue: 200,
    pitch: 'Monétiser sa connexion WiFi auprès des passants.',
    role: 'Architecture, backend & dashboard vendeur',
    status: 'Marketplace · repo privé',
    challenge:
      'Des particuliers et des commerces ont une connexion qu’ils pourraient partager, et des passants en cherchent une. Rien ne les met en relation de façon simple et payante.',
    solution:
      'Une marketplace où l’on vend l’accès à son WiFi via une application mobile, avec un dashboard vendeur et une API construite en Clean Architecture (domaine, cas d’usage, infrastructure, présentation).',
    stack: ['Node.js', 'Clean Architecture', 'Prisma', 'Redis', 'React', 'Vite', 'Zustand', 'Docker'],
  },
  {
    id: 'free-qr-code',
    index: '03',
    name: 'Free QR Code',
    tag: 'SaaS · Edge',
    year: '2026',
    kind: 'qr',
    hue: 88,
    pitch: 'Créer, personnaliser et suivre ses QR codes.',
    role: 'Produit complet, de l’UI au déploiement edge',
    status: 'En ligne · démo publique',
    challenge:
      'Les générateurs de QR codes gratuits sont soit limités, soit sans suivi. Il fallait un outil rapide, pour le marché francophone, avec des QR dynamiques mesurables.',
    solution:
      'Un SaaS full-stack en monorepo : QR statiques et dynamiques, personnalisation et suivi des scans, entièrement déployé sur l’edge de Cloudflare.',
    stack: ['React 19', 'TypeScript', 'Hono', 'Cloudflare Workers', 'MongoDB Atlas', 'pnpm workspaces'],
    link: { label: 'Voir la démo', href: 'https://free-qr-code-saas.getcongo.com/' },
  },
  {
    id: 'forget-porn',
    index: '04',
    name: 'ForgetPorn',
    tag: 'Android · Privacy',
    year: '2026',
    kind: 'shield',
    hue: 18,
    pitch: 'Un bloqueur de contenu adulte qui ne sait rien de vous.',
    role: 'Application Android, signature & distribution',
    status: 'v1.0.0 · APK signé publié',
    challenge:
      'Les bloqueurs existants demandent un compte ou collectent des données de navigation, ce qui est un non-sens pour un outil de bien-être numérique.',
    solution:
      'Une application Android gratuite, hors ligne et sans compte. Un VPN local intercepte les requêtes DNS et filtre sur l’appareil. Rien ne sort du téléphone. L’APK est signé et son empreinte SHA-256 est publiée pour vérification.',
    stack: ['React Native', 'Android', 'VPN local / DNS', 'APK signé', 'SHA-256'],
    link: { label: 'Télécharger', href: 'https://github.com/SnackeyesD/forget-porn-releases/releases' },
  },
  {
    id: 'see-the-future',
    index: '05',
    name: 'See The Future',
    tag: 'Desktop · AI',
    year: '2026',
    kind: 'monte',
    hue: 300,
    pitch: 'Simuler l’avenir de son projet, avec sa propre IA.',
    role: 'Conception & développement',
    status: 'Phase 07 · code public',
    challenge:
      'Simuler des scénarios de projet demande souvent d’envoyer ses données à un service tiers, avec un fournisseur d’IA imposé.',
    solution:
      'Une application desktop local-first « bring your own AI » : l’utilisateur branche le fournisseur de son choix (clé personnelle ou modèle local), un moteur Monte Carlo calcule les simulations, et les scripts générés ne s’exécutent que dans une sandbox Pyodide, après revue humaine et avec audit.',
    stack: ['TypeScript', 'Rust', 'Python', 'Pyodide', 'Monte Carlo', 'BYOK'],
    link: { label: 'Voir le code', href: 'https://github.com/SnackeyesD/SEE-THE-FUTURE-OF-YOUR-PROJECT' },
  },
]

export const stackWords = [
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'PostgreSQL',
  'Prisma',
  'Redis',
  'Cloudflare Workers',
  'Docker',
  'React Native',
  'Rust',
  'Mobile Money',
  'Telecom VAS',
]

export const capabilities = [
  {
    n: '01',
    title: 'Product engineering',
    text: 'De l’idée à la production : modélisation, API, interface, déploiement. Je livre des produits entiers, pas des morceaux.',
    tags: ['React', 'TypeScript', 'Node.js', 'Prisma', 'Docker'],
  },
  {
    n: '02',
    title: 'Fintech & Mobile Money',
    text: 'Flux de paiement, intégrations opérateurs, Telecom VAS. Un terrain que je connais de l’intérieur, côté Huawei.',
    tags: ['Mobile Money', 'Telecom VAS', 'Paiements'],
  },
  {
    n: '03',
    title: 'Edge & performance',
    text: 'Des applis rapides même sur réseau capricieux : edge computing, cache, architecture sobre.',
    tags: ['Cloudflare Workers', 'Hono', 'Redis'],
  },
  {
    n: '04',
    title: 'Local-first & IA',
    text: 'Des outils qui respectent les données : exécution locale, sandbox, clés personnelles, audit.',
    tags: ['Pyodide', 'BYOK', 'Rust', 'Python'],
  },
]
