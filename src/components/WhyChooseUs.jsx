// src/components/WhyChooseUs.jsx
import React, { useState } from 'react';
import {
  UserCheck,
  ShieldCheck,
  MapPin,
  Camera,
  Sparkles,
  CheckCircle2,
  Send,
  Mail,
  Phone,
  User,
  MessageSquare,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '../supabaseClient';

const SELL_REASONS = [
  {
    number: '01',
    title: 'One person, start to finish',
    description:
      "You're never passed around a branch. Faisal values your home, markets it, handles viewings and answers his phone when you ring.",
    icon: UserCheck,
  },
  {
    number: '02',
    title: 'An honest price, every time',
    description:
      "We won't inflate a valuation to win your instruction. You get the figure we believe we can sell at, and the evidence for it.",
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Proper local knowledge',
    description:
      'Faisal has worked these streets for 6 years and owns property here himself. He knows what buyers pay for, road by road.',
    icon: MapPin,
  },
  {
    number: '04',
    title: 'Marketing that does your home justice',
    description:
      '4K photography, 3D tours and drone footage, so your home stands out from the listings around it.',
    icon: Camera,
  },
];

export default function WhyChooseUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { error: dbError } = await supabase.from('contacts').insert([
        {
          full_name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          created_at: new Date().toISOString(),
        },
      ]);

      if (dbError) throw dbError;

      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="why-us"
      className="py-16 sm:py-24 relative overflow-hidden bg-[#051329]/90"
    >
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 w-72 h-72 sm:w-80 sm:h-80 bg-[#D4A44A]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-[#D4A44A]/30 text-[#D4A44A] text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            Why Choose FK&amp;Co
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Why Clients <span className="gold-text">Choose FK&amp;CO</span>
          </h2>
          <p className="mt-4 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Selling or letting your home is a big moment, so we keep it simple:
            a warm welcome, straight answers and someone you can always get hold
            of.
          </p>
        </div>

        {/* Single Big Container Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl relative border border-[#D4A44A]/30 bg-gradient-to-br from-[#071B35]/95 via-[#0a2345]/90 to-[#071B35]/95 shadow-2xl"
        >
          {/* Card Header - About Us */}
          <div className="pb-6 border-b border-white/10 mb-6 sm:mb-8">
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
              About Us
            </h3>
            <p className="mt-3 text-slate-300 text-sm sm:text-base font-light leading-relaxed max-w-4xl">
              FK&amp;Co is a local, independent estate agency looking after home
              movers and landlords across East Birmingham and Solihull. We know
              the roads, the schools and what buyers round here are really
              looking for. Whether you&apos;re selling, letting or need someone
              reliable to manage your property, you deal directly with Faisal —
              with plain English, no jargon and no hard sell.
            </p>
          </div>

          {/* Features (Left) + Contact Form (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* 4 Reasons Grid */}
            <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {SELL_REASONS.map(({ number, title, description, icon: Icon }) => (
                <div
                  key={number}
                  className="p-4 sm:p-5 rounded-2xl bg-[#051329]/60 border border-white/10 hover:border-[#D4A44A]/40 transition-all duration-300 group flex flex-col"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#071B35] border border-[#D4A44A]/30 flex items-center justify-center group-hover:border-[#D4A44A] transition-all shrink-0">
                      <Icon className="w-5 h-5 text-[#D4A44A]" />
                    </div>
                    <span className="font-serif-luxury text-sm font-bold text-[#D4A44A]/70">
                      {number}
                    </span>
                  </div>
                  <h4 className="font-serif-luxury text-base font-bold text-white group-hover:text-[#D4A44A] transition-colors mb-2 leading-snug">
                    {title}
                  </h4>
                  <p className="text-slate-300 text-xs sm:text-[13px] font-light leading-relaxed">
                    {description}
                  </p>
                </div>
              ))}
            </div>

            {/* Integrated Contact Form */}
            <div
              id="contact"
              className="lg:col-span-5 min-w-0 scroll-mt-28 w-full"
            >
              <div className="p-5 sm:p-7 rounded-2xl bg-[#051329]/80 border border-[#D4A44A]/30 shadow-xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full gold-bg text-[#071B35] text-[10px] font-extrabold uppercase tracking-widest mb-3">
                  <Mail className="w-3 h-3 shrink-0" />
                  Get In Touch
                </div>
                <h4 className="font-serif-luxury text-xl sm:text-2xl font-bold text-white mb-2 leading-snug">
                  Contact FK&amp;Co Estate
                </h4>
                <p className="text-slate-300 text-xs sm:text-[13px] font-light leading-relaxed mb-5">
                  Have a question about selling, letting or managing a property?
                  Leave your details and Faisal will get back to you within one
                  working day.
                </p>

                {submitted ? (
                  <div className="bg-[#D4A44A]/15 border border-[#D4A44A]/40 p-5 rounded-xl text-center my-2">
                    <CheckCircle2 className="w-8 h-8 text-[#D4A44A] mx-auto mb-2" />
                    <h5 className="text-white font-semibold text-sm">
                      Message Sent!
                    </h5>
                    <p className="text-slate-300 text-xs mt-1">
                      Faisal will get back to you within one working day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-3 text-xs text-[#D4A44A] underline font-medium hover:text-white cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-3">
                    {error && (
                      <p className="text-red-400 text-xs bg-red-500/10 p-2.5 rounded-lg border border-red-500/20 break-words">
                        {error}
                      </p>
                    )}

                    <div className="relative">
                      <User className="w-4 h-4 text-[#D4A44A]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        name="name"
                        autoComplete="name"
                        aria-label="Your Full Name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Full Name"
                        className="w-full bg-[#071B35]/80 border border-white/10 text-white pl-10 pr-3.5 py-3 rounded-xl text-base sm:text-sm outline-none focus:border-[#D4A44A] transition placeholder:text-slate-500"
                      />
                    </div>

                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#D4A44A]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        aria-label="Email Address"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        className="w-full bg-[#071B35]/80 border border-white/10 text-white pl-10 pr-3.5 py-3 rounded-xl text-base sm:text-sm outline-none focus:border-[#D4A44A] transition placeholder:text-slate-500"
                      />
                    </div>

                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#D4A44A]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        aria-label="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone Number (Optional)"
                        className="w-full bg-[#071B35]/80 border border-white/10 text-white pl-10 pr-3.5 py-3 rounded-xl text-base sm:text-sm outline-none focus:border-[#D4A44A] transition placeholder:text-slate-500"
                      />
                    </div>

                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-[#D4A44A]/70 absolute left-3.5 top-3.5 pointer-events-none" />
                      <textarea
                        name="message"
                        aria-label="Your Message"
                        required
                        rows="3"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="How can we assist you today?"
                        className="w-full bg-[#071B35]/80 border border-white/10 text-white pl-10 pr-3.5 py-3 rounded-xl text-base sm:text-sm outline-none focus:border-[#D4A44A] transition placeholder:text-slate-500 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 min-h-[44px] rounded-xl gold-bg gold-bg-hover text-[#071B35] font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-[#D4A44A]/20 cursor-pointer flex items-center justify-center gap-2 transition disabled:opacity-50"
                    >
                      {loading ? (
                        'Sending...'
                      ) : (
                        <>
                          <span>Submit Inquiry</span>
                          <Send className="w-3.5 h-3.5 shrink-0" />
                        </>
                      )}
                    </button>

                    <p className="text-[11px] text-slate-400 text-center pt-1 leading-relaxed">
                      Your details go to Faisal only and are never sold or
                      shared.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}