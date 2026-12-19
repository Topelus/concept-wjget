# Concept WJGET : « Le module »

> **Concept non officiel**, proposé par Kanvo Studio. Ce n'est pas le site de la WJGET : bandeau visible sur chaque page et `noindex`. Il ne doit jamais être publié comme s'il s'agissait de leur vrai site.

Refonte proposée pour la **WJGET** (World Jolly Generation Engineering and Trading SARL) et la **Fondation Joseph The Worker**, au Bénin : mini-réseaux solaires, pompes et irrigation, froid solaire, formation d'installatrices.

- **Design** : `design/moodboard.md`, `design/DESIGN.md` (validé le 2026-12-19), recherche sourcée dans `design/recherche.md`.
- **Pages** (FR et EN, 25 au total) : accueil, 4 programmes, formations (candidature en ligne), actualités, partenaires (bailleurs), à propos, contact, confidentialité, merci, 404.
- **Signature** : tout est un module de cellules séparées par un interstice de 4 px, comme un panneau photovoltaïque ; les chiffres sont des « relevés » avec une jauge lime, seulement quand il existe un vrai rapport (30 / 1 500 installatrices, 70 % de rendement de la SF2).
- **WhatsApp** : vers le numéro publié de la WJGET (+229 01 95 45 02 05), avec un message prérempli propre à chaque page. Le bandeau « Parler du concept » renvoie vers Kanvo Studio.
- **Formulaires** : en mode démo (aucune clé Web3Forms) : rien n'est envoyé.

## Commandes

```powershell
npm install
npm run dev
npm run build
npx astro preview --port 4327
node scripts/capture.mjs http://localhost:4327/ captures/accueil-mobile.png mobile full
node scripts/og-image.mjs
```

## Lighthouse mobile (2026-12-19, `astro preview`, Lighthouse CLI 13, une mesure)

| Page | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| Accueil (avec animations) | 95 | 100 | 100 | 69 |
| Mini-réseaux (scène animée) | 94 | 100 | 100 | 69 |
| Mini-grids EN | 95 | 100 | 100 | 69 |
| Accueil EN | 99 | 100 | 100 | 69 |
| Eau et irrigation | 100 | 100 | 100 | 69 |
| Formations | 99 | 100 | 100 | 69 |
| Partenaires | 99 | 100 | 100 | 66 |
| Contact | 96 | 100 | 100 | 66 |

Les trois premières lignes ont été remesurées après l'ajout des animations au défilement (`src/scripts/motion.ts`). Les autres datent d'avant.

Le SEO plafonne à 66–69 **parce que le concept est en `noindex`** : le seul audit en échec est « page indexable ». Sur le vrai site, `site.concept.enabled = false` lève le `noindex`.

## Animations

`src/scripts/motion.ts` (sans bibliothèque) : apparition des cellules en cascade, jauges et chiffres qui se remplissent, parallaxe des photos, barre de lecture sous l'en-tête, et sur « Mini-réseaux » une scène épinglée qui passe du midi à la nuit au défilement (sur mobile, elle glisse aussi de la centrale vers le village). Rien ne bouge si le visiteur a demandé « mouvement réduit » ou active l'économie de données : la scène reste figée de nuit, lampadaires allumés.

## À confirmer avec la WJGET avant toute mise en ligne réelle

- Activité en 2026 (dernière trace publique en 2023) : appeler avant d'envoyer le concept.
- Siège (Sèmè-Podji, déduit de la fiche Google de la fondation), numéros au format à 10 chiffres, RCCM, IFU, hébergeur.
- Dates, durées et frais des formations ; liste des partenaires actuels (un emplacement est réservé sur la page Partenaires).
- Les résumés d'actualités sont rédigés pour le concept : leurs actualités récentes n'ont qu'un titre.
