# DESIGN.md : concept WJGET

> Rédigé le 2026-12-19. **À valider par l'utilisateur avant tout code.**
> Archétype proposé : **« Le module »** (comme un module photovoltaïque).
> Sources : `recherche.md` (étude du site actuel, sourcée), `moodboard.md` (épingle choisie par le porteur du projet), `00_pilotage/registre_styles.md`.

## Statut

- **Concept privé non sollicité** pour la WJGET (World Jolly Generation Engineering and Trading SARL et Fondation Joseph The Worker / Structure Lazarienne, Bénin).
- `concept.enabled: true` : bandeau « Concept non officiel proposé par Kanvo Studio », `noindex, nofollow` partout, `robots.txt` en `Disallow: /`. Jamais présenté comme leur site.
- Leurs textes ne sont **jamais recopiés** : tout est réécrit à partir des faits publiés. Seule exception : leur devise, « Des actions plus que des discours », citée comme telle. Aucune de leurs photos : Pexels uniquement.
- Les projets annoncés (3 000 pico-centrales, 20 000 motopompes, 1 500 filles) sont présentés comme **des objectifs**, jamais comme des résultats. Les seuls résultats chiffrés sont ceux qu'ils ont publiés (30 filles mères formées en 2021, technico-commerciaux formés à Parakou en 2020, frigo solaire installé à Dassa-Zoumè).

## Direction (5 lignes, méthode `unslop`)

- **Produit :** une structure béninoise, société et fondation, qui apporte l'électricité, l'eau d'irrigation et le froid solaires aux localités hors réseau, et qui forme des filles vulnérables à installer et vendre ces équipements jusqu'au dernier kilomètre.
- **Caractère :** concret, chiffré, solidaire. Leur devise le dit : « Des actions plus que des discours ».
- **Monde :** le champ solaire au village à midi. Les cellules bleu-noir d'un module photovoltaïque et leurs fins interstices, la lumière crue, le régulateur de charge et ses relevés, la parcelle irriguée.
- **Moments :** (1) **le héros-module** : un grand paysage solaire coupé en cellules, le titre très fin qui passe par-dessus les interstices, et des cellules-relevés à jauge lime ; (2) **le schéma des implantations** dans le grand bloc noir : le Bénin tracé comme une ligne électrique du Littoral à l'Alibori, avec les départements actifs « sous tension ».
- **Signature :** **la cellule**. Tout ce qui compte est rangé dans des cellules séparées par un interstice de 4 px, avec un **relevé** (chiffre, unité, jauge lime) quand il y a une donnée. Pas de cartes flottantes, pas d'ombres.

## Ce qu'on prend à l'épingle, et pourquoi on ne la recopie pas

L'épingle choisie ressemble beaucoup au **portfolio Kanvo** (« L'étoffe ») : menu en pastilles, carte-photo arrondie avec un mot géant, coins très arrondis, boutons-pastilles avec flèche ronde. La recopier donnerait au plus 2 ou 3 axes de différence avec le portfolio, alors que la règle en demande 5, dont le menu et le héros.

| On garde de l'épingle | On change |
|---|---|
| Le **titre géant en graisse fine** qui chevauche un paysage solaire | La photo n'est plus une carte arrondie unique : elle est **découpée en cellules** |
| Les **relevés chiffrés à jauge lime** posés sur l'image | Ils deviennent des **cellules du module**, pas des cartes flottantes en verre |
| La **palette** lime rare, noir, gris pâle | Le noir est un noir de module, légèrement verdâtre, et le gris pâle un gris « ciment » |
| Le rythme **sections claires / grand bloc noir** | Le bloc noir porte le schéma des implantations, une vraie information |
| Le bouton plein accompagné d'un bouton-flèche | **Rectangles à petits rayons**, la flèche dans une cellule carrée accolée : pas de pastille ni de rond |
| — | Menu en barre à méga-menu, au lieu de pastilles |

## Structure (les 8 axes)

| Axe | Choix |
|---|---|
| **Menu** | **Barre horizontale à deux étages, ancrée en haut.** Étage fin (noir) : FR/EN, « Espace partenaires », WhatsApp de la WJGET. Étage principal (gris pâle) : logo à gauche, puis Programmes ▾, Formations, Actualités, À propos, Contact, et le bouton « Soutenir un programme » à droite. **Programmes ▾** ouvre un **méga-menu** à 4 cellules (un programme par cellule, avec son relevé clé), sans JS (`<details>`), fermé par Échap et un clic dehors grâce à environ 0,5 Ko de JS. Sur mobile : le logo et un bouton « Menu » ouvrent un **tiroir qui monte du bas**, rubriques en cellules, à portée de pouce. |
| **Héros** | **Le module** : une grille de cellules qui occupe le premier écran. Une grande cellule-paysage (panneaux solaires au village, Pexels) couvre environ 2/3. Autour : 3 cellules-relevés (« 1 l/s » motopompe SF2, « 30 → 1 500 » installatrices, « 3 000 » pico-centrales en projet), chacune avec une jauge lime, et 1 cellule-photo secondaire (irrigation). Le **titre géant en graisse fine** (« Le solaire jusqu'au dernier kilomètre ») est posé en haut à cheval sur plusieurs cellules ; le texte et les 2 actions sont en bas à gauche, sur la zone calme de la photo. Sur mobile, la photo garde le titre, puis les cellules-relevés défilent en 2 colonnes. |
| **Grille** | **Grille de cellules** à interstice fixe de 4 px, sur 12 colonnes, conteneur de 88rem maximum. Chaque section est un « module » de cellules de tailles régulières (1, 2 ou 3 unités), séparées par l'interstice et non par des filets. Le fond de l'interstice est la couleur du « cadre » (noir sur les sections sombres, gris plus foncé sur les claires). |
| **Clair / sombre** | **Alternance** : gris ciment pâle pour la lecture, **grands blocs noirs** pour les moments (le héros, le schéma des implantations, le pied de page), et **une seule bande lime** pour la devise. |
| **Images** | **Photos en couleur naturelle découpées dans les cellules**, parfois une même photo répartie sur 2 ou 3 cellules (l'interstice la traverse, comme les cellules d'un panneau). Un **relevé** peut être posé dans un coin (chiffre + unité + légende). **Dessins au trait** (SVG maison) pour le matériel : motopompe SF2, pico-centrale, camion frigorifique, lampadaire. Ni duotone, ni voile de couleur, ni portrait. |
| **Formes** | **Rectangles à petits rayons** (4 px pour les cellules, 2 px pour les champs), **interstices réguliers** de 4 px, jauges horizontales de 4 px de haut. Aucune pastille, aucun cercle (sauf les nœuds du schéma), aucune ombre. |
| **Boutons** | **Boutons à cellule-flèche** : un rectangle plein (lime sur fond noir, noir sur fond clair) avec, accolée à 4 px, une **cellule carrée** qui porte la flèche →. Au survol, seule la cellule-flèche change de couleur. Secondaire : texte souligné d'un trait de 2 px. |
| **WhatsApp** | **Une cellule WhatsApp dans chaque module de contact** : sur chaque page de programme, la dernière cellule du module est « Écrire à l'équipe [programme] sur WhatsApp », avec un message prérempli propre au programme (pompe, formation, partenariat). Rappel dans l'étage fin du menu. Pas de pastille flottante. |

### Différence avec chaque site existant (au moins 5 sur 8, dont menu et héros)

| Site | Menu | Héros | Grille | Clair/sombre | Images | Formes | Boutons | WhatsApp | Total |
|---|---|---|---|---|---|---|---|---|---|
| SAE Lagune Ventures (plein écran, typo seule, pleine largeur et bento, alternance d'aplats, duotone, angles vifs et traits épais, gros blocs, intégré à la barre) | ✅ | ✅ | ✅ (cellules régulières, pas un bento à tailles libres) | ❌ alternance | ✅ | ✅ | ✅ | ✅ (cellule contextuelle, pas dans la barre) | **7** |
| École Les Rôniers (journal, une de journal, colonnes à filets, clair, tirages légendés, coins doux et filets, liens surlignés, barre en bas sur mobile) | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ (petits rayons, proches) | ✅ | ✅ | **7** |
| Immobilier Ayi Habitat (barre transparente et panneau sombre, vidéo plein écran, pleine largeur aérée, sombre, bord à bord, aucun arrondi, liens fins, petite icône ronde) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | **8** |
| Portfolio Kanvo (pastilles, carte-photo arrondie et mot géant, page encadrée, crème, cartes arrondies voilées, très arrondies, pastilles et flèches rondes, encoche et carte de contact) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | **8** |
| Transitaire La Malle Bleue (rail latéral et onglets en bas, formulaire en premier, cases à filets, clair et une bande sombre, coins coupés et cartouche, perforations, boutons-tickets, aboutissement du simulateur) | ✅ | ✅ | ❌ (des « cases » aussi, mais à filets ; ici des interstices) | ✅ | ✅ | ✅ | ✅ | ✅ | **7** |

## Palette

| Rôle | Couleur | Code | Contraste vérifié |
|---|---|---|---|
| Fond clair (ciment pâle) | gris ciment | `#EDEFE8` | — |
| Cellules claires | blanc cassé | `#F8F9F5` | — |
| Texte principal | noir de module | `#14160F` | 15,7:1 sur ciment, 17,3:1 sur cellule |
| Texte secondaire | gris olive | `#545A4C` | 6,2:1 sur ciment, 6,8:1 sur cellule |
| Liens et encre sur clair | olive foncé | `#4A6500` | 5,8:1 sur ciment, 6,3:1 sur cellule |
| Fond sombre (cadre du module) | noir module | `#0F110D` | — |
| Cellules sombres | panneau | `#1B1E18` | — |
| Texte sur sombre | craie | `#E9ECE2` | 15,9:1 sur noir, 14,1:1 sur panneau |
| Texte secondaire sur sombre | gris lichen | `#A3A99A` | 7,9:1 sur noir, 7,0:1 sur panneau |
| **Accent : action, jauges, nœuds sous tension** | lime midi | `#CDF24A` | texte noir dessus : 14,8:1 ; lime sur panneau : 13,2:1 |

- Le lime n'est **jamais** du texte sur fond clair (contraste trop faible) : sur le clair, l'olive `#4A6500` prend le relais.
- On refuse : le vert émeraude `#059669` et le menthe de `ui-ux-pro-max`, tout dégradé, les reflets de verre et le flou d'arrière-plan de l'épingle (lourd en 3G et typique des sites « IA »), l'indigo et l'ocre de Kanvo.

## Polices (auto-hébergées, `@fontsource`, sous-ensemble latin)

| Usage | Police | Graisses |
|---|---|---|
| Titres d'affichage géants, chiffres des relevés | **Hanken Grotesk** (proche de la Neue Montreal de l'épingle, mais libre) | 300 (affichage), 500 |
| Texte, intitulés, boutons | **Manrope** (celle de l'épingle) | 400, 600 |

- La graisse fine (300) seulement au-delà de 3rem ; en dessous, Hanken 500 ou Manrope.
- Casse normale partout ; étiquettes de section en Manrope 600, petite taille, précédées d'un petit carré lime de 8 px (une cellule, pas un point rond).
- Chiffres en `tabular-nums`, format français : `1 500`, `3 600 l/h`, `850 000 FCFA`.
- Poids estimé : environ 80 Ko de woff2, 2 fichiers préchargés.

## Le schéma des implantations (moment 2)

SVG maison, environ 3 Ko, sans carte géographique : un **schéma** à la manière d'un plan de métro ou d'un schéma unifilaire. Une ligne monte du sud au nord ; chaque département est un nœud, placé selon sa latitude relative.
- **Sous tension** (nœud lime plein) : Littoral, Atlantique, Ouémé, Plateau (succursales) et Collines (bureau de Dassa-Zoumè), selon leur actualité du 30/05/2020.
- **Formation menée** : Borgou (Parakou, technico-commerciaux, septembre 2020).
- **Extension annoncée** (nœud vide, ligne en pointillé) : Donga, Atacora, Alibori, Borgou.
- Une flèche hors du Bénin : « Afrique de l'Ouest et du Centre ».
- Légende « D'après les publications de la WJGET, à mettre à jour avec elle ».

## Pages (FR / EN)

| FR | EN | Contenu |
|---|---|---|
| `/` | `/en/` | Héros-module ; les 4 programmes en cellules ; bande lime de la devise ; schéma des implantations (bloc noir) ; installatrices (photo + relevés : 30 formées, objectif 1 500, boutique, mentorat) ; formations (prochaine session « à confirmer », candidature en ligne) ; actualités récentes ; module partenaires ; module contact avec la cellule WhatsApp |
| `/programmes/mini-reseaux/` | `/en/programmes/mini-grids/` | Mini-réseaux et pico-centrales hors réseau (projet de 3 000 centrales de 5 à 12 kW), études de faisabilité, schéma d'une pico-centrale au trait |
| `/programmes/eau-et-irrigation/` | `/en/programmes/water-irrigation/` | Motopompe SF2 (1 l/s, 4 000 m², réparable par le producteur, suivi à distance), pompes immergées, diffuseurs enterrés, projet de 20 000 motopompes avec crédit adapté (microfinance) et boutiques de proximité |
| `/programmes/froid-solaire/` | `/en/programmes/solar-cooling/` | Camion frigorifique solaire, réfrigérateurs solaires (exemple de Dassa-Zoumè), conservation des récoltes et sécurité alimentaire |
| `/programmes/installatrices/` | `/en/programmes/women-installers/` | Formation des filles mères et des filles victimes d'exploitation : parcours en 5 cellules (formation → installation → suivi → mentorat → boutique), réseau de technico-commerciales en Afrique de l'Ouest et du Centre, « parrainer une installatrice ». **Ton digne** : aucune photo de victime, aucun récit individuel inventé |
| `/formations/` | `/en/training/` | Installateurs solaires (tous les départements), technico-commerciaux, montage de projets ER/EE ; **formulaire de candidature en ligne**, qui remplace le fichier .doc |
| `/actualites/` | `/en/news/` | Journal de terrain rangé par année (2017 → 2022), réécrit à partir de leurs actualités ; chaque entrée en cellule avec date et programme |
| `/partenaires/` | `/en/partners/` | Pour bailleurs et partenaires : ce que la WJGET apporte (terrain, réseau de boutiques, formation, études), les projets à cofinancer avec budget publié (projet SF2 : 10 M$ US), les ODD visés, « demander le dossier de présentation » |
| `/a-propos/` | `/en/about/` | Vision, mission, objectifs (réécrits), la société et la fondation, plus de 15 ans d'activité de la fondation, implantations |
| `/contact/` | `/en/contact/` | Module contact : WhatsApp, téléphones, e-mail, formulaire (Web3Forms en mode démo), bureaux par département |
| `/confidentialite/`, `/merci/`, 404 | `/en/privacy/`, `/en/thank-you/` | Pages courtes ; confidentialité au modèle APDP |

## Images et vidéo (Pexels)

- Recherches : « african solar panel », « solar panels village Africa », « african farmer irrigation », « african woman engineer », « solar water pump », « refrigerated truck », « african market vegetables ». Personnes et lieux crédibles pour le Bénin, sans logo visible.
- Les photos de femmes au travail illustrent le **métier**, jamais une « bénéficiaire » nommée ou une victime : licence Pexels, et respect du sujet.
- Pas de vidéo : le héros est une grille de cellules, et la page reste légère en 3G.

## Questions à trancher avec l'utilisateur

1. **Où mènent les liens WhatsApp ?** Proposition : vers le **numéro WhatsApp publié par la WJGET** au nouveau format (+229 01 95 45 02 05, à vérifier), pour qu'ils reconnaissent leur site ; le bandeau du concept renvoie, lui, vers Kanvo Studio. Variante : tous les liens vers Kanvo, avec un message qui cite le concept.
2. **Le nom affiché** : « WJGET » en logo (sigle en Hanken 500 et une cellule lime), avec le nom complet en petit. Leur logo actuel n'est pas repris.
