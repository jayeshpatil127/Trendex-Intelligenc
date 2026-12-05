import React from 'react';
import { Compass, CheckSquare, MessageSquare, GraduationCap } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Explore Services',
      description: 'Browse our educational tracks across equities, derivatives, IPOs, and mutual funds.',
      icon: Compass,
    },
    {
      step: '02',
      title: 'Choose Your Interest',
      description: 'Pick the topic or starter guide that matches your current experience level.',
      icon: CheckSquare,
    },
    {
      step: '03',
      title: 'Connect with Expert',
      description: 'Submit the short form or message us on WhatsApp to share your learning questions.',
      icon: MessageSquare,
    },
    {
      step: '04',
      title: 'Get Educational Guidance',
      description: 'Receive your study outline, starter resources, and one-on-one orientation.',
      icon: GraduationCap,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-[#0E1729] border-t border-[#1A2B48]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold mb-2">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Start Learning in Four Simple Steps
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300">
            A straightforward process from exploring topics to speaking with an educator.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#12203A] border border-[#1E3252] p-6 hover:border-brand-gold/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-brand-gold/10 border border-brand-gold/25 flex items-center justify-center text-brand-gold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xl font-bold font-mono text-slate-500">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-2">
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
    </section>
  );
};
