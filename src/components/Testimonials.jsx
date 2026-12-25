// src/components/Testimonials.jsx
import React from 'react';
import { Star, Quote, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const CLIENT_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Miqdad H.',
    initials: 'MH',
    role: 'Tenant',
    location: 'Stechford and Sheldon',
    rating: 5,
    text: "Faisal is honestly the best property manager we've ever had. We first rented through him in Stechford, and when we moved we stayed with him for our home in Sheldon, which says it all. There's never any fuss, and whenever we need something, he's always quick to respond.",
  },
  {
    id: 'rev-2',
    name: 'N. S. Ali',
    initials: 'NA',
    role: 'Property investor',
    location: 'Birmingham',
    rating: 5,
    text: 'Faisal Khan was extremely resourceful and helpful in finding me an investment buy-to-let property in Birmingham, making the whole process as easy as it can get. Honest, transparent and highly recommended professional.',
  },
  {
    id: 'rev-3',
    name: 'Zuberu O.',
    initials: 'ZO',
    role: 'Tenant',
    location: 'Sheldon',
    rating: 5,
    text: "I've let my three-bed semi from Faisal for over four years now and still counting. Their professional, diligent and prompt response to issues, from plumbing leaks to fixing the boiler, is top-notch. Highly recommended, from letting to buying and maintenance.",
  },
  {
    id: 'rev-4',
    name: 'Hamza',
    initials: 'H',
    role: 'Tenant',
    location: 'East Birmingham',
    rating: 5,
    text: 'He has always been very friendly, professional and approachable. Whenever I had any questions or issues, he was always available and quick to respond. I would happily recommend Faisal and FK&Co to anyone looking to rent, buy or invest in property.',
  },
  {
    id: 'rev-5',
    name: 'Imad M.',
    initials: 'IM',
    role: 'Tenant',
    location: 'Yardley and Sheldon',
    rating: 5,
    text: 'Faisal supported me a lot from the first viewing until the day I received the keys. Everything was simple, easy and flexible.',
  },
  {
    id: 'rev-6',
    name: 'H. Rasheed',
    initials: 'HR',
    role: 'Tenant',
    location: 'Birmingham',
    rating: 5,
    text: "Faisal made moving into a new property seamless and easy with no hassle. He's been ever present for any enquiries and more than helpful with any problems, no matter how small.",
  },
];

const FKCO_PROMISES = [
  {
    value: '£0',
    label: 'Upfront',
    detail: 'No sale, no fee. Pay nothing unless we sell.',
  },
  {
    value: '1',
    label: 'Point of contact',
    detail: "Faisal's direct number from start to finish.",
  },
  {
    value: '1 day',
    label: 'Call back',
    detail: 'Every request answered within 1 working day.',
  },
  {
    value: '£999',
    label: 'Fixed fee',
    detail: 'Launch offer up to £300k, paid on completion.',
  },
];

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="py-16 sm:py-24 lg:py-28 relative overflow-hidden bg-[#071B35]/90 border-t border-[#D4A44A]/20"
    >
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 right-10 w-72 h-72 sm:w-96 sm:h-96 bg-[#D4A44A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-72 h-72 sm:w-80 sm:h-80 bg-blue-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-[#D4A44A]/30 text-[#D4A44A] text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            What Clients Say
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Don&apos;t take our <span className="gold-text">word for it.</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            From tenants, landlords and investors Faisal has worked with across
            East Birmingham.
          </p>
        </div>

        {/* 6 Real Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {CLIENT_REVIEWS.map((review, index) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="glass-card p-5 sm:p-7 rounded-2xl border border-[#D4A44A]/25 hover:border-[#D4A44A]/50 transition-colors relative flex flex-col justify-between shadow-xl overflow-hidden"
            >
              <Quote className="w-8 h-8 sm:w-10 sm:h-10 text-[#D4A44A]/15 absolute top-4 right-4 sm:top-5 sm:right-5 pointer-events-none" />

              <div className="relative z-10">
                {/* Star Rating */}
                <div className="flex items-center gap-1 mb-3.5 sm:mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#D4A44A] text-[#D4A44A]"
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-200 text-sm sm:text-[15px] leading-relaxed font-light mb-5 sm:mb-6">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              {/* Reviewer Info */}
              <div className="relative z-10 flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-[#D4A44A]/15 border border-[#D4A44A]/50 flex items-center justify-center text-[#D4A44A] font-serif-luxury font-bold text-sm shrink-0">
                  {review.initials}
                </div>
                <div className="min-w-0">
                  <h4 className="font-serif-luxury font-bold text-white text-base leading-tight">
                    {review.name}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-[#D4A44A]/90 font-medium mt-0.5 leading-snug">
                    {review.role} · {review.location}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* The FK&Co Promise Strip */}
        <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-white/10">
          <p className="text-center text-[#D4A44A] uppercase tracking-[0.2em] text-[11px] sm:text-xs font-bold mb-6 sm:mb-8">
            The FK&amp;Co Promise
          </p>
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {FKCO_PROMISES.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-panel p-4 sm:p-5 rounded-2xl border border-[#D4A44A]/20 text-center"
              >
                <p className="font-serif-luxury text-3xl sm:text-4xl font-bold gold-text leading-none">
                  {item.value}
                </p>
                <p className="text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 leading-snug">
                  {item.label}
                </p>
                <p className="text-slate-400 text-[11px] sm:text-xs font-light leading-snug mt-1.5">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}