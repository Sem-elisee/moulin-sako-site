export type NavLink = { label: string; href: string };

export type ProcessStep = {
  id: string;
  label: string;
  title: string;
  text: string;
  image: string;
  metric: string;
  metricLabel: string;
};

export type Metric = { number: string; unit: string; label: string };

export type Commitment = { number: string; title: string; text: string };

export const contact = {
  email: 'contact@moulinsako.ci',
  phoneLabel: '(+225) 05 76 651 927',
  phoneHref: 'tel:+2250576651927',
  address: ['Nouvelle Zone Industrielle', 'Yopougon PK24, Abidjan'],
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Zone+Industrielle+Yopougon+PK24+Abidjan',
};

export const navLinks: NavLink[] = [
  { label: 'Vision', href: '#vision' },
  { label: 'Industrie', href: '#industrie' },
  { label: 'Processus', href: '#processus' },
  { label: 'Engagements', href: '#engagements' },
];

export const menuLinks: NavLink[] = [...navLinks, { label: 'Contact', href: '#contact' }];

/** Sections suivies pour mettre en évidence le lien actif dans la navigation */
export const trackedSections = ['accueil', 'vision', 'industrie', 'processus', 'engagements', 'contact'] as const;

export const tickerItems = [
  '250 tonnes / jour',
  '15 000 tonnes de stockage',
  '6 silos',
  'Yopougon PK24',
  '250 tonnes / jour',
  '15 000 tonnes de stockage',
  '6 silos',
];

export const industryMetrics: Metric[] = [
  { number: '250', unit: 'T / jour', label: 'Capacité de mouture' },
  { number: '15K', unit: 'tonnes', label: 'Stockage céréalier' },
  { number: '06', unit: 'silos', label: 'Infrastructure dédiée' },
  { number: '2026', unit: '', label: 'Mise en service' },
];

export const processSteps: ProcessStep[] = [
  {
    id: '01',
    label: 'Sélection',
    title: 'Le bon grain, dès l’origine.',
    text: 'Nous sélectionnons des blés adaptés aux usages des boulangers ivoiriens, avec une exigence constante sur chaque arrivage.',
    image: 'images/grain.webp',
    metric: '100%',
    metricLabel: 'blé tendre',
  },
  {
    id: '02',
    label: 'Contrôle',
    title: 'La précision comme standard.',
    text: 'En laboratoire, chaque lot est analysé. Humidité, qualité et performance boulangère sont vérifiées avant transformation.',
    image: 'images/v2/laboratoire.webp',
    metric: '24/7',
    metricLabel: 'contrôle qualité',
  },
  {
    id: '03',
    label: 'Transformation',
    title: 'Une technologie qui ne varie pas.',
    text: 'Notre outil nouvelle génération garantit une mouture régulière et une farine identique, sac après sac, fournée après fournée.',
    image: 'images/v2/controle.webp',
    metric: '250 T',
    metricLabel: 'par jour',
  },
  {
    id: '04',
    label: 'Distribution',
    title: 'Plus proche des boulangers.',
    text: 'Depuis Yopougon PK24, notre chaîne logistique assure disponibilité, proximité et réactivité sur le terrain.',
    image: 'images/v2/forklift.webp',
    metric: '15 000 T',
    metricLabel: 'de stockage',
  },
];

export const commitments: Commitment[] = [
  { number: '01', title: 'Produire ici', text: 'Transformer localement pour renforcer la souveraineté alimentaire ivoirienne.' },
  { number: '02', title: 'Garantir toujours', text: 'Assurer une qualité régulière grâce à la technologie et à la traçabilité.' },
  { number: '03', title: 'Grandir ensemble', text: 'Former des talents et accompagner durablement les artisans boulangers.' },
];
