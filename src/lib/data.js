// ── IMAGES ────────────────────────────────────────────
export const IMAGES = {
  showreelPoster: "https://images.unsplash.com/photo-1710244182004-1c708b3f146d?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000",
  team: [
    "https://images.unsplash.com/photo-1586732711591-12c04655338f?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
    "https://images.unsplash.com/photo-1598201116904-9613ee826e9a?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
    "https://images.unsplash.com/photo-1742440710453-d5db3a357362?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
  ],
  serviceEditorial: "https://images.unsplash.com/photo-1643255083197-18721220670e?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  serviceCharacter: "https://images.unsplash.com/photo-1639628735078-ed2f038a193e?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  serviceProduction: "https://images.unsplash.com/photo-1618172193763-c511deb635ca?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  serviceFormats: "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
};

// ── PORTFOLIO / WORK ──────────────────────────────────
export const WORK_ITEMS = [
  { id: 1, title: "L'Invisible",   client: "CINÉ CANAL",      type: "Documentaire animé",   year: "2025", image: "/images/image-1.jpeg", accent: "#00D4E5" },
  { id: 2, title: "Nova Brand",    client: "NOVA",            type: "Identité animée",       year: "2025", image: "/images/image-2.jpeg", accent: "#C838C1" },
  { id: 3, title: "Realm Trailer", client: "OKTO GAMES",      type: "Trailer jeu indép.",    year: "2024", image: "/images/image-3.jpeg", accent: "#00D4E5" },
  { id: 4, title: "Atlas Series",  client: "ATLAS TV",        type: "Série animée",          year: "2024", image: "/images/image-4.jpeg", accent: "#C838C1" },
  { id: 5, title: "Vertigo Clip",  client: "LABEL VERTIGO",   type: "Clip musical animé",    year: "2024", image: "/images/image-5.jpeg", accent: "#00D4E5" },
  { id: 6, title: "Maki Launch",   client: "MAKI BRANDS",     type: "Publicité digitale",    year: "2023", image: "/images/image-6.jpeg", accent: "#C838C1" },
  { id: 7, title: "Helio Explainer", client: "HELIO",         type: "Vidéo explicative",     year: "2023", image: "/images/image-7.jpeg", accent: "#00D4E5" },
  { id: 8, title: "Pulsar Pitch",  client: "PULSAR",          type: "Pitch startup",         year: "2023", image: "/images/image-8.jpeg", accent: "#C838C1" },
];

// ── CLIENTS ───────────────────────────────────────────
export const CLIENTS = [
  "CINÉ CANAL", "NOVA", "OKTO GAMES", "ATLAS TV",
  "LABEL VERTIGO", "MAKI BRANDS", "HELIO", "PULSAR",
  "STUDIOTEK", "WAVEFORM", "BLOOM MEDIA", "OPENFIELD",
];

// ── SERVICES ──────────────────────────────────────────
export const SERVICES = [
  {
    slug: "editorial",
    num: "01",
    title: "Éditorial & Récit",
    accent: "L'histoire avant tout",
    short: "Du brief à la narration complète.",
    description:
      "Nous partons d'une idée, d'un brief ou d'un concept pour construire une véritable narration. Recherche et développement d'univers, écriture et structuration du récit, création de concepts visuels, définition du ton, du style et de l'identité graphique. Chaque projet est pensé pour transmettre un message clair et créer une connexion avec son audience.",
    deliverables: ["Recherche & développement d'univers", "Écriture & structuration du récit", "Création de concepts visuels", "Définition du ton & style", "Identité graphique"],
    image: IMAGES.serviceEditorial,
  },
  {
    slug: "character-da",
    num: "02",
    title: "Character & Direction Artistique",
    accent: "Des mondes qui vous ressemblent",
    short: "Personnages, univers visuels, storyboard.",
    description:
      "Nous imaginons des personnages, des environnements et des styles graphiques adaptés à chaque production. Design de personnages, création d'univers visuels, conception de décors, recherches graphiques et storyboard. L'objectif : créer une identité visuelle reconnaissable et cohérente.",
    deliverables: ["Design de personnages", "Création d'univers visuels", "Conception de décors", "Recherches graphiques", "Storyboard"],
    image: IMAGES.serviceCharacter,
  },
  {
    slug: "production",
    num: "03",
    title: "Production & Animation",
    accent: "Du storyboard à l'écran",
    short: "Animation 2D, motion design, finitions.",
    description:
      "Gougo Studio réalise des contenus animés de différents formats : films d'animation, séries, documentaires animés, contenus narratifs, vidéos promotionnelles et publicités digitales. Du mouvement des personnages au montage final, chaque détail participe à la construction de l'expérience.",
    deliverables: ["Films & séries d'animation", "Documentaires animés", "Motion design & FX", "Sound design & mixage", "Masters multi-formats"],
    image: IMAGES.serviceProduction,
  },
  {
    slug: "formats",
    num: "04",
    title: "Formats & Diffusion",
    accent: "Pensé pour être vu partout",
    short: "Déclinaisons multi-plateformes, social, mobile.",
    description:
      "Un film n'existe que s'il est vu. Nous déclinons chaque production pour ses canaux de diffusion : formats verticaux, teasers, boucles social, sous-titrage, versions multilingues. Campagnes mobiles, publicités réseaux sociaux, lancement de produits, contenus courts performants.",
    deliverables: ["Déclinaisons 16:9 / 9:16 / 1:1", "Teasers & cutdowns", "Boucles & GIFs social", "Sous-titrage & localisation", "Kit de diffusion"],
    image: IMAGES.serviceFormats,
  },
];

// ── FORMATS / TYPES ───────────────────────────────────
export const FORMATS = [
  {
    num: "01",
    title: "Documentaires animés",
    desc: "Mettre en image des histoires réelles, des témoignages ou des sujets complexes grâce à une approche visuelle accessible et immersive.",
    tags: ["Archives", "Science", "Témoignages"],
  },
  {
    num: "02",
    title: "Séries & contenus narratifs",
    desc: "Créer des univers originaux destinés au divertissement, aux plateformes numériques ou aux projets éditoriaux.",
    tags: ["Fiction", "Platformes", "Éditorial"],
  },
  {
    num: "03",
    title: "Films promotionnels & Ad Creatives",
    desc: "Concevoir des vidéos publicitaires dynamiques : campagnes mobiles, publicités réseaux sociaux, lancement de produits, contenus courts performants.",
    tags: ["Pub", "Social Ads", "Lancement"],
  },
  {
    num: "04",
    title: "Vidéos explicatives animées",
    desc: "Simplifier des concepts complexes grâce à l'animation : présentation de services, vulgarisation technologique, démonstration produit.",
    tags: ["Tech", "B2B", "Pédagogie"],
  },
  {
    num: "05",
    title: "Présentations de startups",
    desc: "Aider les jeunes entreprises à présenter leur vision : pitch vidéo, présentation investisseurs, storytelling de marque.",
    tags: ["Pitch", "Levée de fonds", "Branding"],
  },
  {
    num: "06",
    title: "Trailers de jeux indépendants",
    desc: "Créer des bandes-annonces immersives : présentation d'univers, mise en valeur du gameplay, création d'ambiance, teasers promotionnels.",
    tags: ["Gaming", "Indépendant", "Cinématique"],
  },
  {
    num: "07",
    title: "Contenus réseaux sociaux",
    desc: "Produire des formats courts adaptés aux plateformes : vidéos verticales, animations sociales, contenus de marque, formats engageants.",
    tags: ["Vertical", "Short-form", "Marque"],
  },
];

// ── PROCESS STEPS ─────────────────────────────────────
export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Immersion",
    desc: "On écoute, on creuse, on comprend votre univers, vos enjeux et votre audience. Un brief bien posé, c'est 50% du film.",
    duration: "1 semaine",
  },
  {
    num: "02",
    title: "Écriture & Concept",
    desc: "Concept, angle, script, voix off. On construit le récit, développe l'univers et définit le style visuel avec vous avant de dessiner la moindre image.",
    duration: "1–2 semaines",
  },
  {
    num: "03",
    title: "Direction artistique",
    desc: "Moodboards, styleframes, character design, conception de décors. Le territoire visuel du film prend forme et devient tangible.",
    duration: "2 semaines",
  },
  {
    num: "04",
    title: "Storyboard & Animatique",
    desc: "Le film se dessine plan par plan. L'animatique pose le rythme, le montage et la musique de référence.",
    duration: "2 semaines",
  },
  {
    num: "05",
    title: "Production & Animation",
    desc: "Animation, compositing, effets. Chaque frame passe par notre contrôle qualité. Vous suivez l'avancement en continu.",
    duration: "3–6 semaines",
  },
  {
    num: "06",
    title: "Finitions & Livraison",
    desc: "Sound design, mixage, étalonnage, déclinaisons de formats. Vous recevez un kit complet prêt à diffuser sur toutes les plateformes.",
    duration: "1 semaine",
  },
];

// ── TEAM ──────────────────────────────────────────────
export const TEAM = [
  { name: "Nadia Gou", role: "Fondatrice & Directrice de création", image: IMAGES.team[0] },
  { name: "Léo Marchal", role: "Directeur d'animation", image: IMAGES.team[1] },
  { name: "Sara Bennani", role: "Productrice exécutive", image: IMAGES.team[2] },
];

// ── VALUES ────────────────────────────────────────────
export const VALUES = [
  {
    num: "01",
    title: "L'histoire au cœur",
    desc: "La technologie accompagne la création, mais l'histoire reste au cœur du projet. Si le récit ne tient pas, on recommence.",
  },
  {
    num: "02",
    title: "L'exigence du détail",
    desc: "Chaque frame compte. Nous livrons quand c'est juste, pas quand c'est acceptable.",
  },
  {
    num: "03",
    title: "Transparence totale",
    desc: "Budgets clairs, plannings tenus, avancement partagé en continu. Pas de zone d'ombre entre nous et vous.",
  },
  {
    num: "04",
    title: "Audace visuelle",
    desc: "Nous refusons le générique. Chaque projet mérite une identité visuelle qui n'existe pas encore.",
  },
];

// ── STATS ─────────────────────────────────────────────
export const STATS = [
  { value: 87, suffix: "+", label: "Projets livrés" },
  { value: 42, suffix: "", label: "Clients accompagnés" },
  { value: 9, suffix: "", label: "Années de studio" },
  { value: 12, suffix: "", label: "Prix & sélections" },
];

// ── FORM OPTIONS ──────────────────────────────────────
export const PROJECT_TYPES = [
  "Documentaire animé", "Série", "Publicité digitale",
  "Vidéo explicative", "Pitch startup", "Trailer de jeu",
  "Contenu social", "Autre",
];
export const BUDGETS = ["< 5k €", "5–15k €", "15–30k €", "30–60k €", "> 60k €"];
export const TIMELINES = ["Urgent (< 1 mois)", "1–3 mois", "3–6 mois", "Flexible"];
