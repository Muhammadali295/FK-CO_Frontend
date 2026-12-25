// src/pages/About.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Clock,
  Heart,
  Home,
  KeyRound,
  Lock,
  MapPin,
  Megaphone,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Users,
} from "lucide-react";
import Testimonials from "../components/Testimonials";

const VALUATION_URL = "https://sell.fkandcoestate.com/#book";

const NEXT_STEPS = [
  {
    step: "Step 1",
    title: "Tell us about your home",
    description:
      "Two minutes on the form: the property, your plans and when you're free.",
  },
  {
    step: "Step 2",
    title: "Faisal calls you personally",
    description:
      "Within one working day, to confirm a visit around your preferred time.",
  },
  {
    step: "Step 3",
    title: "Your valuation visit",
    description:
      "Around 30 to 45 minutes at your home. You get an honest figure, recent local sales and a plan. No pressure to sign anything.",
  },
];

const values = [
  {
    title: "Straight Answers",
    description:
      "Plain English, no jargon and no inflated valuations. You get honest advice — even when it isn't what you expected to hear.",
    icon: ShieldCheck,
  },
  {
    title: "One Point of Contact",
    description:
      "You're never passed around a branch. Faisal handles valuations, viewings, negotiations and answers his phone when you ring.",
    icon: Star,
  },
  {
    title: "Proper Local Knowledge",
    description:
      "6 years working across B26, B33 and B25 — we know the roads, the schools and what buyers round here pay for.",
    icon: Search,
  },
  {
    title: "Here When It Suits You",
    description:
      "Visits and calls arranged around your day, including weekday evenings until 7pm and Saturdays until 4:30pm.",
    icon: Heart,
  },
];

const reasons = [
  ["One Person, Start to Finish", Users],
  ["Honest, Evidence-Based Pricing", ShieldCheck],
  ["4K Photos, 3D Tours & Drones", Megaphone],
  ["Listed on OnTheMarket", Search],
  ["No Sale, No Fee · No VAT", MessageCircle],
  ["Personal, Local Service", Heart],
];

const expertise = [
  {
    label: "BUY",
    text: "Helping buyers find suitable homes across East Birmingham & Solihull.",
    href: "/buy",
    icon: Home,
  },
  {
    label: "SELL",
    text: "Fixed-fee sales with honest pricing and modern marketing.",
    href: "/sell",
    icon: Megaphone,
  },
  {
    label: "LET",
    text: "Helping landlords find and manage reliable tenants.",
    href: "/let",
    icon: KeyRound,
  },
  {
    label: "RENT",
    text: "Helping tenants find quality, well-looked-after homes.",
    href: "/rent",
    icon: Search,
  },
  {
    label: "PROPERTY MANAGEMENT",
    text: "Hands-on management from landlords who own property locally.",
    href: "/services",
    icon: ShieldCheck,
  },
];

const COVERED_AREAS = [
  "Sheldon",
  "Yardley",
  "Kitts Green",
  "Acocks Green",
  "Hall Green",
  "Castle Bromwich",
  "Olton",
  "Solihull",
];

const CREDENTIALS = [
  {
    title: "Property Redress Scheme",
    subtitle: "Member no. PRS059862",
    icon: ShieldCheck,
  },
  {
    title: "Listed on OnTheMarket",
    subtitle: "Active local buyers",
    icon: Home,
  },
  {
    title: "ICO Registered",
    subtitle: "Your data handled properly",
    icon: Lock,
  },
  {
    title: "6 Years Local Experience",
    subtitle: "Working in B26, B33 & B25",
    icon: MapPin,
  },
];

export default function About() {
  const [showMore, setShowMore] = useState(false);

  const contact = () =>
    document.getElementById("footer")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[72vh] sm:min-h-[78vh] flex items-center justify-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90"
            alt="Elegant property"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051329]/95 via-[#071B35]/85 to-[#071B35]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051329] via-transparent to-[#051329]/70" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center"
        >
          <span className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full glass-panel border border-[#D4A44A]/40 text-[#F3E7C4] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4A44A] shrink-0" />
            Your Local Estate Agent
          </span>
          <h1 className="mt-6 sm:mt-7 font-serif-luxury text-[32px] min-[375px]:text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
            A Friendly Face Who
            <br />
            <span className="gold-text italic font-normal">
              Knows Your Streets.
            </span>
          </h1>

          <div className="mt-5 sm:mt-6 max-w-3xl mx-auto">
            <p className="text-[15px] sm:text-xl text-slate-300 font-light leading-relaxed">
              FK&amp;Co is a local, independent estate agency looking after home
              movers and landlords across East Birmingham and Solihull. We keep
              it simple: a warm welcome, straight answers and someone you can
              always get hold of.
            </p>

            <AnimatePresence>
              {showMore && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 space-y-4 text-sm sm:text-base text-slate-300 font-light leading-relaxed text-left">
                    <p>
                      As landlords and property owners in East Birmingham
                      ourselves, we understand the market from both sides. We
                      know the importance of finding reliable tenants,
                      protecting your investment, keeping properties compliant
                      and pricing homes realistically to achieve the right sale.
                    </p>
                    <p>
                      We combine 6 years of local street-by-street knowledge
                      with modern marketing — 4K photography, 3D tours, drone
                      footage and exposure on OnTheMarket — so every property
                      stands out without corporate branch runarounds.
                    </p>
                    <p className="font-semibold text-[#D4A44A] pt-2">
                      FK&amp;Co Estate — Trusted to Sell. Trusted to Let.
                      <br />
                      No pressure. No jargon. Just straight answers.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setShowMore(!showMore)}
              className="mt-4 text-[#D4A44A] hover:text-white transition-colors text-xs sm:text-sm font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 focus:outline-none cursor-pointer"
            >
              {showMore ? (
                <>
                  See Less <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  See More <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={contact}
              className="w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-white/10 border border-white/25 text-white font-semibold text-sm sm:text-base hover:bg-white/20 transition-all inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-5 h-5 text-[#D4A44A] shrink-0" />
              Contact Our Team
            </button>
            <a
              href={VALUATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 rounded-full gold-bg gold-bg-hover text-[#071B35] font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Sparkles className="w-5 h-5 shrink-0" />
              Book a Valuation
            </a>
          </div>
        </motion.div>
      </section>

      {/* Meet Faisal Section (Portrait + Editorial Quote Layout) */}
      <section className="py-16 sm:py-24 bg-[#071B35]/90 border-t border-[#D4A44A]/15 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-14 items-center">
            {/* Left Column: Faisal's Portrait + Caption */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55 }}
              className="md:col-span-5 lg:col-span-4 max-w-[260px] sm:max-w-[300px] md:max-w-none mx-auto md:mx-0 w-full"
            >
              <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[#D4A44A]/35 shadow-2xl shadow-black/40 bg-[#051329]">
                <img
                  src="/faisal-khan-fkco-estate.jpg"
                  alt="Faisal Khan, Managing Director at FK&Co Estate"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="mt-4 text-center md:text-left">
                <h3 className="font-serif-luxury text-lg sm:text-xl font-bold text-white leading-tight">
                  Faisal Khan
                </h3>
                <p className="mt-1 text-[#D4A44A] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] leading-snug">
                  Managing Director, FK&amp;Co Estate
                </p>
              </div>
            </motion.div>

            {/* Right Column: Meet Faisal Quote & Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="md:col-span-7 lg:col-span-8 text-center md:text-left"
            >
              <p className="text-[#D4A44A] uppercase tracking-[0.2em] text-[11px] sm:text-xs font-bold">
                Meet Faisal
              </p>

              <blockquote className="mt-4 font-serif-luxury italic text-2xl sm:text-3xl lg:text-[34px] font-semibold text-white leading-[1.3]">
                &ldquo;I started FK&amp;Co because I was fed up with how estate
                agents treat people. I&apos;m here to show sellers it can be
                done better.&rdquo;
              </blockquote>

              <p className="mt-5 text-sm sm:text-base text-slate-300 font-light leading-relaxed max-w-xl mx-auto md:mx-0">
                Faisal Khan, founder of FK&amp;Co Estate. He owns property in
                East Birmingham himself, and he will tell you the truth about
                your home even when it isn&apos;t what you hoped to hear.
              </p>

              {/* Subtle Local Info Line */}
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#D4A44A] shrink-0" />
                  Weekdays until 7pm · Sat until 4:30pm
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D4A44A] shrink-0" />
                  B26, B33 &amp; B25
                </span>
              </div>

              <p className="mt-3 text-xs text-slate-400 leading-relaxed">
                {COVERED_AREAS.join(" · ")}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Verified Credentials Strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {CREDENTIALS.map(({ title, subtitle, icon: Icon }) => (
            <div
              key={title}
              className="glass-panel p-4 rounded-2xl border border-[#D4A44A]/20 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#D4A44A]/10 border border-[#D4A44A]/30 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#D4A44A]" />
              </div>
              <div className="min-w-0">
                <p className="text-white text-xs font-bold leading-snug">
                  {title}
                </p>
                <p className="text-slate-400 text-[11px]">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What Happens After You Send Your Request (3-Step Gold-Line Layout) */}
      <section className="py-16 sm:py-24 bg-[#051329] border-t border-[#D4A44A]/15 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="font-serif-luxury text-2xl sm:text-4xl font-bold text-white tracking-tight text-center md:text-left"
          >
            What happens after you{" "}
            <span className="gold-text">send your request</span>
          </motion.h2>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {NEXT_STEPS.map(({ step, title, description }, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="border-t-2 border-[#D4A44A] pt-5"
              >
                <p className="text-[#D4A44A] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em]">
                  {step}
                </p>
                <h3 className="mt-2.5 text-white font-bold text-base sm:text-lg leading-snug">
                  {title}
                </h3>
                <p className="mt-2.5 text-slate-300 text-sm font-light leading-relaxed">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Client Reviews ("Don't take our word for it.") */}
      <Testimonials />

      {/* Mission */}
      <section className="py-16 sm:py-24 bg-[#051329] border-t border-[#D4A44A]/15 overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Target className="w-10 h-10 sm:w-12 sm:h-12 text-[#D4A44A] mx-auto" />
          <p className="mt-5 sm:mt-6 text-[#D4A44A] uppercase tracking-[0.2em] text-xs font-bold">
            Our mission
          </p>
          <h2 className="mt-3 font-serif-luxury text-3xl sm:text-5xl font-bold text-white">
            Advice with <span className="gold-text">purpose</span>
          </h2>
          <p className="mt-5 sm:mt-6 text-lg sm:text-2xl text-slate-200 font-serif-luxury italic leading-relaxed">
            &ldquo;Plain English, straight answers and honest advice — treating
            every home and investment with the same care as our own.&rdquo;
          </p>
          <div className="w-20 h-px bg-[#D4A44A] mx-auto mt-7 sm:mt-8" />
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-24 bg-[#071B35]/90 border-t border-[#D4A44A]/15 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <p className="text-[#D4A44A] uppercase tracking-[0.2em] text-xs font-bold">
              What guides us
            </p>
            <h2 className="mt-3 font-serif-luxury text-3xl sm:text-5xl font-bold text-white">
              Our <span className="gold-text">values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {values.map(({ title, description, icon: Icon }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: index * 0.06 }}
                className="glass-card rounded-2xl p-6 sm:p-7 border border-white/10"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#D4A44A]/10 border border-[#D4A44A]/30 flex items-center justify-center">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#D4A44A]" />
                </div>
                <h3 className="mt-5 sm:mt-6 font-serif-luxury text-xl sm:text-2xl font-bold text-white">
                  {title}
                </h3>
                <p className="mt-2.5 sm:mt-3 text-sm text-slate-300 leading-relaxed">
                  {description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-24 bg-[#051329] border-t border-[#D4A44A]/15 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.85fr_1.15fr] gap-10 sm:gap-12 items-center">
          <div>
            <p className="text-[#D4A44A] uppercase tracking-[0.2em] text-xs font-bold">
              The FK&amp;CO difference
            </p>
            <h2 className="mt-3 font-serif-luxury text-3xl sm:text-5xl font-bold text-white">
              Not just another <span className="gold-text">estate agent.</span>
            </h2>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
              Selling or letting a home is a big moment — so you deserve more
              than an agent who sticks a board up and waits for the phone to
              ring. You get one person who knows the roads, gives you the figure
              we actually believe your home can achieve, and stays on hand until
              the keys are handed over.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {reasons.map(([title, Icon], index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: index * 0.05 }}
                className="glass-panel-light rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4"
              >
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#D4A44A] shrink-0" />
                <span className="text-white font-semibold text-sm leading-snug">
                  {title}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-16 sm:py-24 bg-[#071B35]/90 border-t border-[#D4A44A]/15 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <p className="text-[#D4A44A] uppercase tracking-[0.2em] text-xs font-bold">
              Our expertise
            </p>
            <h2 className="mt-3 font-serif-luxury text-3xl sm:text-5xl font-bold text-white">
              Property, <span className="gold-text">properly considered</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {expertise.map(({ label, text, href, icon: Icon }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={href}
                  className="group block h-full glass-card rounded-2xl p-5 sm:p-6 border border-white/10"
                >
                  <Icon className="w-6 h-6 text-[#D4A44A]" />
                  <h3 className="mt-5 text-white font-bold tracking-wider text-sm leading-snug">
                    {label}
                  </h3>
                  <p className="mt-2.5 text-xs text-slate-400 leading-relaxed">
                    {text}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs text-[#D4A44A] font-semibold">
                    Explore{" "}
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-14 sm:py-20 bg-[#051329] overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#D4A44A]/50 bg-gradient-to-r from-[#071B35] via-[#0D2548] to-[#071B35] p-6 sm:p-12 lg:p-16 text-center shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#D4A44A]/15 via-transparent to-transparent" />
            <div className="relative max-w-3xl mx-auto">
              <p className="text-[#D4A44A] uppercase tracking-[0.2em] text-xs font-bold">
                Start a conversation
              </p>
              <h2 className="mt-3 sm:mt-4 font-serif-luxury text-3xl sm:text-5xl font-bold text-white leading-tight">
                Let&apos;s Talk About Your{" "}
                <span className="gold-text">Property</span>
              </h2>
              <p className="mt-4 sm:mt-5 text-slate-300 text-sm sm:text-lg font-light">
                Whether you&apos;re buying, selling, letting or renting — have a
                friendly, no-obligation chat with Faisal.
              </p>
              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row justify-center gap-3.5 sm:gap-4">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-white/10 border border-white/20 text-white font-semibold text-sm sm:text-base hover:bg-white/20 transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5 text-[#D4A44A] shrink-0" />
                  Contact Us
                </Link>
                <a
                  href={VALUATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 rounded-full gold-bg gold-bg-hover text-[#071B35] font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Sparkles className="w-5 h-5 shrink-0" />
                  Book a Valuation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}