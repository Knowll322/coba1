import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { AsciiVignetteBloomConfig, RenderMode, AnimStyle, CharSetType, BgMode } from '../../types/asciiEngine';
import { VIGNETTE_BLOOM_DEFAULT_CONFIG, PRESET_LIBRARY, SAMPLE_SOURCE_IMAGES, OFFICIAL_21ST_DEV_VIDEO } from '../../data/asciiPresets';
import { AsciiCanvas } from './AsciiCanvas';
import { X, Sliders, Sparkles, Copy, Check, Download, Image as ImageIcon, Wand2, Eye, Play, Film, ExternalLink } from 'lucide-react';

interface AsciiStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialImage?: string;
  onPlayClick?: () => void;
}

export const AsciiStudioModal: React.FC<AsciiStudioModalProps> = ({
  isOpen,
  onClose,
  initialImage,
  onPlayClick,
}) => {
  const [config, setConfig] = useState<AsciiVignetteBloomConfig>({ ...VIGNETTE_BLOOM_DEFAULT_CONFIG });
  const [activeImage, setActiveImage] = useState<string>(initialImage || SAMPLE_SOURCE_IMAGES[0].url);
  const [activeTab, setActiveTab] = useState<'render' | 'effects' | 'color' | 'motion'>('render');
  const [displayMode, setDisplayMode] = useState<'live-canvas' | 'official-video'>('official-video');
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const handlePresetSelect = (presetConfig: AsciiVignetteBloomConfig) => {
    onPlayClick?.();
    setConfig({ ...presetConfig });
    setDisplayMode('live-canvas');
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(config, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setActiveImage(event.target.result as string);
          setDisplayMode('live-canvas');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const renderModes: RenderMode[] = [
    'mosaic',
    'characters',
    'dither',
    'pixel',
    'dots',
    'cross',
    'diamond',
    'voxel',
    'lego',
    'mixed',
    'lines',
    'diagonal',
    'braille',
    'disco',
    'hexdump',
    'matrix',
    'rings',
    'hearts',
    'stars',
    'hexagons',
    'triangles',
    'bubbles',
    'hatch',
    'contour',
    'halfblocks'
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1200] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden bg-charcoal/95 backdrop-blur-2xl">
        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-7xl h-[92vh] bg-[#0e0e0e] border border-cream/20 text-cream shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Top Masthead */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-cream/15 bg-[#121212]">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-gold animate-ping" />
              <div>
                <span className="font-syne font-black text-sm sm:text-base tracking-tight text-cream uppercase">
                  21st.dev · VIGNETTE BLOOM
                </span>
                <span className="hidden sm:inline-block ml-2 text-[9px] font-mono tracking-widest text-gold uppercase px-1.5 py-0.5 border border-gold/30">
                  BY SERAFIM
                </span>
              </div>
            </div>

            {/* Quick Top Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={OFFICIAL_21ST_DEV_VIDEO.pageUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden md:flex items-center gap-1 text-[10px] font-mono text-cream/70 hover:text-gold transition-colors px-2 py-1 border border-cream/20"
              >
                <span>21ST.DEV RECIPE</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <button
                onClick={handleCopyJson}
                className="px-2.5 py-1 border border-cream/20 hover:border-gold hover:text-gold transition-colors text-[10px] font-mono tracking-wider uppercase flex items-center gap-1"
                title="Copy Configuration JSON"
              >
                {copied ? <Check className="w-3 h-3 text-gold" /> : <Copy className="w-3 h-3" />}
                <span className="hidden sm:inline">{copied ? 'COPIED JSON' : 'COPY JSON'}</span>
              </button>

              <button
                onClick={onClose}
                className="p-1 text-cream/60 hover:text-cream hover:bg-cream/10 transition-colors flex items-center gap-1 text-[10px] font-mono tracking-widest uppercase"
                aria-label="Close Studio"
              >
                <span className="hidden sm:inline">CLOSE</span>
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main Studio Body: Canvas / Video Viewport (Left) & Inspector Controls (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 flex-grow overflow-hidden">
            {/* Left: Interactive Viewport (Live Canvas or Official 21st.dev Video) */}
            <div className="lg:col-span-7 xl:col-span-8 relative bg-black flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-cream/15 overflow-hidden">
              {/* Mode Switcher on Top of Viewport */}
              <div className="p-3 border-b border-cream/10 bg-[#121212]/90 backdrop-blur-md flex flex-wrap items-center justify-between gap-2 select-none">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono tracking-widest text-cream/50 uppercase whitespace-nowrap">
                    VIEW:
                  </span>
                  
                  {/* Toggle Official Video vs Live Canvas */}
                  <div className="flex items-center border border-cream/20 text-[10px] font-mono">
                    <button
                      onClick={() => {
                        onPlayClick?.();
                        setDisplayMode('official-video');
                      }}
                      className={`px-3 py-1 uppercase tracking-wider transition-colors flex items-center gap-1 ${
                        displayMode === 'official-video'
                          ? 'bg-gold text-charcoal font-bold shadow-sm'
                          : 'text-cream/70 hover:text-cream'
                      }`}
                    >
                      <Film className="w-3 h-3" />
                      <span>ORIGINAL 21ST.DEV VIDEO</span>
                    </button>

                    <button
                      onClick={() => {
                        onPlayClick?.();
                        setDisplayMode('live-canvas');
                      }}
                      className={`px-3 py-1 uppercase tracking-wider transition-colors flex items-center gap-1 ${
                        displayMode === 'live-canvas'
                          ? 'bg-cream text-charcoal font-bold shadow-sm'
                          : 'text-cream/70 hover:text-cream'
                      }`}
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>LIVE CANVAS ENGINE</span>
                    </button>
                  </div>
                </div>

                {/* Preset Quick Chips (when in Live Canvas mode) */}
                {displayMode === 'live-canvas' && (
                  <div className="flex items-center gap-1.5 overflow-x-auto">
                    {PRESET_LIBRARY.map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => handlePresetSelect(preset.config)}
                        className={`px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider whitespace-nowrap border transition-all ${
                          config.renderMode === preset.config.renderMode &&
                          config.pfx.bloom.enabled === preset.config.pfx.bloom.enabled
                            ? 'border-gold text-gold bg-gold/10 font-bold'
                            : 'border-cream/15 text-cream/60 hover:border-cream/40'
                        }`}
                      >
                        {preset.name.split(' (')[0]}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Main Viewport Content Area */}
              <div className="relative flex-grow min-h-[300px] w-full bg-black overflow-hidden flex items-center justify-center p-3">
                {displayMode === 'official-video' ? (
                  <div className="relative w-full h-full max-h-[580px] flex items-center justify-center bg-black rounded border border-cream/15 overflow-hidden">
                    <video
                      src={OFFICIAL_21ST_DEV_VIDEO.videoUrl}
                      poster={OFFICIAL_21ST_DEV_VIDEO.posterUrl}
                      className="w-full h-full object-contain"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />

                    {/* Official Video Badge */}
                    <div className="absolute top-4 left-4 bg-charcoal/85 backdrop-blur-md px-3 py-1 text-[9px] font-mono tracking-widest text-gold uppercase border border-gold/40 flex items-center gap-1.5 shadow-lg">
                      <Play className="w-3 h-3 text-gold fill-gold" />
                      <span>21ST.DEV OFFICIAL RENDER MP4</span>
                    </div>

                    <div className="absolute bottom-4 right-4">
                      <button
                        onClick={() => {
                          onPlayClick?.();
                          setDisplayMode('live-canvas');
                        }}
                        className="bg-gold text-charcoal px-3 py-1.5 text-[10px] font-mono font-bold tracking-widest uppercase hover:bg-gold-light transition-all shadow-xl flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>REMIX IN CANVAS ENGINE</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="relative w-full h-full flex items-center justify-center">
                    <AsciiCanvas
                      imageSrc={activeImage}
                      config={config}
                      className="rounded border border-cream/10"
                    />

                    {/* Viewport Meta Stamp */}
                    <div className="absolute bottom-3 left-3 bg-charcoal/80 backdrop-blur-md px-2.5 py-1 text-[9px] font-mono tracking-widest uppercase border border-cream/15 pointer-events-none">
                      MODE: <span className="text-gold font-bold">{config.renderMode}</span> · CELL: {config.cellSize}PX · ANIM: {config.animStyle}
                    </div>
                  </div>
                )}
              </div>

              {/* Image Source Selector Bottom Bar */}
              <div className="p-3 border-t border-cream/10 bg-[#121212] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center gap-2 overflow-x-auto">
                  <span className="text-[9px] text-cream/50 uppercase whitespace-nowrap flex items-center gap-1">
                    <ImageIcon className="w-3 h-3 text-magenta" />
                    PHOTO:
                  </span>
                  {SAMPLE_SOURCE_IMAGES.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        onPlayClick?.();
                        setActiveImage(img.url);
                        setDisplayMode('live-canvas');
                      }}
                      className={`px-2 py-0.5 text-[9px] uppercase border transition-colors whitespace-nowrap ${
                        activeImage === img.url && displayMode === 'live-canvas'
                          ? 'border-magenta text-magenta bg-magenta/10 font-bold'
                          : 'border-cream/20 text-cream/60 hover:text-cream'
                      }`}
                    >
                      {img.name.split(' ')[0]}
                    </button>
                  ))}
                </div>

                {/* Upload Custom Image */}
                <div className="flex items-center gap-2">
                  <label className="px-2.5 py-1 border border-cream/20 hover:border-gold hover:text-gold transition-colors text-[9px] cursor-pointer uppercase flex items-center gap-1">
                    <Download className="w-3 h-3" />
                    <span>UPLOAD PHOTO</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Right: Inspector Control Deck */}
            <div className="lg:col-span-5 xl:col-span-4 bg-[#121212] flex flex-col justify-between overflow-hidden">
              {/* Category Tabs */}
              <div className="flex border-b border-cream/15 bg-[#161616]">
                {[
                  { id: 'render', label: 'RENDER', icon: Sliders },
                  { id: 'effects', label: 'POST FX', icon: Sparkles },
                  { id: 'color', label: 'COLOR', icon: Eye },
                  { id: 'motion', label: 'MOTION', icon: Wand2 },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        onPlayClick?.();
                        setActiveTab(tab.id as typeof activeTab);
                        setDisplayMode('live-canvas');
                      }}
                      className={`flex-1 py-3 text-[10px] font-mono tracking-widest uppercase flex items-center justify-center gap-1.5 border-b-2 transition-all ${
                        activeTab === tab.id
                          ? 'border-gold text-gold bg-gold/5 font-bold'
                          : 'border-transparent text-cream/50 hover:text-cream'
                      }`}
                    >
                      <Icon className="w-3 h-3" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Controls Content Scroll Area */}
              <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-grow font-mono text-xs">
                {/* 1. RENDER TAB */}
                {activeTab === 'render' && (
                  <div className="space-y-5">
                    {/* Render Mode Grid Buttons */}
                    <div>
                      <div className="text-[10px] tracking-widest text-cream/50 uppercase font-bold mb-2">
                        RENDER PRIMITIVE MODE
                      </div>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 max-h-48 overflow-y-auto pr-1">
                        {renderModes.map((mode) => (
                          <button
                            key={mode}
                            onClick={() => {
                              onPlayClick?.();
                              setConfig((prev) => ({ ...prev, renderMode: mode }));
                              setDisplayMode('live-canvas');
                            }}
                            className={`p-1.5 text-[9px] uppercase tracking-wider border transition-all text-center truncate ${
                              config.renderMode === mode
                                ? 'border-gold text-gold bg-gold/15 font-bold'
                                : 'border-cream/15 text-cream/60 hover:text-cream hover:border-cream/30'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Cell Size Slider */}
                    <div className="space-y-1.5 pt-3 border-t border-cream/10">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-cream/60 uppercase">CELL SIZE</span>
                        <span className="text-gold font-bold">{config.cellSize}px</span>
                      </div>
                      <input
                        type="range"
                        min={4}
                        max={36}
                        step={1}
                        value={config.cellSize}
                        onChange={(e) => {
                          setConfig((prev) => ({ ...prev, cellSize: Number(e.target.value) }));
                          setDisplayMode('live-canvas');
                        }}
                        className="w-full accent-gold h-1.5 bg-cream/10 rounded-none cursor-pointer"
                      />
                    </div>

                    {/* Coverage Slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-cream/60 uppercase">COVERAGE</span>
                        <span className="text-gold font-bold">{config.coverage}%</span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={100}
                        step={5}
                        value={config.coverage}
                        onChange={(e) => {
                          setConfig((prev) => ({ ...prev, coverage: Number(e.target.value) }));
                          setDisplayMode('live-canvas');
                        }}
                        className="w-full accent-gold h-1.5 bg-cream/10 rounded-none cursor-pointer"
                      />
                    </div>

                    {/* Character Set (when in characters mode) */}
                    {config.renderMode === 'characters' && (
                      <div className="space-y-2 pt-3 border-t border-cream/10">
                        <div className="text-[10px] text-cream/60 uppercase font-bold">CHAR SET</div>
                        <div className="flex flex-wrap gap-1.5">
                          {(['standard', 'dense', 'minimal', 'blocks', 'binary'] as CharSetType[]).map(
                            (cSet) => (
                              <button
                                key={cSet}
                                onClick={() => {
                                  setConfig((prev) => ({ ...prev, charSet: cSet }));
                                  setDisplayMode('live-canvas');
                                }}
                                className={`px-2.5 py-1 text-[9px] uppercase border ${
                                  config.charSet === cSet
                                    ? 'border-gold text-gold bg-gold/10 font-bold'
                                    : 'border-cream/15 text-cream/60'
                                }`}
                              >
                                {cSet}
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    )}

                    {/* Invert Switch */}
                    <div className="flex items-center justify-between pt-3 border-t border-cream/10">
                      <span className="text-[10px] text-cream/70 uppercase font-bold">INVERT LUMINANCE</span>
                      <button
                        onClick={() => {
                          setConfig((prev) => ({ ...prev, invert: !prev.invert }));
                          setDisplayMode('live-canvas');
                        }}
                        className={`px-3 py-1 text-[9px] border transition-colors ${
                          config.invert
                            ? 'border-magenta text-magenta bg-magenta/10 font-bold'
                            : 'border-cream/20 text-cream/50'
                        }`}
                      >
                        {config.invert ? 'INVERTED' : 'STANDARD'}
                      </button>
                    </div>
                  </div>
                )}

                {/* 2. POST EFFECTS (PFX) TAB */}
                {activeTab === 'effects' && (
                  <div className="space-y-5">
                    {/* Bloom FX */}
                    <div className="space-y-2 p-3 bg-cream/5 border border-cream/10">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-gold">BLOOM GLOW</span>
                        <input
                          type="checkbox"
                          checked={config.pfx.bloom.enabled}
                          onChange={(e) => {
                            setConfig((prev) => ({
                              ...prev,
                              pfx: {
                                ...prev.pfx,
                                bloom: { ...prev.pfx.bloom, enabled: e.target.checked }
                              }
                            }));
                            setDisplayMode('live-canvas');
                          }}
                          className="accent-gold w-4 h-4 cursor-pointer"
                        />
                      </div>
                      {config.pfx.bloom.enabled && (
                        <div className="space-y-1 pt-1">
                          <div className="flex justify-between text-[9px] text-cream/60">
                            <span>INTENSITY</span>
                            <span>{config.pfx.bloom.intensity}%</span>
                          </div>
                          <input
                            type="range"
                            min={5}
                            max={100}
                            value={config.pfx.bloom.intensity}
                            onChange={(e) => {
                              setConfig((prev) => ({
                                ...prev,
                                pfx: {
                                  ...prev.pfx,
                                  bloom: { ...prev.pfx.bloom, intensity: Number(e.target.value) }
                                }
                              }));
                              setDisplayMode('live-canvas');
                            }}
                            className="w-full accent-gold h-1.5 bg-cream/10"
                          />
                        </div>
                      )}
                    </div>

                    {/* Vignette FX */}
                    <div className="space-y-2 p-3 bg-cream/5 border border-cream/10">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-cream">RADIAL VIGNETTE</span>
                        <input
                          type="checkbox"
                          checked={config.pfx.vignette.enabled}
                          onChange={(e) => {
                            setConfig((prev) => ({
                              ...prev,
                              pfx: {
                                ...prev.pfx,
                                vignette: { ...prev.pfx.vignette, enabled: e.target.checked }
                              }
                            }));
                            setDisplayMode('live-canvas');
                          }}
                          className="accent-gold w-4 h-4 cursor-pointer"
                        />
                      </div>
                      {config.pfx.vignette.enabled && (
                        <div className="space-y-1 pt-1">
                          <div className="flex justify-between text-[9px] text-cream/60">
                            <span>INTENSITY</span>
                            <span>{config.pfx.vignette.intensity}%</span>
                          </div>
                          <input
                            type="range"
                            min={5}
                            max={100}
                            value={config.pfx.vignette.intensity}
                            onChange={(e) => {
                              setConfig((prev) => ({
                                ...prev,
                                pfx: {
                                  ...prev.pfx,
                                  vignette: { ...prev.pfx.vignette, intensity: Number(e.target.value) }
                                }
                              }));
                              setDisplayMode('live-canvas');
                            }}
                            className="w-full accent-gold h-1.5 bg-cream/10"
                          />
                        </div>
                      )}
                    </div>

                    {/* Scanlines FX */}
                    <div className="space-y-2 p-3 bg-cream/5 border border-cream/10">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase text-cream">CRT SCANLINES</span>
                        <input
                          type="checkbox"
                          checked={config.pfx.scanLines.enabled}
                          onChange={(e) => {
                            setConfig((prev) => ({
                              ...prev,
                              pfx: {
                                ...prev.pfx,
                                scanLines: { ...prev.pfx.scanLines, enabled: e.target.checked }
                              }
                            }));
                            setDisplayMode('live-canvas');
                          }}
                          className="accent-gold w-4 h-4 cursor-pointer"
                        />
                      </div>
                      {config.pfx.scanLines.enabled && (
                        <div className="space-y-1 pt-1">
                          <div className="flex justify-between text-[9px] text-cream/60">
                            <span>INTENSITY</span>
                            <span>{config.pfx.scanLines.intensity}%</span>
                          </div>
                          <input
                            type="range"
                            min={5}
                            max={100}
                            value={config.pfx.scanLines.intensity}
                            onChange={(e) => {
                              setConfig((prev) => ({
                                ...prev,
                                pfx: {
                                  ...prev.pfx,
                                  scanLines: { ...prev.pfx.scanLines, intensity: Number(e.target.value) }
                                }
                              }));
                              setDisplayMode('live-canvas');
                            }}
                            className="w-full accent-gold h-1.5 bg-cream/10"
                          />
                        </div>
                      )}
                    </div>

                    {/* Chromatic & Glitch */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-cream/5 border border-cream/10 space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] uppercase font-bold">CHROMATIC</span>
                          <input
                            type="checkbox"
                            checked={config.pfx.chromatic.enabled}
                            onChange={(e) => {
                              setConfig((prev) => ({
                                ...prev,
                                pfx: {
                                  ...prev.pfx,
                                  chromatic: { ...prev.pfx.chromatic, enabled: e.target.checked }
                                }
                              }));
                              setDisplayMode('live-canvas');
                            }}
                            className="accent-gold"
                          />
                        </div>
                      </div>

                      <div className="p-3 bg-cream/5 border border-cream/10 space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] uppercase font-bold">GLITCH</span>
                          <input
                            type="checkbox"
                            checked={config.pfx.glitch.enabled}
                            onChange={(e) => {
                              setConfig((prev) => ({
                                ...prev,
                                pfx: {
                                  ...prev.pfx,
                                  glitch: { ...prev.pfx.glitch, enabled: e.target.checked }
                                }
                              }));
                              setDisplayMode('live-canvas');
                            }}
                            className="accent-gold"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. COLOR & BACKGROUND TAB */}
                {activeTab === 'color' && (
                  <div className="space-y-5">
                    {/* Tint & Blend Mode */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] text-cream/70 uppercase font-bold">
                        <span>COLOR TINT</span>
                        <span>{config.tintOpacity}%</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          value={config.tint}
                          onChange={(e) => {
                            setConfig((prev) => ({ ...prev, tint: e.target.value }));
                            setDisplayMode('live-canvas');
                          }}
                          className="w-8 h-8 rounded border border-cream/30 cursor-pointer bg-transparent"
                        />
                        <input
                          type="range"
                          min={0}
                          max={100}
                          value={config.tintOpacity}
                          onChange={(e) => {
                            setConfig((prev) => ({ ...prev, tintOpacity: Number(e.target.value) }));
                            setDisplayMode('live-canvas');
                          }}
                          className="flex-grow accent-gold h-1.5 bg-cream/10"
                        />
                      </div>
                    </div>

                    {/* Brightness & Contrast */}
                    <div className="space-y-1.5 pt-3 border-t border-cream/10">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-cream/60 uppercase">BRIGHTNESS</span>
                        <span className="text-gold">{config.brightness}</span>
                      </div>
                      <input
                        type="range"
                        min={-50}
                        max={50}
                        value={config.brightness}
                        onChange={(e) => {
                          setConfig((prev) => ({ ...prev, brightness: Number(e.target.value) }));
                          setDisplayMode('live-canvas');
                        }}
                        className="w-full accent-gold h-1.5 bg-cream/10"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-cream/60 uppercase">CONTRAST</span>
                        <span className="text-gold">{config.contrast}%</span>
                      </div>
                      <input
                        type="range"
                        min={50}
                        max={200}
                        value={config.contrast}
                        onChange={(e) => {
                          setConfig((prev) => ({ ...prev, contrast: Number(e.target.value) }));
                          setDisplayMode('live-canvas');
                        }}
                        className="w-full accent-gold h-1.5 bg-cream/10"
                      />
                    </div>

                    {/* Background Layer Mode */}
                    <div className="space-y-2 pt-3 border-t border-cream/10">
                      <div className="text-[10px] text-cream/60 uppercase font-bold">BACKGROUND MODE</div>
                      <div className="grid grid-cols-4 gap-1">
                        {(['solid', 'blurred', 'photo', 'none'] as BgMode[]).map((mode) => (
                          <button
                            key={mode}
                            onClick={() => {
                              setConfig((prev) => ({ ...prev, bgMode: mode }));
                              setDisplayMode('live-canvas');
                            }}
                            className={`py-1.5 text-[9px] uppercase border ${
                              config.bgMode === mode
                                ? 'border-gold text-gold bg-gold/15 font-bold'
                                : 'border-cream/15 text-cream/50'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. MOTION & ANIMATION TAB */}
                {activeTab === 'motion' && (
                  <div className="space-y-5">
                    {/* Animated Toggle */}
                    <div className="flex items-center justify-between p-3 bg-cream/5 border border-cream/10">
                      <span className="text-[10px] text-cream uppercase font-bold">ENABLE ANIMATION</span>
                      <input
                        type="checkbox"
                        checked={config.animated}
                        onChange={(e) => {
                          setConfig((prev) => ({ ...prev, animated: e.target.checked }));
                          setDisplayMode('live-canvas');
                        }}
                        className="accent-gold w-4 h-4 cursor-pointer"
                      />
                    </div>

                    {/* Animation Style */}
                    <div className="space-y-2">
                      <div className="text-[10px] text-cream/60 uppercase font-bold">ANIMATION STYLE</div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(['wave', 'pulse', 'shimmer', 'ripple', 'flicker'] as AnimStyle[]).map((st) => (
                          <button
                            key={st}
                            onClick={() => {
                              setConfig((prev) => ({ ...prev, animStyle: st }));
                              setDisplayMode('live-canvas');
                            }}
                            className={`py-2 text-[10px] uppercase border ${
                              config.animStyle === st
                                ? 'border-gold text-gold bg-gold/15 font-bold'
                                : 'border-cream/15 text-cream/60 hover:text-cream'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Animation Speed */}
                    <div className="space-y-1.5 pt-3 border-t border-cream/10">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-cream/60 uppercase">SPEED INTENSITY</span>
                        <span className="text-gold">{config.animSpeed.intensity}%</span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={200}
                        value={config.animSpeed.intensity}
                        onChange={(e) => {
                          setConfig((prev) => ({
                            ...prev,
                            animSpeed: { ...prev.animSpeed, intensity: Number(e.target.value) }
                          }));
                          setDisplayMode('live-canvas');
                        }}
                        className="w-full accent-gold h-1.5 bg-cream/10"
                      />
                    </div>

                    {/* Animation Wave Intensity */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-cream/60 uppercase">AMPLITUDE INTENSITY</span>
                        <span className="text-gold">{config.animIntensity.intensity}%</span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={100}
                        value={config.animIntensity.intensity}
                        onChange={(e) => {
                          setConfig((prev) => ({
                            ...prev,
                            animIntensity: { ...prev.animIntensity, intensity: Number(e.target.value) }
                          }));
                          setDisplayMode('live-canvas');
                        }}
                        className="w-full accent-gold h-1.5 bg-cream/10"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Reset & Status Bar */}
              <div className="p-4 border-t border-cream/15 bg-[#141414] flex items-center justify-between">
                <button
                  onClick={() => {
                    onPlayClick?.();
                    setConfig({ ...VIGNETTE_BLOOM_DEFAULT_CONFIG });
                    setDisplayMode('official-video');
                  }}
                  className="text-[10px] font-mono tracking-wider text-cream/60 hover:text-gold uppercase"
                >
                  ↺ RESET 21ST.DEV DEFAULT
                </button>

                <button
                  onClick={onClose}
                  className="bg-gold text-charcoal px-4 py-2 text-[10px] font-mono font-bold tracking-widest uppercase hover:bg-gold-light transition-colors"
                >
                  APPLY & RETURN
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
