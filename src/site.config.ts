/**
 * CONFIGURATION DU SITE : concept non officiel pour la WJGET.
 * Données publiées par la WJGET elle-même (voir design/recherche.md pour les sources).
 * Les numéros sont convertis au format béninois à 10 chiffres (préfixe 01), à vérifier.
 */

export type Locale = 'fr' | 'en';

export const site = {
  name: 'WJGET',
  legalName: 'World Jolly Generation Engineering and Trading SARL',
  foundation: 'Fondation Joseph The Worker / Structure Lazarienne',
  tagline: {
    fr: 'Le solaire jusqu’au dernier kilomètre',
    en: 'Solar power, all the way to the last mile',
  },
  description: {
    fr: 'Mini-réseaux, pompes et froid solaires pour les localités hors réseau du Bénin, et formation de filles aux métiers des énergies renouvelables.',
    en: 'Mini-grids, solar pumps and solar cooling for off-grid communities in Benin, and training young women for renewable energy trades.',
  },

  url: 'https://wjget.kanvostudio.com',

  locales: ['fr', 'en'] as Locale[],
  defaultLocale: 'fr' as Locale,

  contact: {
    phone: '+2290197389631',
    phoneDisplay: '+229 01 97 38 96 31',
    phone2: '+2290195450205',
    phone2Display: '+229 01 95 45 02 05',
    whatsapp: '2290195450205',
    whatsappMessage: {
      fr: 'Bonjour WJGET, je vous écris depuis votre site et je souhaite avoir des informations.',
      en: 'Hello WJGET, I am writing from your website and would like some information.',
    },
    email: 'wjget2006@gmail.com',
    address: {
      street: '',
      district: 'PK 18',
      city: 'Sèmè-Podji',
      region: 'Ouémé',
      postalCode: '',
      country: 'BJ',
    },
    geo: { lat: 6.3833, lng: 2.6167 },
    mapsUrl: 'https://maps.google.com/?q=S%C3%A8m%C3%A8-Podji',
  },

  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
  ],
  openingHoursDisplay: {
    fr: ['Lun – Ven : 8 h – 18 h (à confirmer)'],
    en: ['Mon – Fri: 8am – 6pm (to be confirmed)'],
  },

  social: {
    facebook: 'https://www.facebook.com/wjget',
    instagram: '',
    linkedin: '',
    tiktok: '',
    youtube: '',
  },

  schemaType: 'Organization',
  priceRange: '',

  form: { web3formsKey: '' },

  ogImage: '/og-default.png',

  concept: {
    enabled: true,
    realName: 'la WJGET',
  },

  credit: { name: 'Kanvo Studio', url: 'https://topelus.github.io/kanvo-studio/' },
  /** WhatsApp de Kanvo Studio (bandeau du concept). */
  kanvoWhatsapp: '2290157398522',
} as const;

export type Site = typeof site;
