# ⚡ NeuralCraft Engine

> **Ingénierie Web Antigravité.**
> Zéro Bloatware. Zéro latence. Des architectures modernes taillées pour la vélocité pure et l'expérience utilisateur temps réel.

NeuralCraft est le portfolio et studio de développement web expert spécialisé dans la conception d'applications web complexes (Next.js, Supabase), de systèmes temps réel (Socket.io, MongoDB) et de sites ultra-performants (Astro).

## 🚀 Philosophie & Stack Technique

Ce projet est construit sur une architecture Edge-First pour garantir un score Lighthouse parfait et un temps de chargement immédiat (< 0.5s).

*   **Framework Core :** [Astro](https://astro.build/) (SSG & View Transitions)
*   **Styling :** [Tailwind CSS](https://tailwindcss.com/) (Atomic Design)
*   **Moteur de Scroll :** [Lenis](https://lenis.studiofreight.com/) (Smooth Scroll & Inertie Physique)
*   **Typographie :** Plus Jakarta Sans (Titres) & Inter (Texte)
*   **UI/UX :** Animations CSS fluides (Hardware Accelerated), Scroll-driven events, SVG interactifs.

## 🧠 Domaines d'Expertise Démontrés

1.  **Moteur Métier & Calculs :** Plateformes sur-mesure (Next.js / Supabase / PostgreSQL).
2.  **Flux Bi-directionnel :** Systèmes et interactions Temps Réel (Socket.io / Node.js / MongoDB).
3.  **Vélocité & Vitrine Premium :** Hubs ultra-fast (Astro / Cloudflare Edge).

## 📂 Structure du Projet

```text
/
├── public/                 # Assets statiques
├── src/
│   ├── components/         # Composants UI (ex: Logo.astro interactif)
│   ├── layouts/            # Architecture de page (Layout.astro avec Lenis & Nav)
│   ├── pages/              # Routes (index.astro, services.astro, etc.)
│   └── styles/             # Styles globaux (global.css avec effets Cyber)
└── package.json            # Dépendances du projet
## Développement local

Installez les dépendances une fois avec `npm ci` à la racine du dépôt. Les deux sites Astro utilisent les mêmes dépendances. Les commandes se lancent depuis la racine, sur la même branche.

| | Vitrine | Showroom |
| --- | --- | --- |
| Code | `src/` | `showroom/src/` |
| Démarrer en arrière-plan | `npm run dev` | `npm run dev:showroom` |
| Adresse locale | http://localhost:4321/ | http://localhost:4322/ |
| État | `npm run astro -- dev status` | `npm run astro:showroom -- dev status` |
| Logs | `npm run astro -- dev logs` | `npm run astro:showroom -- dev logs` |
| Arrêter | `npm run astro -- dev stop` | `npm run astro:showroom -- dev stop` |
| Build | `npm run build` | `npm run build:showroom` |
| Dossier de sortie | `dist` | `showroom/dist` |

### Déploiement Cloudflare Pages

Connecter deux projets Pages au même dépôt, avec la racine du dépôt comme dossier de build dans les deux cas. Reporter les commandes et dossiers de sortie du tableau dans leurs réglages. Pour tester une préversion, on peut définir `PUBLIC_SHOWROOM_URL` côté vitrine et `PUBLIC_NEURALCRAFT_URL` côté showroom avec les URL de préversion. En production, les valeurs par défaut sont `https://demo.neuralcraft.fr/` et `https://neuralcraft.fr/`.

Valider le showroom sur son URL Pages, puis associer `demo.neuralcraft.fr` dans **Custom domains** du projet Showroom. Publier le lien de la vitrine après validation du sous-domaine.
