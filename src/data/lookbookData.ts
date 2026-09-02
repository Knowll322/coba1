import type { ChapterMeta, LookItem } from '../types/lookbook';

export const CHAPTERS_DATA: Record<string, ChapterMeta> = {
  liftoff: {
    id: 'liftoff',
    index: '01',
    title: 'LIFTOFF',
    subtitle: 'SOLAR CAMPAIGN & CELESTIAL PROTOCOLS',
    themeColor: '#F2C238',
    textColor: '#1A1A1A',
    accentColor: '#E54B2A',
    description: 'The ignition of radiant form. Celestial geometries meets 70s space-age optimism, captured under blinding solar exposure.',
    coordinates: '34°03\'N · 118°14\'W / ORBIT 01',
  },
  machine: {
    id: 'machine',
    index: '02',
    title: 'THE MACHINE',
    subtitle: 'BRUTALIST TAILORING & RIGID ARCHITECTURES',
    themeColor: '#E54B2A',
    textColor: '#FAF6EE',
    accentColor: '#F2C238',
    description: 'A study in uncompromising precision. Sharp structural shoulder ridges, industrial paneling, and tailored armatures designed for tectonic movement.',
    coordinates: '52°31\'N · 13°24\'E / FACILITY 04',
  },
  current: {
    id: 'current',
    index: '03',
    title: 'DEEP CURRENT',
    subtitle: 'BIOMIMETIC DRAPERY & HYDRO-DYNAMIC SILHOUETTES',
    themeColor: '#1F7275',
    textColor: '#FAF6EE',
    accentColor: '#E63988',
    description: 'Liquid geometries responding to atmospheric drift. Sheer membrane pleats, weightless tech-silk organza, and abyssal oceanic resonance.',
    coordinates: '35°41\'N · 139°41\'E / TRENCH 07',
  },
  transmission: {
    id: 'transmission',
    index: '04',
    title: 'TRANSMISSION',
    subtitle: 'THE MANIFESTO & FREQUENCY TERMINAL',
    themeColor: '#1A1A1A',
    textColor: '#FAF6EE',
    accentColor: '#E63988',
    description: 'The philosophy of retro-futurism. We do not dress the present; we fabricate archaeological artifacts of an impossible tomorrow.',
    coordinates: '00°00\'N · 00°00\'E / DEEP SPACE',
  }
};

export const LOOKS_DATA: LookItem[] = [
  // CHAPTER 01: LIFTOFF (Solar Gold)
  {
    id: 'look-01',
    chapter: 'liftoff',
    lookNumber: 'LOOK 01 // SOLARIS CAPE',
    title: 'THE HELIOS DRAPE',
    subtitle: 'Sculptural Gold Anodized Membrane & Sunburst Pleats',
    silhouetteType: 'Volumetric Kinetic Mantle',
    fabric: '24k Vapor-Deposited Silk Organza & Aerospace Mylar Interlining',
    colorTone: '#F2C238',
    accentColor: '#E54B2A',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
    highResImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2000&auto=format&fit=crop',
    duotoneClass: 'duotone-gold',
    editorialText: 'A silhouette sculpted by solar wind. The Helios Drape catches perpendicular light, refracting amber warmth through microscopic crystalline coatings.',
    details: [
      '360-degree laser-scored radiant pleating',
      'Articulated brass collar with magnetic orbital closure',
      'Hand-finished hemline calibrated for zero-gravity fall'
    ],
    specs: {
      weight: '340g / Featherlight',
      temperatureIndex: '18°C — 42°C Reflective',
      structureRating: 'Semi-Rigid Fluidity',
      edition: 'Numbered Atelier · 08 Units'
    },
    coordinates: 'VECTOR 01.44 // SOLAR POINT',
    year: 'SEASON 2026.01'
  },
  {
    id: 'look-02',
    chapter: 'liftoff',
    lookNumber: 'LOOK 02 // ZENITH TUNIC',
    title: 'AEROSPACE MONOLITH',
    subtitle: 'Tailored Solar Vestment with Radial Darting',
    silhouetteType: 'Hyper-Extended Columnar Form',
    fabric: 'Dense Wool-Flax Twill & Polished Copper Wire Inlay',
    colorTone: '#F2C238',
    accentColor: '#1A1A1A',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
    highResImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000&auto=format&fit=crop',
    duotoneClass: 'duotone-gold',
    editorialText: 'Stripped of decorative excess, the Zenith Tunic references brutalist launch structures. Sharp darting aligns along celestial meridian axes.',
    details: [
      'Reinforced internal canvas horsehair armature',
      'Asymmetric chest storm flap with hidden titanium snaps',
      'Contrasting charcoal binding throughout interior seams'
    ],
    specs: {
      weight: '620g / Medium Architectural',
      temperatureIndex: '12°C — 28°C',
      structureRating: 'Rigid Armor Form',
      edition: 'Numbered Atelier · 12 Units'
    },
    coordinates: 'VECTOR 01.89 // ZENITH',
    year: 'SEASON 2026.01'
  },

  // CHAPTER 02: THE MACHINE (Orange-Red)
  {
    id: 'look-03',
    chapter: 'machine',
    lookNumber: 'LOOK 03 // TECTONIC OVERCOAT',
    title: 'THE ENGINE COAT',
    subtitle: 'Brutalist Shouldered Trench with Modular Flanges',
    silhouetteType: 'Exoskeleton Trench Structure',
    fabric: 'Heavyweight Coated Gabardine & Vulcanized Technical Rubber',
    colorTone: '#E54B2A',
    accentColor: '#FAF6EE',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop',
    highResImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=2000&auto=format&fit=crop',
    duotoneClass: 'duotone-orange',
    editorialText: 'Constructed like industrial ductwork, the Engine Coat encases the body in an impenetrable protective envelope without restricting forward kinetic thrust.',
    details: [
      'Modular geometric storm collar with dual position latch',
      'Underarm venting bellows inspired by cooling turbines',
      'Laser-etched technical calibration grid on back yoke'
    ],
    specs: {
      weight: '1150g / Heavy Armour',
      temperatureIndex: '-5°C — 20°C All-Weather',
      structureRating: 'Full Architectural Rigidity',
      edition: 'Numbered Atelier · 15 Units'
    },
    coordinates: 'SECTOR 02.12 // REDUCTION PLANT',
    year: 'SEASON 2026.02'
  },
  {
    id: 'look-04',
    chapter: 'machine',
    lookNumber: 'LOOK 04 // FRACTURE JACKET',
    title: 'THE CYBER-BLAZER',
    subtitle: 'Segmented Lapel Tailoring with Exposed Binding',
    silhouetteType: 'Angular Cropped Tailoring',
    fabric: 'Raw Japanese Selvedge Wool & Orange Ripstop Cordura',
    colorTone: '#E54B2A',
    accentColor: '#1F7275',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1200&auto=format&fit=crop',
    highResImage: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2000&auto=format&fit=crop',
    duotoneClass: 'duotone-orange',
    editorialText: 'A collision of Savile Row craftsmanship and Soviet space program utility. Sharp angular cuts split across the ribcage to reveal technical neon gussets.',
    details: [
      'Sharp razor-edge shoulder pagoda tailoring',
      'Concealed double-entry gear stowage pockets',
      'Heat-welded waterproof seam tapes in hazard orange'
    ],
    specs: {
      weight: '780g / Structured Weight',
      temperatureIndex: '10°C — 25°C',
      structureRating: 'Sculpted Silhouette',
      edition: 'Numbered Atelier · 10 Units'
    },
    coordinates: 'SECTOR 02.45 // PISTON HALL',
    year: 'SEASON 2026.02'
  },
  {
    id: 'look-05',
    chapter: 'machine',
    lookNumber: 'LOOK 05 // GANTRY SUIT',
    title: 'THE INDUSTRIAL BOILER',
    subtitle: 'Monolithic Jumpsuit with Integrated Webbing Harness',
    silhouetteType: 'Utilitarian Uniform Architecture',
    fabric: 'Waxed Canvas, Nomex Flame-Resistant Blend & Gunmetal Hardware',
    colorTone: '#E54B2A',
    accentColor: '#F2C238',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
    highResImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop',
    duotoneClass: 'duotone-orange',
    editorialText: 'A monolithic uniform for future orbital mechanics. Featuring tactical harness cinches that allow the wearer to customize drape from loose to razor-tight.',
    details: [
      'Full-length heavy duty two-way industrial zipper',
      'Kevlar reinforced knee and elbow articulation pads',
      'Custom cast anodized aluminum tension buckles'
    ],
    specs: {
      weight: '980g / Heavy Industrial',
      temperatureIndex: '5°C — 26°C',
      structureRating: 'Configurable Ergonomics',
      edition: 'Numbered Atelier · 14 Units'
    },
    coordinates: 'SECTOR 02.77 // CRANE DOCK',
    year: 'SEASON 2026.02'
  },

  // CHAPTER 03: DEEP CURRENT (Deep Teal)
  {
    id: 'look-06',
    chapter: 'current',
    lookNumber: 'LOOK 06 // ABYSSAL VEIL',
    title: 'THE SIREN ROBE',
    subtitle: 'Cascading Micro-Pleated Silk with Hydrofoil Train',
    silhouetteType: 'Liquid Biomimetic Wrap',
    fabric: 'Ultra-Fine Iridescent Habotai Silk & Seaweed Viscose Bio-Yarn',
    colorTone: '#1F7275',
    accentColor: '#E63988',
    image: 'https://assets.21st.dev/ascii-recipes/thumbnails/user_2nElBLvklOKlAURm6W1PTu6yYFh/0920f00b-2ec1-4cb9-87ec-5ba0d33c1d32.webp',
    highResImage: 'https://assets.21st.dev/ascii-recipes/thumbnails/user_2nElBLvklOKlAURm6W1PTu6yYFh/0920f00b-2ec1-4cb9-87ec-5ba0d33c1d32.webp',
    videoUrl: 'https://assets.21st.dev/ascii-recipes/videos/user_2nElBLvklOKlAURm6W1PTu6yYFh/ce2c1d6e-d203-4519-8bd5-8fabf950352b.mp4',
    videoPoster: 'https://assets.21st.dev/ascii-recipes/thumbnails/user_2nElBLvklOKlAURm6W1PTu6yYFh/0920f00b-2ec1-4cb9-87ec-5ba0d33c1d32.webp',
    duotoneClass: 'duotone-teal',
    editorialText: 'Inspired by benthic organisms thriving in pitch-black ocean trenches. The garment moves like liquid mercury, billowing with every micro-draft.',
    details: [
      'Over 14 meters of continuous bias-cut flowing fabric',
      'Hydrochromic subtle print that reveals deep navy motifs when misted',
      'Weightless raw edges hand-rolled in Kyoto ateliers'
    ],
    specs: {
      weight: '210g / Ultra Weightless',
      temperatureIndex: '20°C — 38°C Tropical',
      structureRating: 'Pure Fluid Motion',
      edition: 'Numbered Atelier · 06 Units'
    },
    coordinates: 'DEPTH -4200M // MARIANA DRIFT',
    year: 'SEASON 2026.03'
  },
  {
    id: 'look-07',
    chapter: 'current',
    lookNumber: 'LOOK 07 // HYDRO FOIL GOWN',
    title: 'THE BENTHIC COWL',
    subtitle: 'Asymmetrical Liquid Tech-Nylon Capelet & Slip',
    silhouetteType: 'Asymmetric Fluid Draped Column',
    fabric: 'Translucent Crinkled Japanese Tech-Nylon & Recycled Ocean Polymer',
    colorTone: '#1F7275',
    accentColor: '#FAF6EE',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop',
    highResImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=2000&auto=format&fit=crop',
    duotoneClass: 'duotone-teal',
    editorialText: 'A study in surface tension. Light refracts through the translucent outer mantle, creating deep shadows that mimic sunlight filtering through deep oceanic trenches.',
    details: [
      'Integrated floating scarf collar that drapes over shoulder',
      'Adjustable internal drawstrings for dynamic volume control',
      'Subtle luminescence under ultra-violet exposure'
    ],
    specs: {
      weight: '290g / Kinetic Sheer',
      temperatureIndex: '16°C — 32°C',
      structureRating: 'Dynamic Suspension',
      edition: 'Numbered Atelier · 09 Units'
    },
    coordinates: 'DEPTH -6800M // HADAL ZONE',
    year: 'SEASON 2026.03'
  },
  {
    id: 'look-08',
    chapter: 'current',
    lookNumber: 'LOOK 08 // RIP-TIDE KIMONO',
    title: 'THE TIDAL HAORI',
    subtitle: 'Relaxed Wide-Sleeve Vestment with Wave-Form Quilting',
    silhouetteType: 'Volumetric Fluid Outerwear',
    fabric: 'Teal Washed Tencel Twill & Air-Injected Microfiber Fill',
    colorTone: '#1F7275',
    accentColor: '#F2C238',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop',
    highResImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2000&auto=format&fit=crop',
    duotoneClass: 'duotone-teal',
    editorialText: 'A balance between enveloping comfort and hyper-stylized editorial proportions. The quilted waveforms create tactile topographical depth.',
    details: [
      'Continuous wave stitch pattern across back canvas',
      'Deep kimono drape sleeves with interior utility loops',
      'Reversible lining revealing deep marine indigo'
    ],
    specs: {
      weight: '510g / Soft Cushioning',
      temperatureIndex: '8°C — 24°C',
      structureRating: 'Sculpted Cocoon',
      edition: 'Numbered Atelier · 11 Units'
    },
    coordinates: 'DEPTH -1200M // CORAL TROUGH',
    year: 'SEASON 2026.03'
  }
];

export const MANIFESTO_TEXT = {
  headline: 'THE ARCHITECTURE OF TOMORROW',
  subhead: 'A RETRO-FUTURIST DISPATCH',
  paragraphs: [
    'We exist at the intersection of obsolete futures and imminent realities. When the 20th-century dreamed of interstellar transit, it envisioned chrome, geometric certitude, and unyielding human optimism.',
    'ECO II resurrects this lost vocabulary. We synthesize the razor precision of Brutalist industrial design with the primordial fluidity of abyssal currents. Every stitch is an act of speculative archaeology — crafting garments engineered not for the mundane present, but for the launchpad of tomorrow.',
    'From our ateliers in Tokyo and Milan, we produce limited numbered artifacts in harmony with sustainable technical textiles and ancestral tailoring techniques.'
  ],
  quote: '"We do not predict the future. We construct the wardrobe in which humanity will step into it."',
  quoteAuthor: 'ATELIER ECO II · CREATIVE DIRECTION 2026'
};

export const PRESS_MENTIONS = [
  { outlet: 'VOGUE AVANT', quote: 'A breathtaking fusion of 70s space-age optimism and brutalist precision.', score: '5 / 5 STARS' },
  { outlet: '032c ORBIT', quote: 'The most compelling visual storytelling in modern digital haute couture.', score: 'BEST OF CAMPAIGN' },
  { outlet: 'DAZED SCI-FI', quote: 'ECO II turns fashion into a cinematic retro-futuristic transmission.', score: 'INNOVATION HONOREE' },
  { outlet: 'HYPEBEAST COSMO', quote: 'Uncompromising silhouette design that challenges runway conventions.', score: 'EDITOR\'S PICK' },
  { outlet: 'SYSTEM MAGAZINE', quote: 'Poster aesthetics transformed into a living, breathing editorial universe.', score: 'FEATURED EDITORIAL' }
];

export const BRAND_CREDITS = {
  creativeDirection: 'ATELIER ECO II / STUDIO 00',
  photography: 'KAIRO SANCHEZ & ELENA VOSTOK',
  styling: 'MAYA OBERLIN',
  soundDesign: 'SYNTHESIS LAB TOKYO',
  typography: 'BUNGEE SHADE & SYNE LAB',
  season: 'CAMPAIGN 01 · LIFTOFF // THE MACHINE // DEEP CURRENT',
  edition: 'COLLECTION ARCHIVE · 2026 EDITION'
};
