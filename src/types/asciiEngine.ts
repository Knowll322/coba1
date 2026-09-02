export type RenderMode =
  | 'characters'
  | 'dither'
  | 'mosaic'
  | 'pixel'
  | 'dots'
  | 'cross'
  | 'diamond'
  | 'voxel'
  | 'lego'
  | 'mixed'
  | 'lines'
  | 'diagonal'
  | 'braille'
  | 'disco'
  | 'hexdump'
  | 'matrix'
  | 'rings'
  | 'hearts'
  | 'stars'
  | 'hexagons'
  | 'triangles'
  | 'bubbles'
  | 'hatch'
  | 'contour'
  | 'halfblocks';

export type CharSetType = 'standard' | 'dense' | 'minimal' | 'blocks' | 'binary' | 'custom';

export type AnimStyle = 'wave' | 'pulse' | 'shimmer' | 'ripple' | 'flicker';

export type BgMode = 'solid' | 'blurred' | 'photo' | 'none';

export type OverlayBlend = 'source-over' | 'multiply' | 'screen' | 'overlay' | 'darken' | 'lighten' | 'color-dodge' | 'color-burn';

export interface LightPoint {
  x: number; // 0 to 1 normalized
  y: number; // 0 to 1 normalized
  radius: number;
  intensity: number; // 0 to 100
  color?: string;
}

export interface PostEffectConfig {
  enabled: boolean;
  intensity: number; // 0 to 100
}

export interface PostEffects {
  bloom: PostEffectConfig;
  glitch: PostEffectConfig;
  filmDust: PostEffectConfig;
  halftone: PostEffectConfig;
  pixelate: PostEffectConfig;
  vignette: PostEffectConfig;
  chromatic: PostEffectConfig;
  filmGrain: PostEffectConfig;
  scanLines: PostEffectConfig;
}

export interface MaskConfig {
  enabled: boolean;
  tool: 'freehand' | 'shape';
  invert: boolean;
  shapes: Array<{ type: string; x: number; y: number; r?: number; w?: number; h?: number }>;
  dataUrl: string | null;
  brushSize: number;
  showOverlay: boolean;
}

export interface ToneCurvePoint {
  x: number;
  y: number;
}

export interface AsciiVignetteBloomConfig {
  // Post effects
  pfx: PostEffects;

  // Masking
  mask: MaskConfig;

  // Colors & Background
  tint: string;
  tintOpacity: number;
  bgMode: BgMode;
  bgBlur: number;
  bgOpacity: number;
  invert: boolean;

  // Lights
  lights: {
    enabled: boolean;
    points: LightPoint[];
  };

  // Rendering & Grid
  renderMode: RenderMode;
  charSet: CharSetType;
  customChars: string;
  cellSize: number;
  coverage: number;
  density: number;
  edgeEmphasis: number;

  // Color adjustments
  brightness: number;
  contrast: number;
  saturation: number;
  grayscale: number;
  toneCurve: ToneCurvePoint[];

  // Blur & Focus
  blurType: 'off' | 'gaussian' | 'tilt' | 'lens';
  blurAmount: number;
  blurAngle: number;
  blurCenterX: number;
  blurCenterY: number;
  lensFocus: number;
  tiltFocus: number;
  tiltPosition: number;
  tiltFeather: number;

  // Animation
  animated: boolean;
  animStyle: AnimStyle;
  animSpeed: {
    enabled: boolean;
    intensity: number;
  };
  animIntensity: {
    enabled: boolean;
    intensity: number;
  };

  // Advanced & Blending
  styleBlend: string;
  overlayBlend: OverlayBlend;
  progressiveReverse: boolean;
  progressivePosition: number;
  directionalBothSides: boolean;
}
