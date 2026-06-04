# Sport Santé Prévention — Landing page

Landing page pour **Sport Santé Prévention** (Châteaugiron · Acigné) — une équipe pluridisciplinaire de **kinésithérapeutes, psychologues du travail et ergothérapeutes** au service de la prévention santé, pour les entreprises et les particuliers.

Implémentée à partir d'une maquette de design (direction « Énergie & mouvement »), avec une section équipe reprise de la direction « Humain & éditorial ».

## Stack

- **[Astro 5](https://astro.build/)** — génération statique, zéro JS par défaut
- **React 19** — îlots interactifs (`client:*`) uniquement là où c'est nécessaire
- **Tailwind CSS v4** (`@tailwindcss/vite`, sans preflight) — pour le composant `ui/display-cards`
- Design system maison en CSS (`src/styles/ssp.css` + `src/styles/direction2.css`)
- TypeScript

## Démarrer

```bash
npm install      # installer les dépendances
npm run dev      # serveur de dev  → http://localhost:4321
npm run build    # build statique  → dist/
npm run preview  # prévisualiser le build
```

## Aperçu des sections

- **Hero scroll-expand** (`ScrollExpandHero.tsx`) — au défilement, le visuel central s'agrandit jusqu'au plein écran, le titre BOUGER / PRÉVENIR s'écarte, le fond se fond. Nav transparente en overlay puis marine au scroll.
- **Bande stats** · **Contact rapide** (formulaire de rappel)
- **Métiers** — éventail de cartes (`ui/display-cards.tsx`, shadcn adapté) + blocs détaillés alternés
- **Entreprises / Particuliers** — split bicolore
- **Qui sommes-nous ?** (`Equipe.astro`) — l'équipe par métier, avec portraits
- **Avis** · **CTA** · **Footer**

## Structure

```
src/
├── layouts/Layout.astro
├── pages/index.astro
├── components/
│   ├── ScrollExpandHero.tsx   (React, client:load)
│   ├── QuickContact.tsx       (React, client:visible)
│   ├── MetiersCards.tsx       → ui/display-cards.tsx
│   ├── Nav · StatBand · Metiers · Split · Equipe · Avis · Cta · SiteFooter (.astro)
│   ├── SspLogo.astro
│   └── ui/display-cards.tsx
├── lib/utils.ts               (cn — clsx + tailwind-merge)
└── styles/
    ├── ssp.css                (tokens marine/orange, typos)
    ├── direction2.css         (styles de page)
    └── tailwind.css           (Tailwind v4, utilitaires sans preflight)
public/team/                   portraits de l'équipe
```

## Notes

- Les **portraits de l'équipe** proviennent du site officiel (`sportsanteprevention.fr`). Hélène Jegat n'ayant pas de photo en ligne, un monogramme d'initiales sert de repli.
- Le **visuel hero** est une photo de banque d'images (maquette) — à remplacer par une vraie photo de séance/atelier.
- Les **textes, avis et coordonnées** sont à valider/compléter par le client.
- Le **formulaire de contact** est une maquette : à brancher sur un endpoint réel (email / CRM).
