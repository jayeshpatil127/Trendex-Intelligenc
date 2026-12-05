import React from 'react';
import { BookOpen, ArrowRight, FileText, ArrowUpRight, Check, MessageSquare } from 'lucide-react';
import { TalkToExpertCard } from './TalkToExpertCard';
import { Service } from '../types';
import { useSettings } from '../context/SettingsContext';

interface HeroSectionProps {
  services: Service[];
  onOpenFreeGuide: () => void;
  selectedServiceForForm?: string;
  onExpertSubmitted?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  services,
  onOpenFreeGuide,
  selectedServiceForForm,
  onExpertSubmitted,
}) => {
  const { settings } = useSettings();

  const scrollToExpertForm = () => {
    const el = document.getElementById('talk-expert-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 overflow-hidden bg-black">
      {/* Subtle ambient depth */}
      <div className="absolute -top-24 left-1/4 w-[420px] h-[420px] bg-brand-gold/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[380px] h-[380px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              Financial Education &amp; Market Literacy
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold text-white tracking-tight leading-[1.12]">
              Learn Trading.{' '}
              <span className="gradient-gold-text">Understand Markets.</span>{' '}
              Make Informed Decisions.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              Explore financial markets, build core analytical skills, and access practical educational guides with direct mentor support.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onOpenFreeGuide}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-gold hover:bg-brand-goldLight text-slate-950 font-bold text-sm transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Get Free Guide</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={scrollToExpertForm}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#111116] hover:bg-[#191920] border border-[#262630] text-white font-semibold text-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Talk to an Expert</span>
              </button>

              <a
                href={settings.googleFormUrl || 'https://docs.google.com/forms'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl border border-[#262630] hover:border-brand-gold/50 text-slate-200 hover:text-white font-medium text-sm transition-colors"
              >
                <FileText className="w-4 h-4 text-blue-400" />
                <span>Google Form</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

            {/* Clean Trust Highlights */}
            <div className="pt-6 border-t border-[#1D1D24] grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Concept-First Learning</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                <Check className="w-4 h-4 text-brand-gold shrink-0" />
                <span>No Profit Guarantees</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                <Check className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Risk Management Focus</span>
              </div>
            </div>

            {/* Minimal Educational Focus Strip */}
            <div className="hidden sm:grid grid-cols-3 gap-4 p-4 rounded-xl bg-[#0B0B0F] border border-[#22222B]">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                  Core Tracks
                </div>
                <div className="text-sm font-semibold text-white mt-0.5">
                  Equities, F&amp;O, IPOs &amp; SIPs
                </div>
              </div>
              <div className="border-l border-[#22222B] pl-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                  Methodology
                </div>
                <div className="text-sm font-semibold text-white mt-0.5">
                  Structure &amp; Position Sizing
                </div>
              </div>
              <div className="border-l border-[#22222B] pl-4">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                  Guidance
                </div>
                <div className="text-sm font-semibold text-brand-gold mt-0.5">
                  Direct Mentor Support
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Medium-Sized Talk to an Expert Form Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <TalkToExpertCard
              services={services}
              defaultService={selectedServiceForForm}
              onSuccess={onExpertSubmitted}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
