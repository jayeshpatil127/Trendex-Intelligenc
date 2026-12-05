import React, { useState } from 'react';
import {
  TrendingUp,
  Activity,
  BarChart2,
  PieChart,
  BookOpen,
  Headphones,
  AlertTriangle,
  ArrowRight,
  Check,
} from 'lucide-react';
import { Service } from '../types';

interface ServicesSectionProps {
  services: Service[];
  onSelectService: (serviceTitle: string) => void;
  onOpenFreeGuide: () => void;
}

const iconMap: Record<string, React.ElementType> = {
  TrendingUp,
  Activity,
  BarChart2,
  PieChart,
  BookOpen,
  Headphones,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectService,
  onOpenFreeGuide,
}) => {
  const [activeModalService, setActiveModalService] = useState<Service | null>(null);

  const handleEnquire = (service: Service) => {
    if (service.slug === 'free-trading-guide') {
      onOpenFreeGuide();
    } else {
      onSelectService(service.title);
      const el = document.getElementById('talk-expert-card');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="services" className="py-20 bg-[#0B1220] border-t border-[#1A2B48]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold mb-2">
            Programs &amp; Resources
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Explore What You Can Learn
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300">
            Focused educational tracks across equities, derivatives, primary markets, and long-term investing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon] || TrendingUp;

            return (
              <div
                key={service._id}
                className={`rounded-2xl bg-[#111E36] border ${
                  service.isHighRisk
                    ? 'border-amber-500/45 hover:border-amber-400'
                    : 'border-[#1E3252] hover:border-brand-gold/50'
                } p-6 flex flex-col justify-between transition-colors`}
              >
                <div>
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                        service.isHighRisk
                          ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
                          : 'bg-brand-gold/10 border border-brand-gold/25 text-brand-gold'
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>

                    {service.isHighRisk && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
                        <AlertTriangle className="w-3 h-3 text-amber-400" />
                        <span>High Risk</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">
                    {service.shortDescription}
                  </p>

                  {service.isHighRisk && service.riskWarning && (
                    <div className="mb-4 p-3 rounded-xl bg-amber-950/35 border border-amber-500/35 text-amber-200 text-xs leading-relaxed flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="font-semibold text-amber-300 block mb-0.5">
                          High-Risk Advisory:
                        </strong>
                        {service.riskWarning}
                      </div>
                    </div>
                  )}

                  {service.features && service.features.length > 0 && (
                    <div className="space-y-1.5 mb-5">
                      {service.features.slice(0, 3).map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#1E3252] flex items-center justify-between gap-3">
                  <button
                    onClick={() => setActiveModalService(service)}
                    className="text-xs font-medium text-slate-300 hover:text-white transition-colors"
                  >
                    Learn More
                  </button>

                  <button
                    onClick={() => handleEnquire(service)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-gold hover:bg-brand-goldLight text-slate-950 font-bold text-xs transition-colors"
                  >
                    <span>{service.slug === 'free-trading-guide' ? 'Get Guide' : 'Enquire Now'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Service Details Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl rounded-2xl bg-[#14233D] border border-[#233554] p-6 sm:p-8 shadow-2xl text-left max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-semibold text-brand-gold uppercase tracking-wider">
                  Curriculum Details
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {activeModalService.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalService(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-brand-cardHover transition-colors"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-5">
              {activeModalService.fullDescription || activeModalService.shortDescription}
            </p>

            {activeModalService.isHighRisk && activeModalService.riskWarning && (
              <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-200 text-xs mb-5">
                <div className="font-bold text-amber-300 mb-1 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Regulatory Risk Notice</span>
                </div>
                {activeModalService.riskWarning}
              </div>
            )}

            {activeModalService.features?.length > 0 && (
              <div className="mb-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Topics Covered
                </h4>
                <div className="space-y-2">
                  {activeModalService.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-sm text-slate-200 bg-[#0B1220]/70 p-2.5 rounded-lg border border-[#1E3252]">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#1E3252]">
              <button
                onClick={() => setActiveModalService(null)}
                className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const s = activeModalService;
                  setActiveModalService(null);
                  handleEnquire(s);
                }}
                className="px-5 py-2.5 rounded-xl bg-brand-gold hover:bg-brand-goldLight text-slate-950 font-bold text-xs transition-colors"
              >
                Enquire for This Track
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
