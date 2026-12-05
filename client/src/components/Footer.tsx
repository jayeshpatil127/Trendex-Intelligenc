import React, { useState } from 'react';
import { ShieldAlert, FileText, Lock, AlertTriangle, ArrowUp } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

export const Footer: React.FC = () => {
  const { settings } = useSettings();
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | 'risk' | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080D18] text-slate-400 border-t border-brand-border/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-brand-border/60">
          
          {/* Brand Info (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-card to-[#1B2E50] border border-brand-gold/40 flex items-center justify-center">
                <span className="font-extrabold text-brand-gold text-lg">T</span>
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                {settings.brandName || 'Trendex Intelligence'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Dedicated to promoting structured financial literacy, disciplined risk management, and conceptual mastery in Indian capital markets.
            </p>
            <div className="text-xs text-slate-500">
              © {new Date().getFullYear()} {settings.brandName || 'Trendex Intelligence'}. All rights reserved.
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li><a href="#home" className="hover:text-brand-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-brand-gold transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors">Programs & Services</a></li>
              <li><a href="#how-it-works" className="hover:text-brand-gold transition-colors">How It Works</a></li>
              <li><a href="#why-us" className="hover:text-brand-gold transition-colors">Why Choose Us</a></li>
              <li><a href="#faq" className="hover:text-brand-gold transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Educational Tracks */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Curriculum Tracks
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li><a href="#services" className="hover:text-brand-gold transition-colors">Equity Trading</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors">Futures & Options (Derivatives)</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors">IPO Evaluation</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors">Mutual Funds & SIP Planning</a></li>
              <li><a href="#services" className="hover:text-brand-gold transition-colors">One-on-One Consultation</a></li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Disclosures & Legal
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => setActiveLegalModal('risk')}
                  className="text-left text-amber-400 hover:text-amber-300 font-medium transition-colors"
                >
                  Risk Disclosure Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveLegalModal('privacy')}
                  className="text-left hover:text-slate-200 transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveLegalModal('terms')}
                  className="text-left hover:text-slate-200 transition-colors"
                >
                  Terms & Conditions
                </button>
              </li>
              <li>
                <a
                  href="/admin/login"
                  className="inline-flex items-center gap-1.5 text-slate-500 hover:text-brand-gold text-xs mt-2 transition-colors"
                >
                  <Lock className="w-3 h-3" />
                  <span>Admin Portal</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Regulatory Risk Notice Banner */}
        <div className="pt-8 text-xs text-slate-400 space-y-3 leading-relaxed">
          <div className="flex items-start gap-2.5 p-4 rounded-xl bg-[#101A2E] border border-amber-500/30 text-slate-300">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-amber-300 block mb-1">
                SEBI Mandatory Educational & Risk Disclosure:
              </strong>
              <p className="text-[11px] sm:text-xs text-slate-300">
                {settings.riskDisclaimer ||
                  'Trading in equities, derivatives (F&O), commodities, and currencies involves significant risk of capital loss. Past performance is not indicative of future returns. All educational materials, seminars, and consultations provided are strictly for educational and informational purposes only and do not constitute investment advice or trading calls. SEBI registration regulations apply. Consult a certified financial advisor before making any investment decisions.'}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 pt-3">
            <span>
              Disclaimer: We do not guarantee profits or provide automated trading robots.
            </span>
            <button
              onClick={scrollToTop}
              className="mt-3 sm:mt-0 inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {/* Legal Modals */}
      {activeLegalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl rounded-2xl bg-[#14233D] border border-brand-border p-6 sm:p-8 shadow-2xl text-left max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-brand-border">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                {activeLegalModal === 'risk' && <ShieldAlert className="w-5 h-5 text-amber-400" />}
                {activeLegalModal === 'privacy' && <Lock className="w-5 h-5 text-blue-400" />}
                {activeLegalModal === 'terms' && <FileText className="w-5 h-5 text-brand-gold" />}
                <span>
                  {activeLegalModal === 'risk' && 'Comprehensive Risk Disclosure'}
                  {activeLegalModal === 'privacy' && 'Privacy Policy'}
                  {activeLegalModal === 'terms' && 'Terms and Conditions'}
                </span>
              </h3>
              <button
                onClick={() => setActiveLegalModal(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="py-4 text-xs sm:text-sm text-slate-300 leading-relaxed space-y-3">
              {activeLegalModal === 'risk' && (
                <>
                  <p>
                    1. <strong>Risk of Financial Loss:</strong> Securities markets are subject to high volatility and risk. You may lose part or all of your invested capital. Derivative trading (Futures and Options) involves leverage which substantially magnifies risk.
                  </p>
                  <p>
                    2. <strong>Regulatory Notice (SEBI Study):</strong> According to a SEBI study published in January 2023, 9 out of 10 individual traders in the equity Futures & Options segment incurred average net losses of around ₹50,000. Less than 1% of active traders achieved sustainable profits beyond bank deposit rates.
                  </p>
                  <p>
                    3. <strong>Educational Nature Only:</strong> {settings.brandName || 'Trendex Intelligence'} is solely a financial training and educational institute. Neither the platform nor any educator is functioning as a SEBI Registered Research Analyst or Registered Investment Advisor (RIA) unless specifically stated with verifiable registration numbers.
                  </p>
                  <p>
                    4. <strong>No Profit Guarantee:</strong> We do not offer profit sharing, guaranteed schemes, or PMS services. You are solely responsible for your own financial decisions.
                  </p>
                </>
              )}

              {activeLegalModal === 'privacy' && (
                <>
                  <p>
                    1. <strong>Data Collection:</strong> We collect only the information you voluntarily submit (Name, WhatsApp number, educational interests) for the purpose of communicating course curricula and scheduling consultations.
                  </p>
                  <p>
                    2. <strong>Data Confidentiality:</strong> We will never sell, rent, or trade your personal contact details to third-party telemarketers or external vendors.
                  </p>
                  <p>
                    3. <strong>Communication:</strong> By providing your WhatsApp number, you consent to receive direct educational materials, webinar notices, and syllabus guidance from our team. You can opt out at any time by messaging STOP.
                  </p>
                </>
              )}

              {activeLegalModal === 'terms' && (
                <>
                  <p>
                    1. <strong>Educational Purpose:</strong> All study materials, slides, webinars, and discussions are strictly for educational research and conceptual simulation.
                  </p>
                  <p>
                    2. <strong>Intellectual Property:</strong> Course handbooks, frameworks, and digital guides are the property of {settings.brandName || 'Trendex Intelligence'} and may not be redistributed or re-sold without prior written permission.
                  </p>
                  <p>
                    3. <strong>Participant Responsibility:</strong> Any real-money trades placed on broker platforms by students are executed at their own discretion and risk.
                  </p>
                </>
              )}
            </div>

            <div className="pt-4 border-t border-brand-border flex justify-end">
              <button
                onClick={() => setActiveLegalModal(null)}
                className="px-4 py-2 rounded-xl bg-brand-gold text-slate-950 font-bold text-xs"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
