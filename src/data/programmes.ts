import type { RouteKey } from '../i18n/ui';

/**
 * Les 4 programmes, d'après les publications de la WJGET (design/recherche.md).
 * Les chiffres « objectif » sont des projets annoncés, jamais des résultats.
 */
export type Programme = {
  id: 'reseaux' | 'eau' | 'froid' | 'femmes';
  route: RouteKey;
  num: string;
  title: { fr: string; en: string };
  short: { fr: string; en: string };
  value: string;
  unit: { fr: string; en: string };
  label: { fr: string; en: string };
  /** Remplissage de la jauge, de 0 à 1 : seulement quand c'est un vrai rapport (réalisé / objectif). */
  gauge?: number;
};

export const programmes: Programme[] = [
  {
    id: 'reseaux',
    route: 'miniReseaux',
    num: '01',
    title: { fr: 'Mini-réseaux et pico-centrales', en: 'Mini-grids and pico power plants' },
    short: {
      fr: 'De l’électricité pour l’éclairage des foyers, les ateliers et les équipements collectifs des localités isolées.',
      en: 'Electricity for household lighting, workshops and shared facilities in isolated communities.',
    },
    value: '3 000',
    unit: { fr: '', en: '' },
    label: { fr: 'pico-centrales de 5 à 12 kW en projet', en: '5–12 kW pico plants planned' },
  },
  {
    id: 'eau',
    route: 'eau',
    num: '02',
    title: { fr: 'Eau et irrigation solaires', en: 'Solar water and irrigation' },
    short: {
      fr: 'Motopompes solaires, pompes immergées et diffuseurs enterrés pour cultiver toute l’année.',
      en: 'Solar motor pumps, submersible pumps and buried diffusers to farm all year round.',
    },
    value: '1',
    unit: { fr: 'l/s', en: 'l/s' },
    label: { fr: 'par motopompe SF2, sans carburant', en: 'per SF2 pump, no fuel' },
  },
  {
    id: 'froid',
    route: 'froid',
    num: '03',
    title: { fr: 'Froid solaire', en: 'Solar cooling' },
    short: {
      fr: 'Camion frigorifique et réfrigérateurs solaires pour que les récoltes arrivent fraîches au marché.',
      en: 'A solar refrigerated truck and solar fridges so harvests reach the market fresh.',
    },
    value: '258',
    unit: { fr: 'litres', en: 'litres' },
    label: { fr: 'réfrigérateur-congélateur solaire installé', en: 'solar fridge-freezer installed' },
  },
  {
    id: 'femmes',
    route: 'installatrices',
    num: '04',
    title: { fr: 'Installatrices solaires', en: 'Women solar installers' },
    short: {
      fr: 'Des filles mères et des filles sorties de l’exploitation formées, équipées et installées à leur compte.',
      en: 'Young mothers and girls who escaped exploitation, trained, equipped and set up in business.',
    },
    value: '30',
    unit: { fr: '/ 1 500', en: '/ 1,500' },
    label: { fr: 'filles formées, objectif 1 500', en: 'girls trained, target 1,500' },
    gauge: 0.02,
  },
];
