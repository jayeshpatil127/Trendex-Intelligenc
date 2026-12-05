import React from 'react';
import { BookOpen, ShieldCheck, ArrowRight, TrendingUp, BarChart3, Activity, CheckCircle, FileText, ArrowUpRight } from 'lucide-react';
import { TalkToExpertCard } from './TalkToExpertCard';
import { Service } from '../types';
import { useSettings } from '../context/SettingsContext';

interface HeroSectionProps {
  services: Service[];
  onOpenFreeGuide: () => void;
  selectedServiceForForm?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  services,
  onOpenFreeGuide,
  selectedServiceForForm,
}) => {
  const { settings } = useSettings();

  const scrollToExpertForm = () => {
    const el = document.getElementById('talk-expert-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-36 pb-16 lg:pt-44 lg:pb-24 overflow-hidden">
      {/* Background Decorative Gradients & Grid */}
      <div className="absolute inset-0 bg-[#0B1220] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(35,53,84,0.15)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content (7 cols on lg) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-card/90 border border-brand-gold/30 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-brand-gold animate-ping" />
              <span className="text-xs font-semibold text-brand-gold tracking-wide">
                Structured Financial & Market Literacy
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Learn Trading.{' '}
              <span className="gradient-gold-text">Understand Markets.</span>{' '}
              Make Informed Decisions.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Explore financial markets, understand trading concepts and access educational resources with expert guidance. Empowering you with data-driven literacy and strict risk management frameworks.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onOpenFreeGuide}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-gold hover:bg-brand-goldLight text-slate-950 font-bold text-sm tracking-wide shadow-glow-gold/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <BookOpen className="w-4 h-4 text-slate-950" />
                <span>Get Free Guide</span>
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>

              <button
                onClick={scrollToExpertForm}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-brand-card hover:bg-brand-cardHover border border-brand-border text-white font-semibold text-sm transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Talk to an Expert</span>
              </button>

              <a
                href={settings.googleFormUrl || 'https://docs.google.com/forms'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-[#0F1C31] hover:bg-[#162744] border border-blue-500/30 text-blue-200 font-medium text-xs sm:text-sm transition-colors"
                title="Fill out our Google Form directly"
              >
                <FileText className="w-4 h-4 text-blue-400" />
                <span>Google Form</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

            {/* Trust Highlights / Information Points */}
            <div className="pt-4 border-t border-brand-border/60 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Educational</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle className="w-4 h-4 text-brand-gold shrink-0" />
                <span>No Guaranteed Profit Claims</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Capital Protection First</span>
              </div>
            </div>

            {/* Simulated Live Market Chart Visual Card */}
            <div className="hidden sm:block p-4 rounded-xl bg-gradient-to-r from-brand-card/70 to-[#0F1D36]/70 border border-brand-border/70 backdrop-blur-md">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span className="text-white font-semibold">NIFTY 50 Learning Setup</span>
                  <span className="text-emerald-400 font-mono font-medium">+124.60 (+0.52%)</span>
                </div>
                <span className="text-slate-400 text-[11px]">Price Action & Volume Spread</span>
              </div>

              {/* Minimal SVG chart wave representing discipline and technical structure */}
              <div className="h-14 w-full flex items-end gap-1.5 px-1 py-1">
                {[35, 42, 38, 55, 48, 62, 58, 70, 65, 80, 75, 88, 82, 94, 90, 96, 92, 100].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col justify-end items-center h-full">
                    <div
                      style={{ height: `${h}%` }}
                      className={`w-full rounded-t-sm transition-all duration-300 ${
                        i % 2 === 0 ? 'bg-emerald-500/80 hover:bg-emerald-400' : 'bg-emerald-600/40'
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400 border-t border-brand-border/40 pt-2">
                <span>R:R Ratio Target: 1:2.5</span>
                <span className="text-brand-gold font-medium">Risk Controlled Setup</span>
              </div>
            </div>

          </div>

          {/* Right Hero Column: Compact Talk to an Expert Form Card (5 cols on lg) */}
          <div className="lg:col-span-5">
            <TalkToExpertCard
              services={services}
              defaultService={selectedServiceForForm}
            />
          </div>

        </div>
      </div>
    </section>
  );
};
