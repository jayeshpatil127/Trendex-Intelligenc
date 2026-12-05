import React from 'react';
import { Target, Compass, BookOpenCheck, ShieldAlert } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      icon: Target,
      title: 'Clear Foundations',
      description:
        'Learn how exchanges, order books, price trends, and company fundamentals work without confusing market jargon.',
    },
    {
      icon: Compass,
      title: 'Risk Before Reward',
      description:
        'Build habits around position sizing, stop-loss discipline, and capital preservation before making any market decision.',
    },
    {
      icon: BookOpenCheck,
      title: 'Practical Context',
      description:
        'Connect core concepts to real market cycles, quarterly earnings, and macroeconomic policy announcements.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-[#0E1729] border-t border-[#1A2B48]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold mb-2">
            Our Approach
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Practical Market Education, Without the Noise
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            We focus on financial literacy, analytical thinking, and structured risk management—never shortcuts or speculative tips.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-[#12203A] border border-[#1E3252] hover:border-brand-gold/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-gold/10 border border-brand-gold/25 flex items-center justify-center text-brand-gold mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 p-5 rounded-xl bg-[#0B1220]/70 border border-[#1E3252] flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <ShieldAlert className="w-5 h-5 text-blue-400 shrink-0" />
          <p className="text-xs sm:text-sm text-slate-300">
            <span className="font-semibold text-white">Educational Purpose Only:</span>{' '}
            We do not provide stock tips, portfolio management, or guaranteed return programs.
          </p>
        </div>
      </div>
    </section>
  );
};
