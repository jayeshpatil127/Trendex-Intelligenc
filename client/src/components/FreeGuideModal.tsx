import React, { useState } from 'react';
import { BookOpen, Check, FileText, ArrowUpRight, X, Send, Sparkles, DownloadCloud } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { submitTalkToExpert } from '../services/api';

interface FreeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FreeGuideModal: React.FC<FreeGuideModalProps> = ({ isOpen, onClose }) => {
  const { settings } = useSettings();
  const [fullName, setFullName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError('Please provide your name');
      return;
    }

    const cleaned = whatsappNumber.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      setError('Please provide a valid 10-digit WhatsApp number');
      return;
    }

    setSubmitting(true);
    try {
      await submitTalkToExpert({
        fullName: fullName.trim(),
        whatsappNumber: cleaned,
        interestedService: 'Free Trading Guide',
        question: 'Requested Free Trading Guide & Syllabus',
        source: 'Free Guide Modal',
      });
      setDownloadSuccess(true);
    } catch (err: any) {
      setError('Unable to process request right now. You can use the Google Form button below.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-2xl bg-gradient-to-b from-[#14233D] to-[#0E1A2E] border border-brand-gold/40 p-6 sm:p-8 shadow-2xl text-left max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-brand-card transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-gold uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-brand-gold" />
              <span>Free Educational Resource</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              The Starter Trading Guide
            </h3>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
          A zero-jargon, practical handbook covering essential candlestick geometry, support & resistance math, and a 5-point risk management checklist.
        </p>

        {/* What's Inside */}
        <div className="p-4 rounded-xl bg-[#0B1220]/70 border border-brand-border/60 mb-6 space-y-2">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Inside This Guide:
          </h4>
          <div className="flex items-center gap-2 text-xs text-slate-200">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>50+ High-probability candlestick & chart patterns</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-200">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Pre-entry capital risk checklist & 1% rule calculator</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-200">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>SEBI risk guidelines & essential trading dictionary</span>
          </div>
        </div>

        {downloadSuccess ? (
          <div className="text-center py-6 space-y-3 bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <DownloadCloud className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Guide Dispatched!</h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xs mx-auto">
              Our system has logged your request. You will receive the direct PDF link on your WhatsApp number shortly.
            </p>
            <button
              onClick={onClose}
              className="mt-3 px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleQuickSubmit} className="space-y-3.5 mb-6">
            {error && (
              <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Your Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Priyanshu Gupta"
                className="w-full px-3 py-2 rounded-lg bg-[#0B1220] border border-brand-border text-white text-xs sm:text-sm focus:border-brand-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                WhatsApp Number (for receiving PDF)
              </label>
              <div className="flex">
                <span className="inline-flex items-center px-2.5 rounded-l-lg border border-r-0 border-brand-border bg-[#0B1220] text-slate-400 text-xs">
                  +91
                </span>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder="10-digit number"
                  className="w-full px-3 py-2 rounded-r-lg bg-[#0B1220] border border-brand-border text-white text-xs sm:text-sm focus:border-brand-gold focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-xl bg-brand-gold hover:bg-brand-goldLight text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-glow-gold/30 transition-all"
            >
              {submitting ? (
                <span>Sending...</span>
              ) : (
                <>
                  <Send className="w-4 h-4 text-slate-950" />
                  <span>Send Me The Free Guide</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Alternative: Google Form CTA */}
        <div className="pt-4 border-t border-brand-border/60 text-center">
          <p className="text-xs text-slate-400 mb-2.5">
            Prefer using Google Forms directly?
          </p>
          <a
            href={settings.googleFormUrl || 'https://docs.google.com/forms'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-card hover:bg-brand-cardHover border border-blue-500/30 text-blue-300 text-xs font-semibold transition-colors"
          >
            <FileText className="w-4 h-4 text-blue-400" />
            <span>Open in Google Form (New Tab)</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>

      </div>
    </div>
  );
};
