import type { AsciiVignetteBloomConfig, RenderMode } from '../types/asciiEngine';

// Character sets
const CHAR_SETS: Record<string, string> = {
  standard: ' .:-=+*#%@',
  dense: '$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,"^`\'. ',
  minimal: ' .oO@',
  blocks: ' ░▒▓█',
  binary: ' 01',
};

// Bayer 4x4 Matrix for ordered dithering
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export class AsciiVignetteBloomRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  // Offscreen auxiliary buffers for high performance rendering & post-processing
  private srcCanvas: HTMLCanvasElement;
  private srcCtx: CanvasRenderingContext2D;

  private effectCanvas: HTMLCanvasElement;
  private effectCtx: CanvasRenderingContext2D;

  private bloomCanvas: HTMLCanvasElement;
  private bloomCtx: CanvasRenderingContext2D;

  private matrixColumns: number[] = [];
  private dustSpecks: Array<{ x: number; y: number; length: number; angle: number; opacity: number }> = [];

  private animationFrameId: number | null = null;
  private startTime: number = performance.now();

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('Failed to get 2D context');
    this.ctx = ctx;

    this.srcCanvas = document.createElement('canvas');
    this.srcCtx = this.srcCanvas.getContext('2d', { willReadFrequently: true })!;

    this.effectCanvas = document.createElement('canvas');
    this.effectCtx = this.effectCanvas.getContext('2d', { willReadFrequently: true })!;

    this.bloomCanvas = document.createElement('canvas');
    this.bloomCtx = this.bloomCanvas.getContext('2d')!;

    this.initDust();
  }

  private initDust() {
    this.dustSpecks = [];
    for (let i = 0; i < 40; i++) {
      this.dustSpecks.push({
        x: Math.random(),
        y: Math.random(),
        length: 2 + Math.random() * 8,
        angle: Math.random() * Math.PI * 2,
        opacity: 0.2 + Math.random() * 0.6,
      });
    }
  }

  public setSize(width: number, height: number) {
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;

      this.srcCanvas.width = width;
      this.srcCanvas.height = height;

      this.effectCanvas.width = width;
      this.effectCanvas.height = height;

      this.bloomCanvas.width = Math.max(1, Math.floor(width / 2));
      this.bloomCanvas.height = Math.max(1, Math.floor(height / 2));

      // Re-init matrix columns
      const cols = Math.ceil(width / 14);
      this.matrixColumns = Array.from({ length: cols }, () => Math.floor(Math.random() * -50));
    }
  }

  public render(img: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement, config: AsciiVignetteBloomConfig, timestamp = performance.now()) {
    const width = this.canvas.width;
    const height = this.canvas.height;
    if (width === 0 || height === 0) return;

    const time = (timestamp - this.startTime) / 1000;
    const animSpeedMult = config.animSpeed.enabled ? (config.animSpeed.intensity / 100) : 0;
    const animIntensMult = config.animIntensity.enabled ? (config.animIntensity.intensity / 100) : 0;

    // STEP 1: Draw source photo & prepare source canvas with color adjustments
    this.srcCtx.clearRect(0, 0, width, height);

    // Calculate aspect fill
    let imgW = (img as HTMLImageElement).naturalWidth || (img as HTMLVideoElement).videoWidth || img.width || width;
    let imgH = (img as HTMLImageElement).naturalHeight || (img as HTMLVideoElement).videoHeight || img.height || height;
    const scale = Math.max(width / imgW, height / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;
    const drawX = (width - drawW) / 2;
    const drawY = (height - drawH) / 2;

    this.srcCtx.drawImage(img, drawX, drawY, drawW, drawH);

    // STEP 1.1: Draw Background Layer on main canvas
    this.ctx.clearRect(0, 0, width, height);
    if (config.bgMode === 'solid') {
      this.ctx.fillStyle = '#0a0a0a';
      this.ctx.fillRect(0, 0, width, height);
    } else if (config.bgMode === 'photo') {
      this.ctx.save();
      this.ctx.globalAlpha = config.bgOpacity / 100;
      this.ctx.drawImage(this.srcCanvas, 0, 0);
      this.ctx.restore();
    } else if (config.bgMode === 'blurred') {
      this.ctx.save();
      this.ctx.globalAlpha = config.bgOpacity / 100;
      this.ctx.filter = `blur(${config.bgBlur}px)`;
      this.ctx.drawImage(this.srcCanvas, 0, 0);
      this.ctx.filter = 'none';
      this.ctx.restore();
    }

    // Extract image pixel data for sampling
    const srcImageData = this.srcCtx.getImageData(0, 0, width, height);
    const srcData = srcImageData.data;

    // STEP 2 & 3: Divide into grid of cellSize and draw shapes
    this.effectCtx.clearRect(0, 0, width, height);
    const cellSize = Math.max(4, config.cellSize);
    const cols = Math.ceil(width / cellSize);
    const rows = Math.ceil(height / cellSize);

    // Character set selection
    let charList = CHAR_SETS[config.charSet] || CHAR_SETS.standard;
    if (config.charSet === 'custom' && config.customChars) {
      charList = config.customChars;
    }

    // Set font for character modes
    this.effectCtx.font = `bold ${Math.floor(cellSize * 1.1)}px "Space Mono", monospace`;
    this.effectCtx.textAlign = 'center';
    this.effectCtx.textBaseline = 'middle';

    const halfCell = cellSize / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = c * cellSize;
        const cy = r * cellSize;
        const centerX = cx + halfCell;
        const centerY = cy + halfCell;

        // Check coverage (% of cells drawn)
        if (config.coverage < 100) {
          const pseudoRand = (Math.sin(c * 12.9898 + r * 78.233) * 43758.5453) % 1;
          if (Math.abs(pseudoRand) * 100 > config.coverage) continue;
        }

        // Sample center pixel of the cell
        const sampleX = Math.min(width - 1, Math.max(0, Math.floor(centerX)));
        const sampleY = Math.min(height - 1, Math.max(0, Math.floor(centerY)));
        const idx = (sampleY * width + sampleX) * 4;

        let red = srcData[idx];
        let green = srcData[idx + 1];
        let blue = srcData[idx + 2];
        const alpha = srcData[idx + 3];

        if (alpha < 10) continue;

        // STEP 4: Color Adjustments
        // Brightness & Contrast
        const bOffset = (config.brightness / 100) * 255;
        const cFactor = (config.contrast / 100);
        red = Math.min(255, Math.max(0, (red - 128) * cFactor + 128 + bOffset));
        green = Math.min(255, Math.max(0, (green - 128) * cFactor + 128 + bOffset));
        blue = Math.min(255, Math.max(0, (blue - 128) * cFactor + 128 + bOffset));

        // Saturation & Grayscale
        let lum = 0.299 * red + 0.587 * green + 0.114 * blue;
        const satFactor = config.saturation / 100;
        const grayFactor = config.grayscale / 100;

        red = red * satFactor + lum * (1 - satFactor);
        green = green * satFactor + lum * (1 - satFactor);
        blue = blue * satFactor + lum * (1 - satFactor);

        if (grayFactor > 0) {
          red = red * (1 - grayFactor) + lum * grayFactor;
          green = green * (1 - grayFactor) + lum * grayFactor;
          blue = blue * (1 - grayFactor) + lum * grayFactor;
        }

        // Invert luminance
        if (config.invert) {
          lum = 255 - lum;
          red = 255 - red;
          green = 255 - green;
          blue = 255 - blue;
        }

        // Tone Curve mapping (normalized)
        let normLum = Math.max(0, Math.min(1, lum / 255));

        // STEP 8: Animation modulation based on animStyle
        if (config.animated && animSpeedMult > 0 && animIntensMult > 0) {
          const t = time * animSpeedMult * 2;
          let animOffset = 0;

          if (config.animStyle === 'wave') {
            animOffset = Math.sin(c * 0.3 + t) * Math.cos(r * 0.3 + t) * 0.3 * animIntensMult;
          } else if (config.animStyle === 'pulse') {
            animOffset = Math.sin(t * 2) * 0.25 * animIntensMult;
          } else if (config.animStyle === 'shimmer') {
            const noise = ((Math.sin(c * 37.1 + r * 19.3 + t * 5) * 43758.5453) % 1);
            animOffset = noise * 0.35 * animIntensMult;
          } else if (config.animStyle === 'ripple') {
            const dx = (c - cols / 2);
            const dy = (r - rows / 2);
            const dist = Math.sqrt(dx * dx + dy * dy);
            animOffset = Math.sin(dist * 0.4 - t * 3) * 0.3 * animIntensMult;
          } else if (config.animStyle === 'flicker') {
            const flick = (Math.random() - 0.5) * 0.4 * animIntensMult;
            animOffset = flick;
          }

          normLum = Math.max(0, Math.min(1, normLum + animOffset));
        }

        // Render primitive based on renderMode
        this.renderCellShape(
          config.renderMode,
          centerX,
          centerY,
          cellSize,
          normLum,
          red,
          green,
          blue,
          charList,
          c,
          r,
          time
        );
      }
    }

    // Apply Tint Color & Overlay Blend
    if (config.tintOpacity > 0) {
      this.effectCtx.save();
      this.effectCtx.globalCompositeOperation = config.overlayBlend || 'multiply';
      this.effectCtx.globalAlpha = config.tintOpacity / 100;
      this.effectCtx.fillStyle = config.tint;
      this.effectCtx.fillRect(0, 0, width, height);
      this.effectCtx.restore();
    }

    // STEP 5: Apply Post-Effects (pfx)
    this.applyPostEffects(config, width, height);

    // STEP 6: Interactive Lights
    if (config.lights.enabled && config.lights.points.length > 0) {
      this.renderLights(config.lights.points, width, height);
    }

    // STEP 7: Mask Reveal (if enabled)
    if (config.mask.enabled && config.mask.dataUrl) {
      this.applyMaskReveal(config.mask, width, height);
    }

    // Blend effect layer onto main canvas
    this.ctx.drawImage(this.effectCanvas, 0, 0);
  }

  private renderCellShape(
    mode: RenderMode,
    x: number,
    y: number,
    size: number,
    lum: number,
    r: number,
    g: number,
    b: number,
    charList: string,
    c: number,
    row: number,
    time: number
  ) {
    const ctx = this.effectCtx;
    const color = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
    const half = size / 2;

    switch (mode) {
      case 'characters': {
        const charIdx = Math.floor(lum * (charList.length - 1));
        const char = charList[charIdx] || ' ';
        ctx.fillStyle = color;
        ctx.fillText(char, x, y);
        break;
      }

      case 'mosaic': {
        // Smooth rounded mosaic tiles with luminance-scaled radius
        const pad = Math.max(0.5, size * 0.08);
        const tileSize = size - pad * 2;
        const radius = Math.min(tileSize / 2, lum * (size * 0.35));
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x - half + pad, y - half + pad, tileSize, tileSize, radius);
        ctx.fill();
        break;
      }

      case 'pixel': {
        ctx.fillStyle = color;
        ctx.fillRect(x - half, y - half, size, size);
        break;
      }

      case 'dots': {
        const radius = Math.max(0.5, (size / 2) * lum * 0.95);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case 'dither': {
        const bayerVal = BAYER_4X4[row % 4][c % 4] / 16;
        if (lum > bayerVal) {
          ctx.fillStyle = color;
          ctx.fillRect(x - half, y - half, size, size);
        }
        break;
      }

      case 'cross': {
        const len = (size * 0.8) * lum;
        const thick = Math.max(1, size * 0.2 * lum);
        ctx.strokeStyle = color;
        ctx.lineWidth = thick;
        ctx.beginPath();
        ctx.moveTo(x - len / 2, y);
        ctx.lineTo(x + len / 2, y);
        ctx.moveTo(x, y - len / 2);
        ctx.lineTo(x, y + len / 2);
        ctx.stroke();
        break;
      }

      case 'diamond': {
        const dSize = (size * 0.9) * lum;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x, y - dSize / 2);
        ctx.lineTo(x + dSize / 2, y);
        ctx.lineTo(x, y + dSize / 2);
        ctx.lineTo(x - dSize / 2, y);
        ctx.closePath();
        ctx.fill();
        break;
      }

      case 'voxel': {
        // Isometric 3D cube block
        const s = (size * 0.7) * lum;
        ctx.save();
        ctx.translate(x, y);
        // Top Face
        ctx.fillStyle = `rgb(${Math.min(255, r + 40)}, ${Math.min(255, g + 40)}, ${Math.min(255, b + 40)})`;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.5);
        ctx.lineTo(s * 0.5, -s * 0.2);
        ctx.lineTo(0, s * 0.1);
        ctx.lineTo(-s * 0.5, -s * 0.2);
        ctx.closePath();
        ctx.fill();

        // Left Face
        ctx.fillStyle = `rgb(${Math.max(0, r - 30)}, ${Math.max(0, g - 30)}, ${Math.max(0, b - 30)})`;
        ctx.beginPath();
        ctx.moveTo(-s * 0.5, -s * 0.2);
        ctx.lineTo(0, s * 0.1);
        ctx.lineTo(0, s * 0.6);
        ctx.lineTo(-s * 0.5, s * 0.3);
        ctx.closePath();
        ctx.fill();

        // Right Face
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.1);
        ctx.lineTo(s * 0.5, -s * 0.2);
        ctx.lineTo(s * 0.5, s * 0.3);
        ctx.lineTo(0, s * 0.6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        break;
      }

      case 'lego': {
        // Lego cylindrical stud
        ctx.fillStyle = color;
        ctx.fillRect(x - half + 1, y - half + 2, size - 2, size - 3);
        ctx.beginPath();
        ctx.ellipse(x, y - half + 2, size * 0.25, size * 0.12, 0, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${Math.min(255, r + 50)}, ${Math.min(255, g + 50)}, ${Math.min(255, b + 50)})`;
        ctx.fill();
        break;
      }

      case 'mixed': {
        if (lum > 0.75) {
          ctx.fillStyle = color;
          ctx.fillRect(x - half + 1, y - half + 1, size - 2, size - 2);
        } else if (lum > 0.5) {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(x, y, size * 0.38, 0, Math.PI * 2);
          ctx.fill();
        } else if (lum > 0.25) {
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x - half, y);
          ctx.lineTo(x + half, y);
          ctx.stroke();
        } else {
          ctx.fillStyle = color;
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
        break;
      }

      case 'lines': {
        const lineH = Math.max(1, size * lum * 0.9);
        ctx.fillStyle = color;
        ctx.fillRect(x - half, y - lineH / 2, size, lineH);
        break;
      }

      case 'diagonal': {
        ctx.strokeStyle = color;
        ctx.lineWidth = Math.max(1, size * 0.25 * lum);
        ctx.beginPath();
        ctx.moveTo(x - half, y + half);
        ctx.lineTo(x + half, y - half);
        ctx.stroke();
        break;
      }

      case 'braille': {
        // Unicode Braille pattern based on lum
        const charCode = 0x2800 + Math.floor(lum * 0xff);
        ctx.fillStyle = color;
        ctx.fillText(String.fromCharCode(charCode), x, y);
        break;
      }

      case 'disco': {
        const radius = (size / 2) * lum * 0.95;
        const grad = ctx.createRadialGradient(x - radius * 0.3, y - radius * 0.3, 0, x, y, radius);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.3, color);
        grad.addColorStop(1, '#000000');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case 'hexdump': {
        const hex = Math.floor(lum * 255).toString(16).toUpperCase().padStart(2, '0');
        ctx.fillStyle = color;
        ctx.fillText(hex, x, y);
        break;
      }

      case 'matrix': {
        // Digital Rain
        const colIdx = Math.floor(x / size) % this.matrixColumns.length;
        const rainY = this.matrixColumns[colIdx];
        const isHead = Math.abs(y - rainY) < size;
        const chars = 'ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ0123456789';
        const char = chars[Math.floor(Math.random() * chars.length)];

        if (isHead) {
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = '#00ff66';
          ctx.shadowBlur = 8;
        } else {
          ctx.fillStyle = `rgb(0, ${Math.min(255, Math.floor(lum * 255 + 50))}, 80)`;
          ctx.shadowBlur = 0;
        }
        ctx.fillText(char, x, y);
        ctx.shadowBlur = 0;

        // Advance column occasionally
        if (Math.random() > 0.98) {
          this.matrixColumns[colIdx] += size;
          if (this.matrixColumns[colIdx] > this.canvas.height + 100) {
            this.matrixColumns[colIdx] = -Math.random() * 200;
          }
        }
        break;
      }

      case 'rings': {
        const maxR = (size / 2) * lum;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(x, y, maxR * 0.9, 0, Math.PI * 2);
        ctx.arc(x, y, maxR * 0.45, 0, Math.PI * 2);
        ctx.stroke();
        break;
      }

      case 'hearts': {
        const s = (size * 0.4) * lum;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x, y + s * 0.7);
        ctx.bezierCurveTo(x - s * 1.2, y - s * 0.3, x - s * 1.2, y - s * 1.2, x, y - s * 0.5);
        ctx.bezierCurveTo(x + s * 1.2, y - s * 1.2, x + s * 1.2, y - s * 0.3, x, y + s * 0.7);
        ctx.fill();
        break;
      }

      case 'stars': {
        const outerR = (size * 0.45) * lum;
        const innerR = outerR * 0.4;
        ctx.fillStyle = color;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? outerR : innerR;
          const a = (i * Math.PI) / 5 - Math.PI / 2;
          const px = x + r * Math.cos(a);
          const py = y + r * Math.sin(a);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        break;
      }

      case 'hexagons': {
        const hSize = (size * 0.5) * lum;
        ctx.fillStyle = color;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          const px = x + hSize * Math.cos(a);
          const py = y + hSize * Math.sin(a);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        break;
      }

      case 'triangles': {
        const tSize = (size * 0.5) * lum;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x, y - tSize);
        ctx.lineTo(x + tSize, y + tSize);
        ctx.lineTo(x - tSize, y + tSize);
        ctx.closePath();
        ctx.fill();
        break;
      }

      case 'bubbles': {
        const bRad = (size * 0.45) * lum;
        ctx.save();
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, bRad, 0, Math.PI * 2);
        ctx.fill();
        // Specular highlight
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(x - bRad * 0.35, y - bRad * 0.35, bRad * 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        break;
      }

      case 'hatch': {
        const count = Math.floor(lum * 4);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (count >= 1) {
          ctx.moveTo(x - half, y - half);
          ctx.lineTo(x + half, y + half);
        }
        if (count >= 2) {
          ctx.moveTo(x - half, y + half);
          ctx.lineTo(x + half, y - half);
        }
        if (count >= 3) {
          ctx.moveTo(x - half, y);
          ctx.lineTo(x + half, y);
        }
        if (count >= 4) {
          ctx.moveTo(x, y - half);
          ctx.lineTo(x, y + half);
        }
        ctx.stroke();
        break;
      }

      case 'contour': {
        const wave = Math.sin(lum * Math.PI * 6 + time);
        if (Math.abs(wave) > 0.7) {
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x, y, (size / 2) * Math.abs(wave), 0, Math.PI * 2);
          ctx.stroke();
        }
        break;
      }

      case 'halfblocks': {
        ctx.fillStyle = color;
        ctx.fillText(lum > 0.5 ? '▀' : '▄', x, y);
        break;
      }

      default:
        ctx.fillStyle = color;
        ctx.fillRect(x - half, y - half, size, size);
        break;
    }
  }

  // STEP 5: Post-processing FX
  private applyPostEffects(config: AsciiVignetteBloomConfig, width: number, height: number) {
    const pfx = config.pfx;

    // 1. Bloom Effect
    if (pfx.bloom.enabled && pfx.bloom.intensity > 0) {
      const bloomIntensity = pfx.bloom.intensity / 100;
      this.bloomCtx.clearRect(0, 0, this.bloomCanvas.width, this.bloomCanvas.height);
      this.bloomCtx.drawImage(this.effectCanvas, 0, 0, this.bloomCanvas.width, this.bloomCanvas.height);

      this.effectCtx.save();
      this.effectCtx.globalCompositeOperation = 'screen';
      this.effectCtx.globalAlpha = bloomIntensity * 0.85;
      this.effectCtx.filter = `blur(${Math.max(6, Math.floor(18 * bloomIntensity))}px)`;
      this.effectCtx.drawImage(this.bloomCanvas, 0, 0, width, height);
      this.effectCtx.filter = 'none';
      this.effectCtx.restore();
    }

    // 2. Vignette Effect
    if (pfx.vignette.enabled && pfx.vignette.intensity > 0) {
      const vigIntensity = pfx.vignette.intensity / 100;
      const radius = Math.max(width, height) * 0.75;
      const grad = this.effectCtx.createRadialGradient(
        width / 2,
        height / 2,
        radius * 0.25,
        width / 2,
        height / 2,
        radius
      );
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(1, `rgba(0,0,0,${Math.min(1, vigIntensity * 1.2)})`);

      this.effectCtx.save();
      this.effectCtx.fillStyle = grad;
      this.effectCtx.fillRect(0, 0, width, height);
      this.effectCtx.restore();
    }

    // 3. ScanLines
    if (pfx.scanLines.enabled && pfx.scanLines.intensity > 0) {
      const scanIntensity = (pfx.scanLines.intensity / 100) * 0.35;
      this.effectCtx.save();
      this.effectCtx.fillStyle = `rgba(0,0,0,${scanIntensity})`;
      for (let y = 0; y < height; y += 3) {
        this.effectCtx.fillRect(0, y, width, 1.5);
      }
      this.effectCtx.restore();
    }

    // 4. Chromatic Aberration
    if (pfx.chromatic.enabled && pfx.chromatic.intensity > 0) {
      const shift = (pfx.chromatic.intensity / 100) * 8;
      this.effectCtx.save();
      this.effectCtx.globalCompositeOperation = 'screen';
      this.effectCtx.globalAlpha = 0.5;
      this.effectCtx.drawImage(this.effectCanvas, -shift, 0);
      this.effectCtx.drawImage(this.effectCanvas, shift, 0);
      this.effectCtx.restore();
    }

    // 5. Film Grain
    if (pfx.filmGrain.enabled && pfx.filmGrain.intensity > 0) {
      const grainIntensity = (pfx.filmGrain.intensity / 100) * 0.25;
      const grainImg = this.effectCtx.getImageData(0, 0, width, height);
      const gData = grainImg.data;
      for (let i = 0; i < gData.length; i += 4) {
        if (Math.random() > 0.5) {
          const noise = (Math.random() - 0.5) * grainIntensity * 255;
          gData[i] = Math.min(255, Math.max(0, gData[i] + noise));
          gData[i + 1] = Math.min(255, Math.max(0, gData[i + 1] + noise));
          gData[i + 2] = Math.min(255, Math.max(0, gData[i + 2] + noise));
        }
      }
      this.effectCtx.putImageData(grainImg, 0, 0);
    }

    // 6. Glitch
    if (pfx.glitch.enabled && pfx.glitch.intensity > 0 && Math.random() > 0.6) {
      const glitchIntens = pfx.glitch.intensity / 100;
      const numSlices = Math.floor(3 + glitchIntens * 6);
      this.effectCtx.save();
      for (let i = 0; i < numSlices; i++) {
        const sliceY = Math.random() * height;
        const sliceH = 4 + Math.random() * 24;
        const offset = (Math.random() - 0.5) * glitchIntens * 40;
        this.effectCtx.drawImage(
          this.effectCanvas,
          0,
          sliceY,
          width,
          sliceH,
          offset,
          sliceY,
          width,
          sliceH
        );
      }
      this.effectCtx.restore();
    }

    // 7. Film Dust
    if (pfx.filmDust.enabled && pfx.filmDust.intensity > 0) {
      const dustIntens = pfx.filmDust.intensity / 100;
      this.effectCtx.save();
      this.effectCtx.strokeStyle = `rgba(255,255,255,${dustIntens * 0.6})`;
      this.effectCtx.lineWidth = 1;
      this.dustSpecks.forEach((speck) => {
        if (Math.random() > 0.3) {
          const sx = speck.x * width;
          const sy = speck.y * height;
          this.effectCtx.beginPath();
          this.effectCtx.moveTo(sx, sy);
          this.effectCtx.lineTo(
            sx + Math.cos(speck.angle) * speck.length,
            sy + Math.sin(speck.angle) * speck.length
          );
          this.effectCtx.stroke();
        }
      });
      this.effectCtx.restore();
    }
  }

  // STEP 6: Render dynamic glow lights
  private renderLights(points: Array<{ x: number; y: number; radius: number; intensity: number; color?: string }>, width: number, height: number) {
    this.effectCtx.save();
    this.effectCtx.globalCompositeOperation = 'screen';
    points.forEach((pt) => {
      const lx = pt.x * width;
      const ly = pt.y * height;
      const rad = pt.radius;
      const col = pt.color || '#3ca6ff';
      const alpha = (pt.intensity / 100) * 0.7;

      const grad = this.effectCtx.createRadialGradient(lx, ly, 0, lx, ly, rad);
      grad.addColorStop(0, col);
      grad.addColorStop(1, 'rgba(0,0,0,0)');

      this.effectCtx.globalAlpha = alpha;
      this.effectCtx.fillStyle = grad;
      this.effectCtx.beginPath();
      this.effectCtx.arc(lx, ly, rad, 0, Math.PI * 2);
      this.effectCtx.fill();
    });
    this.effectCtx.restore();
  }

  // STEP 7: Mask Reveal System
  private applyMaskReveal(mask: { dataUrl: string | null; invert: boolean }, width: number, height: number) {
    if (!mask.dataUrl) return;
    const maskImg = new Image();
    maskImg.src = mask.dataUrl;
    if (maskImg.complete) {
      this.effectCtx.save();
      this.effectCtx.globalCompositeOperation = mask.invert ? 'destination-in' : 'destination-out';
      this.effectCtx.drawImage(maskImg, 0, 0, width, height);
      this.effectCtx.restore();
    }
  }

  public startAnimation(
    getSource: () => HTMLImageElement | HTMLCanvasElement | HTMLVideoElement | null,
    getConfig: () => AsciiVignetteBloomConfig
  ) {
    this.stopAnimation();

    const loop = (timestamp: number) => {
      const src = getSource();
      const cfg = getConfig();
      if (src) {
        this.render(src, cfg, timestamp);
      }
      this.animationFrameId = requestAnimationFrame(loop);
    };

    this.animationFrameId = requestAnimationFrame(loop);
  }

  public stopAnimation() {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }
}
