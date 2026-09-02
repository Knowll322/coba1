import React, { useState } from 'react';
import type { LookItem } from '../../types/lookbook';
import { ArrowUpRight, Zap } from 'lucide-react';

interface RetroTelevisionHookProps {
  look: LookItem;
  onSelectLook: (look: LookItem) => void;
  onPlayClick?: () => void;
}

export const RetroTelevisionHook: React.FC<RetroTelevisionHookProps> = ({
  look,
  onSelectLook,
  onPlayClick,
}) => {
  const [isPowerOn, setIsPowerOn] = useState<boolean>(true);
  const [isDegaussing, setIsDegaussing] = useState<boolean>(false);
  const [channel, setChannel] = useState<number>(6);

  const handleDegauss = () => {
    onPlayClick?.();
    setIsDegaussing(true);
    setTimeout(() => setIsDegaussing(false), 450);
  };

  const handleTogglePower = () => {
    onPlayClick?.();
    setIsPowerOn((prev) => !prev);
  };

  const handleChannelCycle = () => {
    onPlayClick?.();
    handleDegauss();
    setChannel((prev) => (prev === 6 ? 3 : prev === 3 ? 8 : 6));
  };

  return (
    <div className="relative my-12 sm:my-20 flex flex-col items-center select-none">
      {/* Outer Mid-Century Walnut Woodgrain Cabinet */}
      <div className="relative w-full max-w-4xl mx-auto">
        
        {/* ========================================================================= */}
        {/* 1. TOP SPACE-AGE TELESCOPIC ANTENNAS & CHROME HANDLE */}
        {/* ========================================================================= */}
        <div className="absolute -top-14 sm:-top-16 left-1/2 -translate-x-1/2 flex items-end justify-center pointer-events-none z-20">
          {/* Left Chrome Antenna with Ball Tip */}
          <div className="relative transform -rotate-35 origin-bottom translate-x-3">
            <div className="w-2 h-2 rounded-full bg-[#eee] shadow-[0_0_4px_rgba(255,255,255,0.8)] -mb-0.5 mx-auto" />
            <div className="w-1.5 h-16 sm:h-20 bg-gradient-to-r from-[#999] via-[#eee] to-[#666] shadow-md rounded-full" />
            <div className="w-3 h-3 rounded-full bg-[#444] border border-[#222] -mt-1 mx-auto" />
          </div>

          {/* Center Carrying Handle Bar */}
          <div className="w-28 sm:w-36 h-7 border-4 border-t-0 border-[#2a1a12] rounded-b-xl bg-gradient-to-b from-transparent to-[#150d09]/40 shadow-md flex items-center justify-center -translate-y-2">
            <div className="w-16 h-1.5 bg-[#4a2e1d] rounded-full border border-black/40" />
          </div>

          {/* Right Chrome Antenna with Ball Tip */}
          <div className="relative transform rotate-35 origin-bottom -translate-x-3">
            <div className="w-2 h-2 rounded-full bg-[#eee] shadow-[0_0_4px_rgba(255,255,255,0.8)] -mb-0.5 mx-auto" />
            <div className="w-1.5 h-20 sm:h-24 bg-gradient-to-r from-[#999] via-[#eee] to-[#666] shadow-md rounded-full" />
            <div className="w-3 h-3 rounded-full bg-[#444] border border-[#222] -mt-1 mx-auto" />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. THE MAIN WOODGRAIN TELEVISION CABINET (TACTILE RETRO TEXTURE) */}
        {/* ========================================================================= */}
        <div className="relative rounded-[2.8rem] p-4 sm:p-7 md:p-9 shadow-[0_30px_90px_rgba(0,0,0,0.95),inset_0_2px_4px_rgba(255,255,255,0.25),inset_0_-4px_10px_rgba(0,0,0,0.8)] bg-gradient-to-b from-[#4a2c18] via-[#351c0e] to-[#241208] border-4 border-[#5a361e]">
          
          {/* Woodgrain Texture Overlay (Horizontal Striations & Fibers) */}
          <div
            className="absolute inset-0 rounded-[2.6rem] pointer-events-none opacity-40 mix-blend-overlay"
            style={{
              backgroundImage: `repeating-linear-gradient(
                0deg,
                rgba(0,0,0,0.3) 0px,
                rgba(255,255,255,0.08) 2px,
                rgba(0,0,0,0.4) 4px,
                rgba(255,200,150,0.05) 7px,
                rgba(0,0,0,0.3) 10px
              )`
            }}
          />

          {/* Inlaid Polished Brass Frame Pinstripe */}
          <div className="absolute inset-3 sm:inset-4 rounded-[2.3rem] border-2 border-[#d4af37]/40 pointer-events-none shadow-[inset_0_0_8px_rgba(212,175,55,0.3)]" />

          {/* Top Chassis Brass Plate & Ventilation Grille */}
          <div className="relative z-10 flex items-center justify-between pb-3.5 mb-5 border-b border-[#d4af37]/20 text-xs font-mono">
            <div className="flex items-center gap-3">
              {/* Molded Screws */}
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1c120c] border border-[#d4af37]/50 shadow-inner flex items-center justify-center text-[7px] text-[#d4af37]">+</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#1c120c] border border-[#d4af37]/50 shadow-inner flex items-center justify-center text-[7px] text-[#d4af37]">+</span>
              </div>
              <span className="text-[10px] tracking-[0.25em] text-[#e8c374] uppercase font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                ✦ TRINITRON DE-LUXE · COLOR CRT-2026 ✦
              </span>
            </div>

            <div className="flex items-center gap-3 text-[9px] text-[#d4af37]/80 font-mono tracking-widest uppercase">
              <span className="hidden sm:inline bg-[#1c120c] px-2.5 py-0.5 border border-[#d4af37]/30 rounded-full">
                VHF / UHF HIGH GAIN
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                <span className="text-[#eee] font-bold">CH 0{channel}</span>
              </span>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* 3. INNER TELEVISION BEZEL: CRT BULBOUS TUBE & RIGHT CONTROL PANEL */}
          {/* ========================================================================= */}
          <div className="relative z-10 w-full bg-[#1b1b1e] border-4 border-[#121214] rounded-3xl p-3 sm:p-5 shadow-[inset_0_6px_20px_rgba(0,0,0,0.95)] flex flex-col md:flex-row gap-5 items-center">
            
            {/* ----------------------------------------------------------------------- */}
            {/* A. BULBOUS CURVED CRT SCREEN GLASS (4:3 RATIO) */}
            {/* ----------------------------------------------------------------------- */}
            <div
              className="relative flex-grow w-full aspect-[4/3] max-h-[460px] bg-black rounded-[2rem] overflow-hidden border-8 border-[#28282e] shadow-[0_0_30px_rgba(0,0,0,0.9),inset_0_0_50px_rgba(0,0,0,0.98)] cursor-pointer group"
              onClick={() => {
                onPlayClick?.();
                onSelectLook(look);
              }}
            >
              {/* Degauss Magnetic Shockwave Flash */}
              {isDegaussing && (
                <div className="absolute inset-0 z-40 bg-cyan-200/80 mix-blend-screen animate-ping pointer-events-none" />
              )}

              {/* CRT Screen Powered State */}
              {isPowerOn ? (
                <div className="w-full h-full relative overflow-hidden flex items-center justify-center bg-black">
                  {/* Looping 21st.dev Video Broadcast Render */}
                  <video
                    src={look.videoUrl}
                    poster={look.videoPoster || look.image}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    autoPlay
                    muted
                    loop
                    playsInline
                  />

                  {/* Retro Phosphor OSD (On-Screen Display) in Bright Lime Green */}
                  <div className="absolute top-4 left-4 z-30 flex flex-col text-[10px] font-mono tracking-widest text-[#00ff66] drop-shadow-[0_0_6px_rgba(0,255,102,0.9)] pointer-events-none uppercase font-bold">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-ping" />
                      <span>CH 0{channel} · AV-COLOR</span>
                    </div>
                    <span className="text-[8px] text-[#00ff66]/80 mt-0.5 tracking-wider">
                      DEPTH -4200M // SIREN TRANSMISSION
                    </span>
                  </div>

                  {/* Top Right Live Recording Phosphor Stamp */}
                  <div className="absolute top-4 right-4 z-30 text-[9px] font-mono text-[#ff3366] font-bold tracking-widest drop-shadow-[0_0_6px_rgba(255,51,102,0.9)] flex items-center gap-1.5 pointer-events-none">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff3366] animate-pulse" />
                    <span>REC ● 60FPS</span>
                  </div>

                  {/* Retro CRT Horizontal Scanlines Overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-45 z-10"
                    style={{
                      backgroundImage: `repeating-linear-gradient(
                        0deg,
                        rgba(0, 0, 0, 0.6) 0px,
                        rgba(0, 0, 0, 0.6) 2px,
                        transparent 2px,
                        transparent 4px
                      )`
                    }}
                  />

                  {/* Bulbous Convex Curved Glass Glare Arc (Authentic Spherical Reflection) */}
                  <div
                    className="absolute -top-[60%] -left-[30%] w-[160%] h-[140%] pointer-events-none z-20 rounded-full opacity-35"
                    style={{
                      background: 'radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.1) 45%, transparent 70%)'
                    }}
                  />

                  {/* CRT Vignette Deep Edge Darkening */}
                  <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.95)] pointer-events-none z-20" />

                  {/* Hover Inspect Indicator */}
                  <div className="absolute bottom-4 right-4 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#e8c374] text-[#1a1008] px-3 py-1.5 text-[9px] font-mono font-bold tracking-wider uppercase flex items-center gap-1.5 shadow-xl pointer-events-none">
                    <span>INSPECT ARCHIVE</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ) : (
                /* CRT Standby State */
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#070709] text-[#777] font-mono text-xs">
                  <span className="w-2 h-2 rounded-full bg-red-600 mb-2 shadow-[0_0_12px_red]" />
                  <span className="tracking-widest uppercase text-[9px] text-cream/40">CATHODE TUBE STANDBY</span>
                </div>
              )}
            </div>

            {/* ----------------------------------------------------------------------- */}
            {/* B. RIGHT CONTROL PANEL (HEAVY CHUNKY RETRO HARDWARE & SPEAKER GRILL) */}
            {/* ----------------------------------------------------------------------- */}
            <div className="w-full md:w-44 flex md:flex-col items-center justify-between gap-4 p-3.5 bg-[#121214] rounded-2xl border-2 border-[#25252c] shadow-[inset_0_2px_8px_rgba(0,0,0,0.8)]">
              
              {/* 1. Chunky Ribbed Bakelite Channel Knob with Numerical Dial */}
              <div className="flex flex-col items-center gap-1.5">
                <div className="text-[8px] font-mono tracking-widest text-[#d4af37] uppercase font-bold">
                  VHF CHANNEL
                </div>

                <div className="relative">
                  {/* Numbered Ring Markings */}
                  <div className="w-16 h-16 rounded-full border border-[#d4af37]/30 bg-[#0d0d10] shadow-inner flex items-center justify-center">
                    {/* The Knob Itself */}
                    <button
                      onClick={handleChannelCycle}
                      className="relative w-12 h-12 rounded-full bg-gradient-to-b from-[#3a3a44] via-[#222228] to-[#121216] border-2 border-[#5a5a68] shadow-[0_6px_12px_rgba(0,0,0,0.9),inset_0_2px_4px_rgba(255,255,255,0.3)] flex items-center justify-center hover:scale-105 active:rotate-45 transition-transform"
                      title="Rotate Channel"
                    >
                      {/* Heavy Ribbed Texture on Knob Edge */}
                      <div className="absolute inset-0 rounded-full border-4 border-dashed border-[#444]/40" />
                      {/* Gold Indicator Pointer */}
                      <div className="w-1.5 h-4 bg-[#e8c374] rounded-full -translate-y-2 shadow-[0_0_6px_#e8c374]" />
                    </button>
                  </div>
                </div>

                <span className="text-[8px] font-mono tracking-widest text-[#aaa] font-bold">
                  POS: 0{channel}
                </span>
              </div>

              {/* 2. Degauss & Tuning Hardware Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={handleDegauss}
                  className="px-2.5 py-1.5 rounded-md bg-gradient-to-b from-[#2a2a32] to-[#15151a] border border-[#444] text-[#e8c374] hover:bg-[#e8c374] hover:text-[#111] transition-all text-[8px] font-mono font-bold flex items-center gap-1 shadow-md active:scale-95"
                  title="Degauss Magnetic Coil"
                >
                  <Zap className="w-3 h-3" />
                  <span>DEGAUSS</span>
                </button>
              </div>

              {/* 3. Woven Cloth Speaker Grill (Tactile Retro Mesh) */}
              <div
                className="hidden md:block w-full h-20 rounded-lg border-2 border-[#1e1e24] shadow-inner"
                style={{
                  backgroundImage: `radial-gradient(circle at center, #d4af37 1px, transparent 1px), radial-gradient(circle at center, #3a2a1c 1.5px, #120d09 1.5px)`,
                  backgroundSize: '5px 5px, 10px 10px',
                  backgroundColor: '#16100a'
                }}
              />

              {/* 4. Power Toggle Rocker Switch with Red Neon Pilot Light */}
              <div className="flex items-center gap-2.5 pt-1">
                <button
                  onClick={handleTogglePower}
                  className={`w-9 h-9 rounded-full border-2 transition-all flex items-center justify-center shadow-lg active:scale-95 ${
                    isPowerOn
                      ? 'bg-red-600 border-red-300 shadow-[0_0_15px_rgba(239,68,68,0.9)]'
                      : 'bg-[#222] border-[#444]'
                  }`}
                  title="Main Power"
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-white shadow-inner" />
                </button>
                <div className="flex flex-col text-[7px] font-mono font-bold leading-tight">
                  <span className={isPowerOn ? 'text-red-400' : 'text-cream/30'}>POWER</span>
                  <span className="text-cream/50">{isPowerOn ? 'ON' : 'OFF'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. RETRO MID-CENTURY WOODEN PEG LEGS WITH BRASS TIPS */}
        {/* ========================================================================= */}
        <div className="w-full flex justify-between px-16 sm:px-24 -mt-2 pointer-events-none relative z-0">
          {/* Left Angled Tapered Wooden Leg */}
          <div className="flex flex-col items-center transform -rotate-12 origin-top">
            <div className="w-7 h-10 sm:h-14 bg-gradient-to-r from-[#3a1e0f] via-[#5a3219] to-[#241208] shadow-2xl rounded-t-sm" />
            <div className="w-5 h-4 bg-gradient-to-r from-[#b38f2a] via-[#f3d36b] to-[#916f1c] rounded-b-md shadow-md border-t border-black/40" />
          </div>

          {/* Right Angled Tapered Wooden Leg */}
          <div className="flex flex-col items-center transform rotate-12 origin-top">
            <div className="w-7 h-10 sm:h-14 bg-gradient-to-r from-[#241208] via-[#5a3219] to-[#3a1e0f] shadow-2xl rounded-t-sm" />
            <div className="w-5 h-4 bg-gradient-to-r from-[#916f1c] via-[#f3d36b] to-[#b38f2a] rounded-b-md shadow-md border-t border-black/40" />
          </div>
        </div>
      </div>

      {/* Minimal Bottom Caption */}
      <div
        onClick={() => {
          onPlayClick?.();
          onSelectLook(look);
        }}
        className="mt-6 flex items-center gap-2 text-xs font-mono text-cream/70 hover:text-gold cursor-pointer transition-colors uppercase tracking-[0.2em]"
      >
        <span className="font-bold text-[#e8c374]">{look.lookNumber}</span>
        <span>·</span>
        <span>{look.title}</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </div>
    </div>
  );
};
