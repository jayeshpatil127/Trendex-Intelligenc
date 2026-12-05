import React from 'react';
import { Target, Compass, BookOpenCheck, ShieldAlert, Award, Layers } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      icon: Target,
      title: 'Structured Curriculum',
      description:
        'Step-by-step modular progression covering market basics, technical analysis, chart structures, risk mitigation, and trader psychology.',
      accent: 'border-blue-500/30 text-blue-400 bg-blue-500/10',
    },
    {
      icon: Compass,
      title: 'Rule-Based Discipline',
      description:
        'We train learners to prioritize mathematical risk-to-reward ratios and capital preservation rather than emotional speculation or herd mentality.',
      accent: 'border-brand-gold/30 text-brand-gold bg-brand-gold/10',
    },
    {
      icon: BookOpenCheck,
      title: 'Practical Case Studies',
      description:
        'Study historical market trends, real chart formations, support/resistance breaks, and order flow dynamics to gain practical market fluency.',
      accent: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10',
    },
  ];

  return (
    <section id="about" className="py-20 bg-[#0E1729] relative border-t border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-card border border-brand-border text-brand-gold text-xs font-semibold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5 text-brand-gold" />
            <span>About Our Platform</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Demystifying Financial Markets Through Rigorous Education
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            We are dedicated to fostering authentic financial literacy. Unlike speculative advisory channels, our mission is to equip aspiring market participants with fundamental frameworks, risk control techniques, and analytical thinking.
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="group p-8 rounded-2xl bg-brand-card/90 border border-brand-border hover:border-brand-gold/50 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-glow-gold/10 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-14 h-14 rounded-xl border ${pillar.accent} flex items-center justify-center mb-6 group-hover:scale-105 transition-transform`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-gold transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-brand-border/50 flex items-center text-xs font-semibold text-brand-gold group-hover:translate-x-1 transition-transform">
                  <span>Educational Principle #{idx + 1}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Integrity Notice Banner */}
        <div className="mt-14 p-6 rounded-2xl bg-gradient-to-r from-blue-950/40 via-brand-card to-blue-950/40 border border-blue-500/30 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h4 className="text-base font-bold text-white">
              Strictly Educational & Research Focused
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              We do not provide stock tips, guaranteed returns, or portfolio management services. All curriculum materials are developed strictly for learning, analytical competency, and research.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
