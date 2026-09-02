import type { AsciiVignetteBloomConfig } from '../types/asciiEngine';

export const OFFICIAL_21ST_DEV_VIDEO = {
  videoUrl: 'https://assets.21st.dev/ascii-recipes/videos/user_2nElBLvklOKlAURm6W1PTu6yYFh/ce2c1d6e-d203-4519-8bd5-8fabf950352b.mp4',
  posterUrl: 'https://assets.21st.dev/ascii-recipes/thumbnails/user_2nElBLvklOKlAURm6W1PTu6yYFh/0920f00b-2ec1-4cb9-87ec-5ba0d33c1d32.webp',
  author: 'Serafim',
  authorUrl: 'https://21st.dev/@serafimcloud',
  pageUrl: 'https://21st.dev/community/ascii/vignette-bloom-e05cb032-35be-4bcd-999b-cbf5b1588bac',
  title: 'Vignette Bloom',
  description: 'Vignette Bloom turns any photo into mosaic ASCII art with an animated, colorful, mosaic look.'
};

export const VIGNETTE_BLOOM_DEFAULT_CONFIG: AsciiVignetteBloomConfig = {
  pfx: {
    bloom: {
      enabled: true,
      intensity: 25
    },
    glitch: {
      enabled: false,
      intensity: 20
    },
    filmDust: {
      enabled: false,
      intensity: 20
    },
    halftone: {
      enabled: false,
      intensity: 20
    },
    pixelate: {
      enabled: false,
      intensity: 15
    },
    vignette: {
      enabled: true,
      intensity: 38
    },
    chromatic: {
      enabled: false,
      intensity: 15
    },
    filmGrain: {
      enabled: false,
      intensity: 30
    },
    scanLines: {
      enabled: false,
      intensity: 40
    }
  },
  mask: {
    tool: 'freehand',
    invert: false,
    shapes: [],
    dataUrl: null,
    enabled: false,
    brushSize: 30,
    showOverlay: false
  },
  tint: '#3ca6ff',
  bgBlur: 12,
  bgMode: 'solid',
  invert: false,
  lights: {
    points: [
      { x: 0.5, y: 0.35, radius: 180, intensity: 45, color: '#3ca6ff' }
    ],
    enabled: false
  },
  charSet: 'standard',
  density: 0,
  animated: true,
  blurType: 'off',
  cellSize: 16,
  contrast: 115,
  coverage: 100,
  animSpeed: {
    enabled: true,
    intensity: 100
  },
  animStyle: 'wave',
  bgOpacity: 90,
  blurAngle: 0,
  grayscale: 0,
  lensFocus: 40,
  tiltFocus: 35,
  toneCurve: [
    { x: 0, y: 0 },
    { x: 1, y: 1 }
  ],
  blurAmount: 35,
  brightness: 12,
  renderMode: 'mosaic',
  saturation: 100,
  styleBlend: 'source-over',
  blurCenterX: 50,
  blurCenterY: 50,
  customChars: '',
  tiltFeather: 15,
  tintOpacity: 0,
  edgeEmphasis: 0,
  overlayBlend: 'multiply',
  tiltPosition: 50,
  animIntensity: {
    enabled: true,
    intensity: 60
  },
  progressiveReverse: false,
  progressivePosition: 55,
  directionalBothSides: false
};

export const PRESET_LIBRARY: Array<{ name: string; description: string; config: AsciiVignetteBloomConfig }> = [
  {
    name: 'Vignette Bloom (21st.dev Default)',
    description: 'Dynamic mosaic rendering with soft bloom and radial vignette atmosphere.',
    config: { ...VIGNETTE_BLOOM_DEFAULT_CONFIG }
  },
  {
    name: 'Matrix Code Rain',
    description: 'Falling digital glyph streams with glowing cyber heads and CRT scanlines.',
    config: {
      ...VIGNETTE_BLOOM_DEFAULT_CONFIG,
      renderMode: 'matrix',
      cellSize: 14,
      tint: '#00ff66',
      tintOpacity: 60,
      animStyle: 'pulse',
      pfx: {
        ...VIGNETTE_BLOOM_DEFAULT_CONFIG.pfx,
        bloom: { enabled: true, intensity: 55 },
        scanLines: { enabled: true, intensity: 50 },
        vignette: { enabled: true, intensity: 50 }
      }
    }
  },
  {
    name: 'Classic ASCII Terminal',
    description: 'Standard density typography glyphs with slight CRT phosphor glow.',
    config: {
      ...VIGNETTE_BLOOM_DEFAULT_CONFIG,
      renderMode: 'characters',
      charSet: 'standard',
      cellSize: 12,
      contrast: 130,
      brightness: 10,
      animStyle: 'shimmer',
      pfx: {
        ...VIGNETTE_BLOOM_DEFAULT_CONFIG.pfx,
        bloom: { enabled: true, intensity: 30 },
        filmGrain: { enabled: true, intensity: 25 },
        vignette: { enabled: true, intensity: 45 }
      }
    }
  },
  {
    name: 'Cyberpunk Glitch & Chromatic',
    description: 'RGB channel displacement aberration with animated digital glitch slices.',
    config: {
      ...VIGNETTE_BLOOM_DEFAULT_CONFIG,
      renderMode: 'dither',
      cellSize: 10,
      contrast: 140,
      animStyle: 'flicker',
      pfx: {
        ...VIGNETTE_BLOOM_DEFAULT_CONFIG.pfx,
        glitch: { enabled: true, intensity: 65 },
        chromatic: { enabled: true, intensity: 50 },
        scanLines: { enabled: true, intensity: 45 },
        bloom: { enabled: true, intensity: 40 }
      }
    }
  },
  {
    name: 'Topographic Contour Lines',
    description: 'Iso-luminance vector contour waves resembling futuristic geographic elevation.',
    config: {
      ...VIGNETTE_BLOOM_DEFAULT_CONFIG,
      renderMode: 'contour',
      cellSize: 16,
      contrast: 125,
      animStyle: 'wave',
      tint: '#F2C238',
      tintOpacity: 40,
      pfx: {
        ...VIGNETTE_BLOOM_DEFAULT_CONFIG.pfx,
        bloom: { enabled: true, intensity: 35 },
        vignette: { enabled: true, intensity: 30 }
      }
    }
  },
  {
    name: 'Braille Neural Grid',
    description: 'High-density Unicode Braille sub-pixel matrix encoding fine detail.',
    config: {
      ...VIGNETTE_BLOOM_DEFAULT_CONFIG,
      renderMode: 'braille',
      cellSize: 14,
      contrast: 135,
      animStyle: 'ripple',
      tint: '#E63988',
      tintOpacity: 25,
      pfx: {
        ...VIGNETTE_BLOOM_DEFAULT_CONFIG.pfx,
        bloom: { enabled: true, intensity: 20 },
        vignette: { enabled: true, intensity: 35 }
      }
    }
  },
  {
    name: 'Solar Honeycomb Hexagons',
    description: 'Geometric interlocking hexagonal tiles pulsating to wave harmonics.',
    config: {
      ...VIGNETTE_BLOOM_DEFAULT_CONFIG,
      renderMode: 'hexagons',
      cellSize: 18,
      contrast: 120,
      tint: '#F2C238',
      tintOpacity: 30,
      animStyle: 'wave',
      pfx: {
        ...VIGNETTE_BLOOM_DEFAULT_CONFIG.pfx,
        bloom: { enabled: true, intensity: 40 },
        vignette: { enabled: true, intensity: 40 }
      }
    }
  }
];

export const SAMPLE_SOURCE_IMAGES = [
  {
    name: '21st.dev Original Ref Photo',
    url: OFFICIAL_21ST_DEV_VIDEO.posterUrl,
    chapter: '21ST.DEV'
  },
  {
    name: 'Hero Solaris Drape',
    url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
    chapter: '01 LIFTOFF'
  },
  {
    name: 'Engine Coat Tailoring',
    url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop',
    chapter: '02 THE MACHINE'
  },
  {
    name: 'Abyssal Siren Gown',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
    chapter: '03 DEEP CURRENT'
  }
];
