import React from 'react';
import { Compass, CheckSquare, MessageSquare, GraduationCap, ArrowRight } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Explore Services',
      description: 'Review our structured curricula covering cash equities, F&O derivatives, mutual funds, or IPO evaluation.',
      icon: Compass,
    },
    {
      step: '02',
      title: 'Choose Your Interest',
      description: 'Select the specific learning path matching your current market knowledge and trading goals.',
      icon: CheckSquare,
    },
    {
      step: '03',
      title: 'Connect with Expert',
      description: 'Submit the short consultation form or WhatsApp enquiry for a direct orientation discussion.',
      icon: MessageSquare,
    },
    {
      step: '04',
      title: 'Get Educational Guidance',
      description: 'Receive personalized syllabus guidance, resource links, and structured educational mentorship.',
      icon: GraduationCap,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-[#0E1729] relative border-t border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-card border border-brand-border text-brand-gold text-xs font-semibold uppercase tracking-wider mb-3">
            <span>Process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How It Works
          </h2>
          <p className="mt-4 text-base text-slate-300">
            A transparent four-step pathway to start your market education with zero friction.
          </p>
        </div>

        {/* Steps: Horizontal on Desktop, Vertical on Mobile */}
        <div className="relative">
          {/* Connector Line on Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-16 right-16 h-[2px] bg-gradient-to-r from-brand-border via-brand-gold/40 to-brand-border -translate-y-8 z-0 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group rounded-2xl bg-brand-card/90 border border-brand-border p-6 sm:p-7 relative transition-all duration-300 hover:border-brand-gold/60 hover:-translate-y-1 shadow-lg"
                >
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-black font-mono text-slate-500/70 group-hover:text-brand-gold transition-colors">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
