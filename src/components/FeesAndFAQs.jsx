// src/components/FeesAndFAQs.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Sparkles,
  Phone,
} from 'lucide-react';

const VALUATION_URL = 'https://sell.fkandcoestate.com/#book';

const SELLER_FAQS = [
  {
    question: 'Is the valuation really free?',
    answer:
      "Yes. There's no charge and no obligation to sell with us afterwards.",
  },
  {
    question: "I'm not planning to sell until spring. Is it too early?",
    answer:
      'No. Knowing your figure now gives you time to plan your next purchase and get the house ready. Just tell us your timescale on the form.',
  },
  {
    question: 'What does it cost to sell with FK&Co?',
    answer:
      'One fixed fee, paid only when your sale completes. Our launch price for the first five sellers is £999 for homes up to £300,000. Homes from £300,000 to £500,000 are £1,499, and homes over £500,000 are £2,999. If your home does not sell, you pay nothing.',
  },
  {
    question: 'Is there VAT or anything else to pay?',
    answer:
      'There is no VAT to add, as we are not VAT registered, so £999 means £999. The ID and anti-money laundering checks we must carry out by law are included in the fee, so there is nothing else to pay.',
  },
  {
    question: 'How long is the agreement?',
    answer:
      'Between 12 and 16 weeks, depending on your property and how the local market is moving. Faisal will explain it in plain English at your valuation, before you sign anything.',
  },
  {
    question: 'My home is already on the market with another agent.',
    answer:
      "That's fine. Tell us on the form and Faisal will give you a second opinion on price and marketing.",
  },
];

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`w-full text-left glass-card px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 cursor-pointer group hover:border-[#D4A44A]/50 transition-all duration-300 ${
          open ? 'rounded-t-2xl border-[#D4A44A]/40' : 'rounded-2xl'
        }`}
      >
        <span className="font-serif-luxury text-white text-[15px] sm:text-lg font-semibold leading-snug group-hover:text-[#D4A44A] transition-colors">
          {item.question}
        </span>
        <span
          className={`shrink-0 p-1.5 rounded-full border border-white/10 text-[#D4A44A] transition-all duration-300 ${
            open ? 'bg-[#D4A44A] text-[#071B35] border-[#D4A44A]' : ''
          }`}
        >
          {open ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pt-3 pb-4 sm:px-6 sm:pt-3 sm:pb-5 text-slate-300 text-sm leading-relaxed border-x border-b border-[#D4A44A]/25 rounded-b-2xl bg-[#051329]/70">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FeesAndFAQs() {
  return (
    <section
      id="faqs"
      className="py-16 sm:py-24 lg:py-28 bg-[#051329] border-t border-[#D4A44A]/20 relative overflow-hidden"
    >
      <div className="absolute bottom-1/4 left-0 w-72 h-72 sm:w-80 sm:h-80 bg-[#D4A44A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-[#D4A44A]/30 text-[#D4A44A] text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            Common Questions
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Questions sellers <span className="gold-text">ask first</span>
          </h2>
        </div>

        <div className="space-y-3">
          {SELLER_FAQS.map((item, idx) => (
            <FAQItem key={item.question} item={item} index={idx} />
          ))}
        </div>

        {/* Direct Redirect CTA Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="mt-12 sm:mt-14 glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-[#D4A44A]/35 text-center"
        >
          <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white leading-snug">
            Find out what your home is{' '}
            <span className="gold-text">really worth.</span>
          </h3>
          <p className="mt-3 text-slate-300 text-sm sm:text-base font-light">
            Free, in person, and from the person who&apos;ll actually sell it.
          </p>
          <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href={VALUATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-full gold-bg gold-bg-hover text-[#071B35] font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#D4A44A]/25 transition-all duration-300 inline-flex items-center justify-center gap-2 group whitespace-nowrap"
            >
              <span>Book a Valuation</span>
              <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+441216306776"
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-full glass-panel border border-white/20 text-white font-semibold text-sm uppercase tracking-wider hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#D4A44A] shrink-0" />
              <span>Call 0121 630 6776</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}