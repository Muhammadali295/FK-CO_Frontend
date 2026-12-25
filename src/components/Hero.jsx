// src/components/Hero.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Check,
  ShieldCheck,
  MapPin,
  Sparkles,
  CheckCircle2,
  Lock,
  Home,
} from 'lucide-react';

const HERO_BG =
  'https://sell.fkandcoestate.com/wp-content/uploads/2026/12/Estate-Agency-1.jpeg';
// Local save karne ke baad upar wali line ko is se replace kar sakte hain:
// const HERO_BG = '/Estate-Agency-1.jpeg';

const VALUATION_URL = 'https://sell.fkandcoestate.com/#book';

const COVERED_AREAS = [
  'Sheldon',
  'Yardley',
  'Kitts Green',
  'Acocks Green',
  'Hall Green',
  'Castle Bromwich',
  'Olton',
  'Solihull',
];

const FEE_TIERS = [
  {
    id: 'up-to-300k',
    badge: 'Launch Offer',
    range: 'Homes up to £300,000',
    sublabel: 'First 5 sellers',
    price: '£999',
    feeNote: 'Paid on completion',
  },
  {
    id: '300k-to-500k',
    badge: null,
    range: 'Homes £300,000 to £500,000',
    sublabel: 'Standard fixed fee',
    price: '£1,499',
    feeNote: 'Paid on completion',
  },
  {
    id: '500k-plus',
    badge: null,
    range: 'Homes £500,000 and above',
    sublabel: 'Standard fixed fee',
    price: '£2,999',
    feeNote: 'Paid on completion',
  },
];

const INCLUDED_ITEMS = [
  'Free, honest home valuation',
  'Listed on OnTheMarket',
  'Viewings arranged & handled',
  'Every offer negotiated for you',
  'Sales progression to completion',
  'One contact: Faisal, start to finish',
  'ID & AML checks included',
  'Professional photos (first 5 sellers)',
];

export default function Hero() {
  const [selectedTier, setSelectedTier] = useState(null);
  const activeTier = FEE_TIERS.find((tier) => tier.id === selectedTier);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-[#051329] pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden"
    >
      {/* Background Aerial Image & Soft Navy Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG}
          alt="Aerial view of East Birmingham & Solihull homes"
          className="w-full h-full object-cover object-center sm:scale-105 brightness-90 contrast-105 saturate-[0.65]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#051329]/90 via-[#071B35]/65 to-[#051329]/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#051329] via-transparent to-[#051329]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/10 via-transparent to-transparent" />
      </div>

      {/* Decorative Floating Luxury Circles */}
      <div className="absolute top-1/4 left-10 w-72 h-72 sm:w-96 sm:h-96 bg-[#D4A44A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 sm:w-96 sm:h-96 bg-blue-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Main 2-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Copy, Actions & Faisal Card */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full glass-panel border border-[#D4A44A]/40 mb-5 sm:mb-6 max-w-full"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4A44A] shrink-0" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.2em] font-medium text-[#F3E7C4] leading-tight">
                East Birmingham &amp; Solihull
                <span className="hidden sm:inline"> · Local &amp; Independent</span>
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A44A] animate-pulse shrink-0" />
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-serif-luxury text-[32px] min-[375px]:text-[38px] sm:text-6xl lg:text-[62px] xl:text-7xl font-bold tracking-tight text-white leading-[1.12]"
            >
              Trusted to Sell. <br />
              <span className="gold-text italic font-normal">
                Trusted to Let.
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-4 sm:mt-5 text-[15px] sm:text-lg text-slate-200 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed"
            >
              A friendly, local estate agency built on straight answers, honest
              valuations and proper knowledge of your streets. No pressure, no
              jargon and no obligation.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4"
            >
              <Link
                to="/buy"
                onClick={() => window.scrollTo(0, 0)}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2.5 group whitespace-nowrap cursor-pointer"
              >
                <span>Explore Properties</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#D4A44A]" />
              </Link>

              <a
                href={VALUATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full gold-bg gold-bg-hover text-[#071B35] font-bold text-sm sm:text-base shadow-xl shadow-[#D4A44A]/25 transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer group whitespace-nowrap"
              >
                <Award className="w-4 h-4 shrink-0" />
                <span>Book a Valuation</span>
              </a>
            </motion.div>

            {/* 3 Personal Trust Points */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-6 sm:mt-7 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-[13px] text-slate-200"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A44A] shrink-0" />
                Free, in-person &amp; no obligation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A44A] shrink-0" />
                Deal directly with Faisal, the owner
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A44A] shrink-0" />
                No sale, no fee · £0 upfront
              </span>
            </motion.div>

            {/* Faisal Khan Valuer Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="mt-6 sm:mt-7 flex justify-center lg:justify-start"
            >
              <div className="inline-flex items-center gap-3.5 sm:gap-4 px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-[#071B35]/85 backdrop-blur-md border border-[#D4A44A]/35 shadow-xl shadow-black/30 text-left w-full sm:w-auto sm:min-w-[300px] max-w-sm">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-[#D4A44A]/60 shrink-0 bg-[#051329]">
                  <img
                    src="/faisal-khan-fkco-estate.jpg"
                    alt="Faisal Khan, Managing Director"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-serif-luxury text-base sm:text-lg font-bold text-white leading-tight">
                    Faisal Khan
                  </p>
                  <p className="text-slate-300 text-xs sm:text-[13px] font-light mt-0.5 leading-snug">
                    Managing Director, your valuer
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Fixed Fee Card (Interactive Tier Selector + Button Link Only) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="w-full max-w-lg mx-auto lg:ml-auto lg:mr-0 rounded-2xl sm:rounded-3xl bg-[#071B35]/90 backdrop-blur-xl border border-[#D4A44A]/50 p-4 sm:p-6 shadow-2xl shadow-black/40 text-left"
            >
              {/* Card Top Label */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3.5 border-b border-white/10">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-[#D4A44A]">
                  <Sparkles className="w-3 h-3 shrink-0" />
                  Launch Offer · First 5 Sellers
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-slate-300 font-medium whitespace-nowrap">
                  No VAT
                </span>
              </div>

              {/* Card Title */}
              <h2 className="font-serif-luxury text-xl sm:text-2xl font-bold text-white leading-snug">
                One fixed fee.{' '}
                <span className="gold-text italic font-normal">
                  Paid only when you sell.
                </span>
              </h2>
              <p className="mt-1.5 text-slate-300 text-xs leading-relaxed font-light">
                Usual fee is 1% (£2,500 on a £250k home). No sale, no fee, and
                nothing to pay upfront.
              </p>

              {/* 3 Interactive Fee Tiers (Select without redirecting) */}
              <div className="mt-4">
                <div className="flex items-center justify-between px-3 sm:px-3.5 mb-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <span>Property Value</span>
                  <span>Our Fixed Fee</span>
                </div>

                <div className="space-y-2">
                  {FEE_TIERS.map((tier) => {
                    const isSelected = selectedTier === tier.id;

                    return (
                      <button
                        key={tier.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelectedTier(isSelected ? null : tier.id)
                        }
                        className={`w-full text-left rounded-xl sm:rounded-2xl px-3 sm:px-3.5 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3 border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A44A] ${
                          isSelected
                            ? 'bg-[#D4A44A]/15 border-[#D4A44A] shadow-md shadow-[#D4A44A]/10'
                            : 'bg-[#051329]/75 border-white/15 hover:border-[#D4A44A]/50 hover:bg-white/5'
                        }`}
                      >
                        {/* Left: Radio Check + Property Value */}
                        <div className="flex items-start gap-2.5 min-w-0 flex-1">
                          <span
                            className={`mt-0.5 w-4 h-4 rounded-full border shrink-0 flex items-center justify-center transition-colors ${
                              isSelected
                                ? 'bg-[#D4A44A] border-[#D4A44A] text-[#071B35]'
                                : 'border-white/30 bg-transparent'
                            }`}
                          >
                            {isSelected && (
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            )}
                          </span>

                          <div className="min-w-0">
                            <p className="text-white text-xs sm:text-[13px] font-semibold leading-snug">
                              {tier.range}
                            </p>
                            <div className="flex items-center gap-1.5 flex-wrap mt-1">
                              {tier.badge && (
                                <span className="px-1.5 py-0.5 rounded-full gold-bg text-[#071B35] text-[9px] font-extrabold uppercase tracking-wider leading-none whitespace-nowrap">
                                  {tier.badge}
                                </span>
                              )}
                              <span className="text-slate-400 text-[10px] leading-snug">
                                {tier.sublabel}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Right: Fixed Fee + Paid on completion */}
                        <div className="flex items-center gap-2 sm:gap-3 shrink-0 pl-2.5 sm:pl-3 border-l border-white/10">
                          <ArrowRight
                            className={`hidden min-[400px]:block w-3.5 h-3.5 shrink-0 transition-colors ${
                              isSelected
                                ? 'text-[#D4A44A]'
                                : 'text-[#D4A44A]/60'
                            }`}
                          />
                          <div className="text-right min-w-[82px] sm:min-w-[96px]">
                            <span className="block font-serif-luxury text-[22px] sm:text-[26px] font-bold gold-text leading-none">
                              {tier.price}
                            </span>
                            <span className="block text-slate-300 text-[9px] sm:text-[10px] mt-1 leading-none whitespace-nowrap">
                              {tier.feeNote}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* What Your Fee Covers */}
              <div className="mt-4 pt-3.5 border-t border-white/10">
                <p className="text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-2.5">
                  What your fee covers
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                  {INCLUDED_ITEMS.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-1.5 text-[11px] text-slate-300 leading-snug"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A44A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fine Print */}
              <p className="mt-3.5 text-[10px] text-slate-400 leading-relaxed">
                No hidden extras · ID &amp; AML checks included · Not VAT
                registered · 12–16 week agreement.
              </p>

              {/* Only This Button Redirects to the Valuation Page */}
              <a
                href={VALUATION_URL}
                className="mt-4 w-full py-3.5 rounded-xl gold-bg gold-bg-hover text-[#071B35] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-[#D4A44A]/20 flex items-center justify-center gap-2 group transition-all cursor-pointer"
              >
                <span>Book a Valuation Visit</span>
                <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Subtle Italic Reassurance Directly Below Button */}
              <p className="mt-2.5 text-center text-[10px] sm:text-[11px] italic text-slate-400 leading-relaxed">
                {activeTier ? (
                  <>
                    Selected: {activeTier.range} ({activeTier.price} fee). Opens
                    our official valuation page at{' '}
                    <span className="text-slate-300">
                      sell.fkandcoestate.com
                    </span>
                  </>
                ) : (
                  <>
                    Opens our official valuation page at{' '}
                    <span className="text-slate-300">
                      sell.fkandcoestate.com
                    </span>{' '}
                    — free &amp; no obligation.
                  </>
                )}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Verifiable Trust Badges Row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 max-w-6xl mx-auto"
        >
          <div className="glass-panel p-3.5 rounded-2xl flex items-center gap-3 text-left">
            <div className="w-9 h-9 rounded-xl bg-[#D4A44A]/10 border border-[#D4A44A]/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#D4A44A]" />
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-bold leading-snug">
                Property Redress Scheme
              </p>
              <p className="text-slate-400 text-[11px]">
                Member no. PRS059862
              </p>
            </div>
          </div>

          <div className="glass-panel p-3.5 rounded-2xl flex items-center gap-3 text-left">
            <div className="w-9 h-9 rounded-xl bg-[#D4A44A]/10 border border-[#D4A44A]/30 flex items-center justify-center shrink-0">
              <Home className="w-4 h-4 text-[#D4A44A]" />
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-bold leading-snug">
                Listed on OnTheMarket
              </p>
              <p className="text-slate-400 text-[11px]">Active local buyers</p>
            </div>
          </div>

          <div className="glass-panel p-3.5 rounded-2xl flex items-center gap-3 text-left">
            <div className="w-9 h-9 rounded-xl bg-[#D4A44A]/10 border border-[#D4A44A]/30 flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4 text-[#D4A44A]" />
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-bold leading-snug">
                ICO Registered
              </p>
              <p className="text-slate-400 text-[11px]">
                Your data handled properly
              </p>
            </div>
          </div>

          <div className="glass-panel p-3.5 rounded-2xl flex items-center gap-3 text-left">
            <div className="w-9 h-9 rounded-xl bg-[#D4A44A]/10 border border-[#D4A44A]/30 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-[#D4A44A]" />
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-bold leading-snug">
                6 Years Local Experience
              </p>
              <p className="text-slate-400 text-[11px]">
                Working in B26, B33 &amp; B25
              </p>
            </div>
          </div>
        </motion.div>

        {/* Areas Covered Line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-5 text-center text-[11px] sm:text-xs text-slate-400 tracking-wide leading-relaxed max-w-3xl mx-auto"
        >
          {COVERED_AREAS.join(' · ')}
        </motion.p>
      </div>
    </section>
  );
}