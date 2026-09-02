import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MANIFESTO_TEXT, PRESS_MENTIONS, BRAND_CREDITS } from '../../data/lookbookData';
import { Starburst, OrbitalRing } from '../shared/Starburst';
import { Radio, Send, CheckCircle2, Award, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Chapter04TransmissionProps {
  onPlayClick?: () => void;
  onPlaySweep?: (type: 'open' | 'close' | 'chapter') => void;
}

export const Chapter04Transmission: React.FC<Chapter04TransmissionProps> = ({
  onPlayClick,
  onPlaySweep,
}) => {
  const [email, setEmail] = useState('');
  const [frequency, setFrequency] = useState('1420.405 MHz');
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Inquiries contact modal / state
  const [inquiryType, setInquiryType] = useState<'press' | 'stockist' | 'collab'>('press');
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    onPlaySweep?.('open');
    setIsSubscribed(true);

    // Confetti celebration in brand colors
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#F2C238', '#E54B2A', '#1F7275', '#E63988', '#FAF6EE']
    });
  };

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryEmail || !inquiryName) return;
    onPlaySweep?.('open');
    setInquirySent(true);
  };

  return (
    <section
      id="transmission-section"
      className="relative min-h-screen w-full bg-charcoal text-cream py-24 sm:py-32 px-4 sm:px-6 md:px-12 select-none overflow-hidden"
    >
      {/* Background Orbital Graphics */}
      <div className="absolute top-1/4 -right-24 opacity-15 pointer-events-none">
        <OrbitalRing size={650} color="#E63988" />
      </div>
      <div className="absolute bottom-1/3 -left-20 opacity-20 pointer-events-none">
        <Starburst size={320} points={24} color="#FAF6EE" speed={50} />
      </div>

      <div className="max-w-7xl mx-auto space-y-24 sm:space-y-32">
        {/* Section Header Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cream/20 pb-3 text-xs font-mono tracking-widest uppercase">
          <div className="flex items-center gap-3">
            <span className="bg-magenta text-cream px-2 py-0.5 text-[10px] font-bold">
              CH.04
            </span>
            <span className="font-bold text-cream">TRANSMISSION · MANIFESTO & ARCHIVE</span>
          </div>

          <div className="flex items-center gap-4 text-[10px] text-cream/70">
            <div className="flex items-center gap-1 text-gold">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>FREQ: 1420.405 MHz (HYDROGEN LINE)</span>
            </div>
          </div>
        </div>

        {/* 1. BRAND STORY / MANIFESTO (Art-Directed High-Fashion Editorial Typography) */}
        <div id="story-section" className="space-y-16 sm:space-y-20">
          {/* Section Headline Banner */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Starburst size={18} points={8} color="#E63988" speed={20} />
              <span className="text-xs font-mono tracking-[0.25em] text-magenta uppercase font-bold">
                CONCEPT & PHILOSOPHY // MANIFESTO
              </span>
            </div>

            <h2 className="font-syne font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl uppercase tracking-tight leading-[0.88] text-cream">
              {MANIFESTO_TEXT.headline}
            </h2>
          </div>

          {/* Grand Hero Quotation */}
          <div className="max-w-4xl space-y-4">
            <p className="font-editorial italic text-2xl sm:text-4xl md:text-5xl text-cream leading-tight">
              "{MANIFESTO_TEXT.quote}"
            </p>
            <div className="flex items-center gap-3 text-xs font-mono tracking-widest text-magenta uppercase font-bold">
              <span className="w-8 h-px bg-magenta/60" />
              <span>— {MANIFESTO_TEXT.quoteAuthor}</span>
            </div>
          </div>

          {/* 3-Column Narrative Flow (Pure Typography - No Boxes, No Outlines) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-14 text-cream/85">
            {/* Column 01 */}
            <div className="space-y-3">
              <div className="text-xs font-mono">
                <span className="text-gold font-bold tracking-widest uppercase block">
                  01 // THE PREMISE
                </span>
                <span className="text-[10px] text-cream/40 uppercase">OBSOLETE FUTURES</span>
              </div>
              <p className="text-sm sm:text-base font-mono leading-relaxed pt-1 text-cream/80">
                {MANIFESTO_TEXT.paragraphs[0]}
              </p>
            </div>

            {/* Column 02 */}
            <div className="space-y-3">
              <div className="text-xs font-mono">
                <span className="text-magenta font-bold tracking-widest uppercase block flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-magenta" />
                  02 // THE SYNTHESIS
                </span>
                <span className="text-[10px] text-magenta/70 uppercase">SPECULATIVE ARCHAEOLOGY</span>
              </div>
              <p className="text-sm sm:text-base font-mono leading-relaxed pt-1 text-cream/95">
                {MANIFESTO_TEXT.paragraphs[1]}
              </p>
            </div>

            {/* Column 03 */}
            <div className="space-y-3">
              <div className="text-xs font-mono">
                <span className="text-gold font-bold tracking-widest uppercase block">
                  03 // THE ATELIER
                </span>
                <span className="text-[10px] text-cream/40 uppercase">TOKYO & MILAN</span>
              </div>
              <p className="text-sm sm:text-base font-mono leading-relaxed pt-1 text-cream/80">
                {MANIFESTO_TEXT.paragraphs[2]}
              </p>
            </div>
          </div>

          {/* Minimal Colophon Credits Strip (Clean Monospace Text - No Box Outlines) */}
          <div className="space-y-3 pt-4 opacity-75">
            <div className="text-[10px] font-mono tracking-widest uppercase text-gold font-bold">
              ATELIER COLOPHON // PRODUCTION CREDITS
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs font-mono text-cream/70">
              <div>
                <span className="text-cream/40">DIRECTION: </span>
                <span className="text-cream font-bold">{BRAND_CREDITS.creativeDirection}</span>
              </div>
              <div>
                <span className="text-cream/40">PHOTOGRAPHY: </span>
                <span className="text-cream font-bold">{BRAND_CREDITS.photography}</span>
              </div>
              <div>
                <span className="text-cream/40">TYPOGRAPHY: </span>
                <span className="text-cream font-bold">{BRAND_CREDITS.typography}</span>
              </div>
              <div>
                <span className="text-gold font-bold">LIMITED NUMBERED EDITIONS</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. PRESS & EDITORIAL CITATIONS */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-cream/20 pb-3">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase font-bold text-cream">
              <Award className="w-4 h-4 text-gold" />
              <span>CRITICAL RECEPTION & EDITORIAL HONORS</span>
            </div>
            <span className="text-[10px] font-mono text-cream/60">GLOBAL ARCHIVE</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRESS_MENTIONS.map((item, idx) => (
              <div
                key={idx}
                className="bg-cream/5 border border-cream/10 p-5 hover:border-gold/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-gold font-bold mb-2">
                    <span>{item.outlet}</span>
                    <span className="text-[9px] px-2 py-0.5 border border-gold/40 text-cream/80">
                      {item.score}
                    </span>
                  </div>
                  <p className="text-xs font-editorial italic text-cream/90 leading-relaxed">
                    "{item.quote}"
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-cream/10 text-[9px] font-mono text-cream/50 flex items-center justify-between">
                  <span>DISPATCH NO. 0{idx + 1}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. INTERACTIVE FREQUENCY NEWSLETTER TERMINAL */}
        <div className="bg-gradient-to-br from-charcoal via-[#222222] to-charcoal border-2 border-magenta/50 p-6 sm:p-10 md:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-magenta/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-mono text-magenta uppercase font-bold mb-2">
                <Radio className="w-4 h-4 animate-ping" />
                <span>FREQUENCY SUBSCRIPTION</span>
              </div>
              <h3 className="font-syne font-black text-3xl sm:text-4xl uppercase tracking-tight text-cream">
                JOIN THE TRANSMISSION
              </h3>
              <p className="mt-3 text-xs sm:text-sm font-mono text-cream/80 leading-relaxed">
                Receive private release dispatches, atelier private view invitations, and technical silhouette blueprints ahead of seasonal reveals.
              </p>
            </div>

            <div className="lg:col-span-6">
              {!isSubscribed ? (
                <form onSubmit={handleSubscribe} className="space-y-4">
                  {/* Frequency Selector Pills */}
                  <div className="flex flex-wrap gap-2 text-[10px] font-mono">
                    {['1420.405 MHz (GLOBAL)', '2400.000 MHz (ATELIER)', '5800.000 MHz (VIP)'].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => {
                          onPlayClick?.();
                          setFrequency(f);
                        }}
                        className={`px-2.5 py-1 border transition-colors ${
                          frequency === f
                            ? 'border-magenta text-magenta bg-magenta/10 font-bold'
                            : 'border-cream/20 text-cream/60 hover:text-cream'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>

                  {/* Input and Submit */}
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      required
                      placeholder="ENTER OPERATOR EMAIL //"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-grow bg-charcoal border border-cream/30 px-4 py-3 text-xs font-mono text-cream placeholder:text-cream/40 focus:outline-none focus:border-magenta"
                    />
                    <button
                      type="submit"
                      onClick={() => onPlayClick?.()}
                      className="bg-magenta text-cream font-mono font-bold text-xs uppercase tracking-widest px-6 py-3 hover:bg-magenta-light transition-colors flex items-center justify-center gap-2 shadow-lg"
                    >
                      <span>TRANSMIT</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="block text-[9px] font-mono text-cream/50">
                    * ZERO COMMERCE SPAM · ONLY ARCHIVAL BLUEPRINTS
                  </span>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-magenta/20 border border-magenta p-6 text-center space-y-2"
                >
                  <CheckCircle2 className="w-8 h-8 text-magenta mx-auto" />
                  <div className="font-syne font-bold text-lg uppercase text-cream">
                    TRANSMISSION FREQUENCY LOCKED
                  </div>
                  <p className="text-xs font-mono text-cream/80">
                    Welcome to the registry ({email}). Confirmation dispatch sent at {frequency}.
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* 4. CONTACT & INQUIRIES (PRESS / STOCKISTS / COLLABS) */}
        <div className="border-t border-cream/20 pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="text-xs font-mono text-gold tracking-widest uppercase font-bold mb-2">
                COMMUNICATION MATRIX
              </div>
              <h3 className="font-syne font-extrabold text-3xl sm:text-4xl uppercase text-cream">
                EDITORIAL & STOCKIST INQUIRIES
              </h3>
              <p className="mt-3 text-xs sm:text-sm font-mono text-cream/70 leading-relaxed">
                Direct conduit for museum acquisitions, fashion editorial loans, global stockists, and interdisciplinary collaborations.
              </p>

              <div className="mt-6 space-y-2 text-xs font-mono text-cream/80">
                <div>HQ: STUDIO ECO II · TOKYO // MILAN</div>
                <div>PRESS: PRESS@ECO2-ARCHIVE.COM</div>
                <div>STOCKISTS: CURATION@ECO2-ARCHIVE.COM</div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-cream/5 border border-cream/15 p-6 sm:p-8">
              {!inquirySent ? (
                <form onSubmit={handleSendInquiry} className="space-y-4">
                  {/* Inquiry Type Tabs */}
                  <div className="flex gap-2">
                    {(['press', 'stockist', 'collab'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          onPlayClick?.();
                          setInquiryType(type);
                        }}
                        className={`flex-1 py-2 text-[10px] font-mono uppercase tracking-widest border transition-colors ${
                          inquiryType === type
                            ? 'border-gold text-gold bg-gold/10 font-bold'
                            : 'border-cream/20 text-cream/60 hover:text-cream'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-mono text-cream/60 uppercase mb-1">
                        YOUR NAME / INSTITUTION
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="E.g. Elena Rostova / Vogue"
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        className="w-full bg-charcoal border border-cream/20 px-3 py-2 text-xs font-mono text-cream focus:outline-none focus:border-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-mono text-cream/60 uppercase mb-1">
                        OFFICIAL EMAIL
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="operator@domain.com"
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        className="w-full bg-charcoal border border-cream/20 px-3 py-2 text-xs font-mono text-cream focus:outline-none focus:border-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-mono text-cream/60 uppercase mb-1">
                      MESSAGE / SPECIFICATION BRIEF
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Outline editorial dates, sample requests, or gallery showcase inquiries..."
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      className="w-full bg-charcoal border border-cream/20 p-3 text-xs font-mono text-cream focus:outline-none focus:border-gold resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    onClick={() => onPlayClick?.()}
                    className="w-full bg-cream text-charcoal font-mono font-bold text-xs uppercase tracking-widest py-3 hover:bg-gold transition-colors flex items-center justify-center gap-2"
                  >
                    <span>TRANSMIT OFFICIAL INQUIRY</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div className="text-center py-8 space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-gold mx-auto" />
                  <div className="font-syne font-bold text-base uppercase text-cream">
                    INQUIRY REGISTERED
                  </div>
                  <p className="text-xs font-mono text-cream/70">
                    Thank you {inquiryName}. Our atelier communication officer will respond within 24 hours.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 5. MINIMAL EDITORIAL FOOTER */}
        <footer className="border-t border-cream/20 pt-10 pb-6 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono text-cream/60">
          <div className="flex items-center gap-3">
            <Starburst size={20} points={8} color="#FAF6EE" speed={20} />
            <span>ECO II · RETRO-FUTURIST LOOKBOOK</span>
            <span>// ALL RIGHTS RESERVED 2026</span>
          </div>

          {/* Social / Press Links */}
          <div className="flex items-center gap-6 font-semibold uppercase tracking-widest text-[11px]">
            <a href="#hero" className="hover:text-gold transition-colors">TOP ↑</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">INSTAGRAM</a>
            <a href="https://are.na" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">ARE.NA</a>
            <a href="https://vogue.com" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">ARCHIVE</a>
          </div>
        </footer>
      </div>
    </section>
  );
};
