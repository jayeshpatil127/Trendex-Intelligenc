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
  Sparkles,
} from 'lucide-react';
import { Service } from '../types';

interface ServicesSectionProps {
  services: Service[];
  onSelectService: (serviceTitle: string) => void;
  onOpenFreeGuide: () => void;
}

// Icon dictionary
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
    <section id="services" className="py-24 bg-[#0B1220] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-card border border-brand-border text-brand-gold text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
            <span>Educational Offerings</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Specialized Learning Tracks
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Choose from comprehensive curricula tailored to your financial market interests, from foundational equities to advanced derivative mechanisms.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon] || TrendingUp;

            return (
              <div
                key={service._id}
                className={`relative rounded-2xl bg-gradient-to-b from-[#14233D] to-[#0E1A2E] border ${
                  service.isHighRisk
                    ? 'border-amber-500/40 hover:border-amber-400'
                    : 'border-brand-border hover:border-brand-gold/60'
                } p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-black/40 group`}
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                        service.isHighRisk
                          ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
                          : 'bg-brand-gold/10 border border-brand-gold/30 text-brand-gold'
                      }`}
                    >
                      <IconComponent className="w-7 h-7" />
                    </div>

                    {service.isHighRisk && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                        <AlertTriangle className="w-3 h-3 text-amber-400" />
                        <span>High Risk</span>
                      </span>
                    )}

                    {!service.isHighRisk && (
                      <span className="px-2.5 py-1 rounded-full bg-slate-800/80 border border-brand-border text-slate-300 text-[11px] font-medium">
                        Core Program
                      </span>
                    )}
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-brand-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-5">
                    {service.shortDescription}
                  </p>

                  {/* Prominent High-Risk Warning for F&O */}
                  {service.isHighRisk && service.riskWarning && (
                    <div className="mb-5 p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-200 text-xs leading-relaxed flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <div className="font-sans">
                        <strong className="font-semibold block text-amber-300 mb-0.5">SEBI Risk Advisory:</strong>
                        {service.riskWarning}
                      </div>
                    </div>
                  )}

                  {/* Feature Highlights */}
                  {service.features && service.features.length > 0 && (
                    <div className="space-y-2 mb-6">
                      {service.features.slice(0, 3).map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-brand-border/60 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setActiveModalService(service)}
                    className="text-xs font-semibold text-slate-300 hover:text-white underline-offset-4 hover:underline transition-colors"
                  >
                    View Curriculum
                  </button>

                  <button
                    onClick={() => handleEnquire(service)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-gold hover:bg-brand-goldLight text-slate-950 font-bold text-xs shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>{service.slug === 'free-trading-guide' ? 'Get Guide' : 'Enquire Now'}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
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
          <div className="relative w-full max-w-xl rounded-2xl bg-[#14233D] border border-brand-border p-6 sm:p-8 shadow-2xl text-left max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-xs font-semibold text-brand-gold uppercase tracking-wider">
                  Program Overview
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {activeModalService.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalService(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-brand-cardHover transition-colors"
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
                  <span>Mandatory Regulatory Risk Notice</span>
                </div>
                {activeModalService.riskWarning}
              </div>
            )}

            <div className="mb-6">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Key Learning Modules
              </h4>
              <div className="space-y-2">
                {activeModalService.features?.map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-sm text-slate-200 bg-[#0B1220]/60 p-2.5 rounded-lg border border-brand-border/40">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-brand-border">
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
                Connect for this Program
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
