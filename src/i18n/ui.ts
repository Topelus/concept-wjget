import { site, type Locale } from '../site.config';

/** Chemins de chaque page par langue. */
export const routes = {
  home: { fr: '/', en: '/en/' },
  miniReseaux: { fr: '/programmes/mini-reseaux/', en: '/en/programmes/mini-grids/' },
  eau: { fr: '/programmes/eau-et-irrigation/', en: '/en/programmes/water-irrigation/' },
  froid: { fr: '/programmes/froid-solaire/', en: '/en/programmes/solar-cooling/' },
  installatrices: { fr: '/programmes/installatrices/', en: '/en/programmes/women-installers/' },
  formations: { fr: '/formations/', en: '/en/training/' },
  actualites: { fr: '/actualites/', en: '/en/news/' },
  partenaires: { fr: '/partenaires/', en: '/en/partners/' },
  apropos: { fr: '/a-propos/', en: '/en/about/' },
  contact: { fr: '/contact/', en: '/en/contact/' },
  thanks: { fr: '/merci/', en: '/en/thank-you/' },
  privacy: { fr: '/confidentialite/', en: '/en/privacy/' },
} as const;

export type RouteKey = keyof typeof routes;

/** Rubriques du menu principal, après « Programmes ». */
export const nav: { key: UIKey; route: RouteKey }[] = [
  { key: 'nav.formations', route: 'formations' },
  { key: 'nav.actualites', route: 'actualites' },
  { key: 'nav.apropos', route: 'apropos' },
  { key: 'nav.contact', route: 'contact' },
];

export const ui = {
  fr: {
    'skip': 'Aller au contenu',
    'nav.programmes': 'Programmes',
    'nav.formations': 'Formations',
    'nav.actualites': 'Actualités',
    'nav.apropos': 'À propos',
    'nav.contact': 'Contact',
    'nav.partenaires': 'Espace partenaires',
    'nav.soutenir': 'Soutenir un programme',
    'nav.menu': 'Menu',
    'nav.close': 'Fermer',
    'nav.all': 'Tous les programmes',
    'lang.label': 'Langue',
    'lang.switch': 'English',
    'cta.whatsapp': 'Écrire sur WhatsApp',
    'cta.call': 'Appeler',
    'form.name': 'Nom complet',
    'form.phone': 'Téléphone / WhatsApp',
    'form.email': 'E-mail',
    'form.subject': 'Objet',
    'form.message': 'Votre message',
    'form.consent': "J'accepte que mes coordonnées soient utilisées pour répondre à ma demande.",
    'form.privacy': 'Voir la politique de confidentialité',
    'form.submit': 'Envoyer',
    'form.sending': 'Envoi en cours…',
    'form.success': 'Merci. Votre message a bien été envoyé.',
    'form.error': "L'envoi a échoué. Vérifiez votre connexion ou écrivez-nous sur WhatsApp.",
    'form.demo': 'Concept : ce formulaire n’est relié à aucune boîte e-mail. Aucun message n’a été envoyé.',
    'form.required': 'Champ obligatoire',
    'footer.privacy': 'Confidentialité et mentions légales',
    'footer.credit': 'Concept réalisé par',
    'concept.banner': 'Concept non officiel proposé par Kanvo Studio. Ce site n’est pas le site officiel de la',
    'concept.cta': 'Parler du concept',
  },
  en: {
    'skip': 'Skip to content',
    'nav.programmes': 'Programmes',
    'nav.formations': 'Training',
    'nav.actualites': 'News',
    'nav.apropos': 'About',
    'nav.contact': 'Contact',
    'nav.partenaires': 'Partners',
    'nav.soutenir': 'Support a programme',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'nav.all': 'All programmes',
    'lang.label': 'Language',
    'lang.switch': 'Français',
    'cta.whatsapp': 'Message on WhatsApp',
    'cta.call': 'Call',
    'form.name': 'Full name',
    'form.phone': 'Phone / WhatsApp',
    'form.email': 'Email',
    'form.subject': 'Subject',
    'form.message': 'Your message',
    'form.consent': 'I agree that my details may be used to answer my request.',
    'form.privacy': 'Read the privacy policy',
    'form.submit': 'Send',
    'form.sending': 'Sending…',
    'form.success': 'Thank you. Your message has been sent.',
    'form.error': 'Sending failed. Check your connection or message us on WhatsApp.',
    'form.demo': 'Concept: this form is not connected to any mailbox. No message was sent.',
    'form.required': 'Required field',
    'footer.privacy': 'Privacy and legal notice',
    'footer.credit': 'Concept by',
    'concept.banner': 'Unofficial concept proposed by Kanvo Studio. This is not the official website of',
    'concept.cta': 'Talk about this concept',
  },
} as const;

export type UIKey = keyof (typeof ui)['fr'];

export function useTranslations(lang: Locale) {
  return (key: UIKey): string => ui[lang][key] ?? ui[site.defaultLocale][key];
}

export const isMultilingual = site.locales.length > 1;

export const htmlLang: Record<Locale, string> = { fr: 'fr-BJ', en: 'en' };
export const ogLocale: Record<Locale, string> = { fr: 'fr_FR', en: 'en_US' };

/** Lien WhatsApp de la WJGET avec message prérempli. */
export function whatsappLink(lang: Locale, message?: string): string {
  const text = message ?? site.contact.whatsappMessage[lang];
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Lien WhatsApp de Kanvo Studio (bandeau du concept). */
export function kanvoLink(lang: Locale): string {
  const text = lang === 'fr'
    ? 'Bonjour Kanvo Studio, je viens de voir le concept de site pour la WJGET.'
    : 'Hello Kanvo Studio, I have just seen the website concept for WJGET.';
  return `https://wa.me/${site.kanvoWhatsapp}?text=${encodeURIComponent(text)}`;
}
