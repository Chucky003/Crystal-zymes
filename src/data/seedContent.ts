import {
  IndustrySection,
  ProductItem,
  ResourceItem,
  SiteSettings
} from '../types/crystalZymes';

export const BRAND_ASSETS = {
  logo: '/assets/aistudio/1776109735876_79b01655.jpg',
  heroScientist: '/src/assets/images/hero_biotech_scientist_1797173712066.jpg',
  labResearch: '/src/assets/images/lab_scientist_research_1797173712170.jpg',
  dairyYoghurt: '/src/assets/images/dairy_yoghurt_bowl_1797173714713.jpg',
  brewingTanks: '/src/assets/images/brewing_beverage_tanks_1797173713282.jpg',
  bakeryBread: '/src/assets/images/bakery_bread_loaves_1797173712696.jpg',
  bioreactorFacility: '/src/assets/images/industrial_bioreactor_facility_1797173713269.jpg',
  detergentCleaning: '/src/assets/images/detergent_cleaning_bottles_1797175406328.jpg',
  animalFeed: '/src/assets/images/animal_feed_pellets_1797175406327.jpg',
  microbialCultures: '/src/assets/images/microbial_cultures_blue_1797175406908.jpg',
  dairyEnzymePowder: '/src/assets/images/dairy_enzyme_powder_1797175407083.jpg',
  foodEnzymeAmber: '/src/assets/images/food_enzyme_amber_1797175407619.jpg',
  contactConsultation: '/src/assets/images/contact_consultation_hands_1797175406507.jpg'
} as const;

export const VISUAL_KEY_IMAGE_MAP: Record<string, string> = {
  'dairy-fermented-foods': BRAND_ASSETS.dairyYoghurt,
  'brewing-beverage': BRAND_ASSETS.brewingTanks,
  'food-processing-bakery': BRAND_ASSETS.bakeryBread,
  'detergent-cleaning': BRAND_ASSETS.detergentCleaning,
  'animal-feed-nutrition': BRAND_ASSETS.animalFeed,
  'microbial-cultures': BRAND_ASSETS.microbialCultures,
  'dairy-enzymes': BRAND_ASSETS.dairyEnzymePowder,
  'food-processing-enzymes': BRAND_ASSETS.foodEnzymeAmber,
  'brewing-enzymes': BRAND_ASSETS.brewingTanks,
  'detergent-enzymes': BRAND_ASSETS.detergentCleaning,
  'animal-feed-enzymes': BRAND_ASSETS.animalFeed,
  'contact-consultation': BRAND_ASSETS.contactConsultation
};

export const DEFAULT_NOTIFICATION_DESTINATION = 'champcryst@gmail.com';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: 'Crystal Zymes',
  tagline: 'Advancing Industries Through Science & Innovation.',
  introDescription:
    'Crystal Zymes provides specialised enzymes, microbial cultures and industrial ingredients to manufacturers. We focus on helping businesses identify suitable product solutions and supporting their production requirements.',
  mission:
    'To provide innovative enzyme, microbial and specialised ingredient solutions that support manufacturing efficiency, product quality and industrial development.',
  vision:
    'To become a trusted biotechnology and industrial ingredient solutions partner for manufacturers across Africa and beyond.',
  telephone: '09015561889',
  whatsappNumber: '09015561889',
  whatsappUrl: 'https://wa.me/2349015561889',
  publicEmail: 'champcryst@gmail.com',
  linkedinUrl: '',
  twitterUrl: '',
  facebookUrl: '',
  instagramUrl: ''
};

export const DEFAULT_INDUSTRIES: IndustrySection[] = [
  {
    id: 'dairy-fermented-foods',
    title: 'Dairy & Fermented Foods',
    slug: 'dairy-fermented-foods',
    summary:
      'Starter cultures, probiotic cultures, dairy enzymes and cheese-making solutions for consistent fermentation.',
    description:
      'Crystal Zymes supplies specialised microbial starter cultures and dairy enzymes tailored to commercial yoghurt, fermented milk, and cheese production lines. Our solutions support reliable fermentation performance, smooth texture, and batch-to-batch product consistency.',
    applications: [
      'Yoghurt production',
      'Greek yoghurt',
      'Drinkable yoghurt',
      'Cheese production',
      'Fermentation',
      'Dairy processing'
    ],
    relatedCategories: [
      'Yoghurt starter cultures',
      'Probiotic cultures',
      'Cheese cultures',
      'Dairy enzymes',
      'Lactase and other suitable dairy processing enzymes'
    ],
    visualKey: 'dairy-fermented-foods',
    imageUrl: BRAND_ASSETS.dairyYoghurt,
    displayOrder: 1
  },
  {
    id: 'brewing-beverage',
    title: 'Brewing & Beverage',
    slug: 'brewing-beverage',
    summary:
      'Brewing enzymes, amylases, proteases and beverage processing solutions for fermentation and clarification.',
    description:
      'We provide industrial brewing and beverage enzymes designed to assist starch conversion, protein management, wort filtration, and clarification across commercial brewing and non-alcoholic beverage manufacturing.',
    applications: [
      'Brewing',
      'Fermentation',
      'Starch conversion',
      'Beverage processing'
    ],
    relatedCategories: [
      'Brewing enzymes',
      'Amylase',
      'Protease',
      'Other verified beverage processing enzymes'
    ],
    visualKey: 'brewing-beverage',
    imageUrl: BRAND_ASSETS.brewingTanks,
    displayOrder: 2
  },
  {
    id: 'food-processing-bakery',
    title: 'Food Processing & Bakery',
    slug: 'food-processing-bakery',
    summary:
      'Baking enzymes, starch processing enzymes and specialised food manufacturing ingredients.',
    description:
      'Our food processing and bakery enzyme portfolio supports commercial bakeries and food manufacturers with reliable dough handling, crumb structure, starch modification, and ingredient functionality.',
    applications: [
      'Bread production',
      'Bakery processing',
      'Dough handling',
      'Starch processing',
      'Food manufacturing'
    ],
    relatedCategories: [
      'Amylase',
      'Protease',
      'Lipase',
      'Pectinase',
      'Other verified food processing enzymes'
    ],
    visualKey: 'food-processing-bakery',
    imageUrl: BRAND_ASSETS.bakeryBread,
    displayOrder: 3
  },
  {
    id: 'detergent-cleaning',
    title: 'Detergent & Cleaning',
    slug: 'detergent-cleaning',
    summary:
      'Proteases, amylases, lipases and cellulases for modern laundry detergent and industrial cleaning formulations.',
    description:
      'Crystal Zymes provides detergent-grade enzymes that assist formulators in addressing protein, starch, lipid, and cellulose-based soils across household laundry detergents and industrial cleaning products.',
    applications: [
      'Laundry detergents',
      'Cleaning formulations',
      'Stain removal applications',
      'Industrial cleaning products'
    ],
    relatedCategories: ['Protease', 'Amylase', 'Lipase', 'Cellulase'],
    visualKey: 'detergent-cleaning',
    imageUrl: BRAND_ASSETS.detergentCleaning,
    displayOrder: 4
  },
  {
    id: 'animal-feed-nutrition',
    title: 'Animal Feed & Nutrition',
    slug: 'animal-feed-nutrition',
    summary:
      'Feed enzymes such as phytase and xylanase to support grain processing and nutrient utilisation.',
    description:
      'We supply feed enzyme solutions that support commercial feed mills in improving nutrient availability from plant-based feed ingredients and supporting consistent feed manufacturing performance.',
    applications: [
      'Feed formulation',
      'Grain processing',
      'Feed manufacturing',
      'Nutrient utilisation'
    ],
    relatedCategories: ['Phytase', 'Xylanase', 'Other verified feed enzymes'],
    visualKey: 'animal-feed-nutrition',
    imageUrl: BRAND_ASSETS.animalFeed,
    displayOrder: 5
  }
];

export const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: 'microbial-cultures',
    name: 'Microbial Cultures',
    categorySlug: 'microbial-cultures',
    description:
      'Specialised yoghurt starter cultures, probiotic cultures, and cheese fermentation cultures selected to support dependable acidification, flavour development, and texture consistency in dairy manufacturing.',
    applications: [
      'Set and stirred yoghurt production',
      'Greek and strained yoghurt',
      'Drinkable fermented milk beverages',
      'Commercial cheese fermentation'
    ],
    specifications: 'Contact us for product specifications.',
    packaging: 'Contact us for product specifications.',
    storage: 'Contact us for product specifications.',
    dataSheetUrl: '',
    visualKey: 'microbial-cultures',
    imageUrl: BRAND_ASSETS.microbialCultures,
    displayOrder: 1,
    isPublished: true
  },
  {
    id: 'dairy-enzymes',
    name: 'Dairy Enzymes',
    categorySlug: 'dairy-enzymes',
    description:
      'Targeted dairy processing enzymes including lactase and coagulation solutions designed to support lactose hydrolysis, curd formation, and consistent dairy product quality.',
    applications: [
      'Lactose-reduced milk and yoghurt',
      'Cheese curd formation and ripening',
      'Fermented dairy processing',
      'Sweet whey and dairy standardisation'
    ],
    specifications: 'Contact us for product specifications.',
    packaging: 'Contact us for product specifications.',
    storage: 'Contact us for product specifications.',
    dataSheetUrl: '',
    visualKey: 'dairy-enzymes',
    imageUrl: BRAND_ASSETS.dairyEnzymePowder,
    displayOrder: 2,
    isPublished: true
  },
  {
    id: 'food-processing-enzymes',
    name: 'Food Processing Enzymes',
    categorySlug: 'food-processing-enzymes',
    description:
      'Industrial amylase, protease, lipase, and pectinase enzyme solutions supporting commercial bakery production, dough conditioning, starch modification, and fruit or food processing.',
    applications: [
      'Commercial bread and bakery dough handling',
      'Starch liquefaction and saccharification',
      'Protein modification in food manufacturing',
      'Juice extraction and pectin breakdown'
    ],
    specifications: 'Contact us for product specifications.',
    packaging: 'Contact us for product specifications.',
    storage: 'Contact us for product specifications.',
    dataSheetUrl: '',
    visualKey: 'food-processing-enzymes',
    imageUrl: BRAND_ASSETS.foodEnzymeAmber,
    displayOrder: 3,
    isPublished: true
  },
  {
    id: 'brewing-enzymes',
    name: 'Brewing Enzymes',
    categorySlug: 'brewing-enzymes',
    description:
      'Specialised brewing and beverage enzymes including amylases and proteases formulated to support mashing efficiency, starch conversion, fermentation consistency, and wort clarity.',
    applications: [
      'Malt and adjunct starch conversion',
      'Wort viscosity and filtration support',
      'Fermentation attenuation management',
      'Beverage clarification and stability'
    ],
    specifications: 'Contact us for product specifications.',
    packaging: 'Contact us for product specifications.',
    storage: 'Contact us for product specifications.',
    dataSheetUrl: '',
    visualKey: 'brewing-enzymes',
    imageUrl: BRAND_ASSETS.brewingTanks,
    displayOrder: 4,
    isPublished: true
  },
  {
    id: 'detergent-enzymes',
    name: 'Detergent Enzymes',
    categorySlug: 'detergent-enzymes',
    description:
      'Detergent-compatible protease, amylase, lipase, and cellulase solutions formulated for powder and liquid laundry detergents as well as institutional and industrial cleaning products.',
    applications: [
      'Powder and liquid laundry detergents',
      'Protein, starch, and lipid stain removal',
      'Fabric care and surface maintenance',
      'Industrial and commercial cleaning formulations'
    ],
    specifications: 'Contact us for product specifications.',
    packaging: 'Contact us for product specifications.',
    storage: 'Contact us for product specifications.',
    dataSheetUrl: '',
    visualKey: 'detergent-enzymes',
    imageUrl: BRAND_ASSETS.detergentCleaning,
    displayOrder: 5,
    isPublished: true
  },
  {
    id: 'animal-feed-enzymes',
    name: 'Animal Feed Enzymes',
    categorySlug: 'animal-feed-enzymes',
    description:
      'Feed-grade phytase, xylanase, and complementary enzyme solutions engineered to assist feed manufacturers with nutrient utilisation and grain processing efficiency.',
    applications: [
      'Poultry and livestock feed formulation',
      'Phosphorus and mineral release via phytase',
      'Cereal grain viscosity management via xylanase',
      'Commercial feed mill manufacturing'
    ],
    specifications: 'Contact us for product specifications.',
    packaging: 'Contact us for product specifications.',
    storage: 'Contact us for product specifications.',
    dataSheetUrl: '',
    visualKey: 'animal-feed-enzymes',
    imageUrl: BRAND_ASSETS.animalFeed,
    displayOrder: 6,
    isPublished: true
  }
];

export const DEFAULT_RESOURCES: ResourceItem[] = [
  {
    id: 'microbial-cultures-yoghurt-production',
    title: 'Understanding Microbial Cultures in Yoghurt Production',
    slug: 'microbial-cultures-yoghurt-production',
    type: 'Technical Articles',
    summary:
      'An overview of how starter and probiotic cultures contribute to acidification, body, texture, and sensory consistency across yoghurt production formats.',
    content:
      'Microbial starter cultures are central to commercial yoghurt and fermented milk production. By converting lactose into lactic acid under controlled temperature conditions, starter cultures help establish the characteristic gel structure, acidity profile, and flavour balance of set, stirred, Greek, and drinkable yoghurt.\n\nWhen selecting a starter culture system, dairy processors evaluate production format, target viscosity, fermentation equipment, and cold-chain distribution conditions. Crystal Zymes works with dairy manufacturers to help match suitable starter and probiotic cultures to specific processing parameters and product goals.\n\nContact our technical team to discuss culture options and request verified product documentation for your facility.',
    pdfUrl: '',
    pdfFileName: '',
    readingTime: '4 min read',
    isPublished: true
  },
  {
    id: 'role-of-enzymes-food-processing',
    title: 'The Role of Enzymes in Food Processing',
    slug: 'role-of-enzymes-food-processing',
    type: 'Technical Articles',
    summary:
      'How amylases, proteases, lipases, and pectinases support dough handling, starch conversion, and consistent industrial food production.',
    content:
      'Enzymes serve as biological catalysts across modern food and bakery processing, enabling manufacturers to achieve targeted functional changes under mild operating conditions. In commercial baking, specific amylases and lipases assist dough machinability, gas retention, and crumb uniformity.\n\nIn broader food manufacturing, proteases help modulate protein functionality while pectinases facilitate clarification and yield during fruit and plant processing. Selecting the appropriate enzyme depends on substrate composition, process temperature, pH, and desired finished product attributes.\n\nReach out to Crystal Zymes for application-focused guidance tailored to your food processing line.',
    pdfUrl: '',
    pdfFileName: '',
    readingTime: '5 min read',
    isPublished: true
  },
  {
    id: 'enzymes-detergent-formulations',
    title: 'How Enzymes Support Detergent Formulations',
    slug: 'enzymes-detergent-formulations',
    type: 'Technical Articles',
    summary:
      'A practical introduction to proteases, amylases, lipases, and cellulases in household laundry and industrial cleaning products.',
    content:
      'Modern detergent formulations combine surfactants, builders, and targeted enzymes to address diverse stain profiles efficiently. Each enzyme class targets specific soil components: proteases act on proteinaceous residues, amylases break down starch-based soils, lipases assist with fats and oils, and cellulases support fabric surface care.\n\nFormulators balance enzyme compatibility with surfactant systems, pH ranges, and storage stability requirements. Crystal Zymes supports detergent manufacturers in identifying suitable enzyme grades for powder, liquid, and industrial cleaning applications.',
    pdfUrl: '',
    pdfFileName: '',
    readingTime: '4 min read',
    isPublished: true
  },
  {
    id: 'understanding-enzymes-brewing',
    title: 'Understanding Enzymes in Brewing',
    slug: 'understanding-enzymes-brewing',
    type: 'Technical Articles',
    summary:
      'Supporting starch conversion, mash filterability, and fermentation consistency in commercial brewing and beverage operations.',
    content:
      'Commercial breweries and beverage producers rely on enzymatic activity during mashing and fermentation to convert complex starches into fermentable sugars and manage wort viscosity. When processing varied malt qualities or unmalted grain adjuncts, supplemental brewing enzymes such as amylases and proteases help maintain predictable extract yields and lautering performance.\n\nCrystal Zymes supplies beverage and brewing enzyme solutions alongside practical technical support to help operations maintain consistent brewing outcomes.',
    pdfUrl: '',
    pdfFileName: '',
    readingTime: '4 min read',
    isPublished: true
  },
  {
    id: 'role-of-phytase-animal-feed',
    title: 'The Role of Phytase in Animal Feed',
    slug: 'role-of-phytase-animal-feed',
    type: 'Technical Articles',
    summary:
      'How feed enzymes such as phytase and xylanase support nutrient utilisation and commercial feed formulation.',
    content:
      'Plant-based feed ingredients contain phosphorus bound in phytate structures that monogastric livestock cannot efficiently digest on their own. Phytase enzymes hydrolyse phytate, helping release bound phosphorus and supporting improved nutrient utilisation in formulated feeds.\n\nAlongside xylanase and complementary feed enzymes, phytase plays an important role in commercial feed manufacturing and grain processing. Contact Crystal Zymes to discuss verified feed enzyme specifications for your feed mill requirements.',
    pdfUrl: '',
    pdfFileName: '',
    readingTime: '4 min read',
    isPublished: true
  },
  {
    id: 'industrial-biotechnology-modern-manufacturing',
    title: 'Industrial Biotechnology and Modern Manufacturing',
    slug: 'industrial-biotechnology-modern-manufacturing',
    type: 'Technical Articles',
    summary:
      'Exploring how specialised enzymes and microbial solutions help manufacturers improve process consistency and resource efficiency.',
    content:
      'Industrial biotechnology applies biological catalysts and carefully selected microbial cultures to solve practical manufacturing challenges across food, beverage, detergent, and animal nutrition sectors. By working specifically on targeted substrates, enzymes and cultures help producers achieve reliable quality, consistent processing, and adaptable formulations.\n\nAt Crystal Zymes, we bridge high-standard biotechnology sourcing with responsive application guidance for manufacturers across Nigeria and beyond.',
    pdfUrl: '',
    pdfFileName: '',
    readingTime: '5 min read',
    isPublished: true
  },
  {
    id: 'application-guide-enzyme-selection',
    title: 'Application Guide: Identifying Suitable Enzymes & Cultures',
    slug: 'application-guide-enzyme-selection',
    type: 'Application Guides',
    summary:
      'Key process questions to prepare—substrate, operating temperature, pH range, and target outcome—when consulting our technical team.',
    content:
      'To recommend the most suitable enzyme or microbial culture for your manufacturing process, our technical team evaluates several operational parameters:\n\n1. Target industry application and raw material profile.\n2. Operating temperature window and process residence time.\n3. Process pH and formulation compatibility.\n4. Desired finished product attributes and packaging format.\n\nShare these details via our Business Enquiry Form or WhatsApp channel so we can coordinate verified product options and documentation.',
    pdfUrl: '',
    pdfFileName: '',
    readingTime: '3 min read',
    isPublished: true
  },
  {
    id: 'product-data-sheets-documentation',
    title: 'Product Data Sheets & Technical Documentation Requests',
    slug: 'product-data-sheets-documentation',
    type: 'Product Data Sheets',
    summary:
      'Verified technical data sheets and product specifications are provided per product grade upon customer enquiry or uploaded by our technical team.',
    content:
      'Crystal Zymes only publishes verified product specifications and official technical data sheets supplied by our manufacturing partners. Downloadable PDF documents appear directly on this page whenever an official specification sheet is attached.\n\nIf a specific product data sheet is not yet listed for direct download, please submit a quotation or technical documentation enquiry via our Contact Us page or reach us on 09015561889.',
    pdfUrl: '',
    pdfFileName: '',
    readingTime: '2 min read',
    isPublished: true
  },
  {
    id: 'faq-product-sourcing-support',
    title: 'How does Crystal Zymes support product selection and technical troubleshooting?',
    slug: 'faq-product-sourcing-support',
    type: 'Frequently Asked Questions',
    summary:
      'Learn how our team assists manufacturers in identifying suitable enzyme and microbial culture solutions.',
    content:
      'Crystal Zymes combines reliable B2B product supply with application-focused guidance. When you reach out with your manufacturing process requirements, our team discusses your target application, raw materials, and production setup to help identify suitable enzymes, microbial cultures, or industrial ingredients.',
    pdfUrl: '',
    pdfFileName: '',
    readingTime: '2 min read',
    isPublished: true
  },
  {
    id: 'faq-specifications-quotations',
    title: 'How can our procurement team request specifications, packaging details, and quotations?',
    slug: 'faq-specifications-quotations',
    type: 'Frequently Asked Questions',
    summary:
      'Steps to obtain verified product specifications, packaging options, storage requirements, and B2B pricing.',
    content:
      'Crystal Zymes operates strictly as a B2B industrial biotechnology supplier rather than an online retail storefront. To receive verified specifications, packaging formats, storage guidance, and commercial quotations tailored to your order volume, please submit our Business Enquiry Form, call 09015561889, or message us on WhatsApp.',
    pdfUrl: '',
    pdfFileName: '',
    readingTime: '2 min read',
    isPublished: true
  }
];
