import type { RouteKey } from '../i18n/ui';

/**
 * Journal de terrain, d'après les actualités datées du site actuel de la WJGET (design/recherche.md).
 * Les résumés sont rédigés pour le concept : leurs actualités récentes n'ont qu'un titre et une image.
 */
export type Actu = { d: string; route?: RouteKey; p: { fr: string; en: string }; t: { fr: string; en: string }; s: { fr: string; en: string } };

export const actualites: Actu[] = [
  { d: '2022-12-26', route: 'miniReseaux', p: { fr: 'Mini-réseaux', en: 'Mini-grids' },
    t: { fr: 'Opérateur de mini-réseaux : l’accès à l’énergie pour tous', en: 'Mini-grid operator: energy access for all' },
    s: { fr: 'La WJGET se positionne comme opérateur de mini-réseaux en Afrique, de l’étude à l’exploitation des centrales.', en: 'WJGET positions itself as a mini-grid operator in Africa, from study to plant operation.' } },
  { d: '2022-12-18', route: 'installatrices', p: { fr: 'Installatrices', en: 'Installers' },
    t: { fr: 'Le réseau de technico-commerciales s’étend en Afrique de l’Ouest et du Centre', en: 'The network of women sales technicians grows across West and Central Africa' },
    s: { fr: 'Après le Bénin, le réseau de femmes technico-commerciales vise la sous-région.', en: 'After Benin, the network of women sales technicians is aiming at the sub-region.' } },
  { d: '2021-06-24', route: 'installatrices', p: { fr: 'Installatrices', en: 'Installers' },
    t: { fr: '30 filles mères formées pour travailler dans le hors réseau', en: '30 young mothers trained to work off-grid' },
    s: { fr: 'Première promotion du programme : formation, puis installation, suivi, mentorat et boutique dans leur localité.', en: 'First cohort of the programme: training, then installation, follow-up, mentoring and a shop in their community.' } },
  { d: '2021-03-15', route: 'froid', p: { fr: 'Froid solaire', en: 'Solar cooling' },
    t: { fr: 'Un réfrigérateur solaire au camp militaire de Dassa-Zoumè', en: 'A solar fridge at the Dassa-Zoumè military camp' },
    s: { fr: 'Un réfrigérateur-congélateur solaire de 258 litres installé et mis en service dans les Collines.', en: 'A 258-litre solar fridge-freezer installed and commissioned in the Collines department.' } },
  { d: '2020-09-04', route: 'formations', p: { fr: 'Formations', en: 'Training' },
    t: { fr: 'Les technico-commerciaux du Nord formés à Parakou', en: 'Northern sales technicians trained in Parakou' },
    s: { fr: 'Deux jours de formation au Centre de formation professionnelle Don Bosco, après les sessions du Sud.', en: 'Two days of training at the Don Bosco vocational training centre, after the southern sessions.' } },
  { d: '2020-05-30', p: { fr: 'Implantations', en: 'Locations' },
    t: { fr: 'Un bureau ouvre dans les Collines, à Dassa-Zoumè', en: 'An office opens in the Collines, in Dassa-Zoumè' },
    s: { fr: 'Après les succursales de l’Ouémé, du Plateau, du Littoral et de l’Atlantique, la WJGET s’installe au centre du pays.', en: 'After the Ouémé, Plateau, Littoral and Atlantique branches, WJGET moves into the centre of the country.' } },
  { d: '2020-05-23', route: 'eau', p: { fr: 'Eau et irrigation', en: 'Water and irrigation' },
    t: { fr: 'Nous installons des pompes immergées solaires', en: 'We install solar submersible pumps' },
    s: { fr: 'Pompes immergées pour les forages : adduction d’eau, maraîchage et abreuvement, sans carburant.', en: 'Submersible pumps for boreholes: water supply, market gardening and livestock, with no fuel.' } },
];

export const fmtDate = (d: string, lang: 'fr' | 'en') =>
  new Date(d + 'T12:00:00').toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
