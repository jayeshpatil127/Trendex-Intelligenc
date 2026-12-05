import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Phone, User, HelpCircle, Shield, Sparkles } from 'lucide-react';
import { submitTalkToExpert } from '../services/api';

interface TalkToExpertCardProps {
  services: { title: string }[];
  defaultService?: string;
  onSuccess?: () => void;
}

export const TalkToExpertCard: React.FC<TalkToExpertCardProps> = ({
  services,
  defaultService,
  onSuccess,
}) => {
  const [fullName, setFullName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [interestedService, setInterestedService] = useState(
    defaultService || 'Equity Trading Education'
  );
  const [question, setQuestion] = useState('');
  const [agreeConsent, setAgreeConsent] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Sync defaultService if passed later
  React.useEffect(() => {
    if (defaultService) {
      setInterestedService(defaultService);
    }
  }, [defaultService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError('Please enter your full name');
      return;
    }

    const cleanedNumber = whatsappNumber.replace(/\D/g, '');
    if (cleanedNumber.length !== 10) {
      setError('Please enter a valid 10-digit WhatsApp number');
      return;
    }

    if (!interestedService) {
      setError('Please select an educational program');
      return;
    }

    if (!agreeConsent) {
      setError('Please agree to receive educational updates via WhatsApp');
      return;
    }

    setLoading(true);

    try {
      const res = await submitTalkToExpert({
        fullName: fullName.trim(),
        whatsappNumber: cleanedNumber,
        interestedService,
        question: question.trim(),
        source: 'Talk to an Expert Form',
      });

      if (res.success) {
        setSubmitted(true);
        if (onSuccess) onSuccess();
      } else {
        setError(res.message || 'Submission failed. Please try again.');
      }
    } catch (err: any) {
      const msg =
        err.response?.data?.message || 'Unable to submit enquiry. Please check your connection.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setWhatsappNumber('');
    setQuestion('');
    setSubmitted(false);
    setError(null);
  };

  return (
    <div
      id="talk-expert-card"
      className="relative rounded-2xl bg-gradient-to-b from-[#14233D] to-[#0E1A2E] border border-brand-border/80 shadow-2xl p-6 sm:p-7 backdrop-blur-xl transition-all"
    >
      {/* Decorative Gold Header Glow */}
      <div className="absolute -top-1 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-brand-gold to-transparent opacity-80" />

      {/* Card Header */}
      <div className="mb-5">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-[11px] font-semibold uppercase tracking-wider mb-2">
          <Sparkles className="w-3 h-3 text-brand-gold" />
          <span>Complimentary Guidance</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Talk to an Expert
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          Get personalized mentorship on your market learning journey. No spam, strictly educational.
        </p>
      </div>

      {submitted ? (
        <div className="py-8 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-white">Enquiry Received!</h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xs mx-auto">
              Thank you, <span className="font-semibold text-white">{fullName}</span>. One of our senior market educators will connect with you on WhatsApp shortly.
            </p>
          </div>
          <div className="pt-2">
            <button
              onClick={handleReset}
              className="text-xs text-brand-gold hover:text-brand-goldLight underline transition-colors"
            >
              Submit another question
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Full Name */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Full Name <span className="text-brand-gold">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#0B1220]/80 border border-brand-border text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors"
              />
            </div>
          </div>

          {/* WhatsApp Number */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              WhatsApp Number <span className="text-brand-gold">*</span>
            </label>
            <div className="relative flex">
              <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-brand-border bg-[#0B1220] text-slate-400 text-xs font-medium">
                +91
              </span>
              <input
                type="tel"
                required
                maxLength={10}
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value.replace(/\D/g, ''))}
                placeholder="10-digit number"
                className="w-full pl-3 pr-3 py-2.5 rounded-r-lg bg-[#0B1220]/80 border border-brand-border text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors"
              />
            </div>
          </div>

          {/* Interested Service */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Interested Educational Program <span className="text-brand-gold">*</span>
            </label>
            <div className="relative">
              <select
                value={interestedService}
                onChange={(e) => setInterestedService(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#0B1220] border border-brand-border text-white text-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors appearance-none cursor-pointer"
              >
                {services && services.length > 0 ? (
                  services.map((svc) => (
                    <option key={svc.title} value={svc.title} className="bg-[#0B1220] text-white">
                      {svc.title}
                    </option>
                  ))
                ) : (
                  <>
                    <option value="Equity Trading Education">Equity Trading Education</option>
                    <option value="Futures & Options Education">Futures & Options Education</option>
                    <option value="IPO Education">IPO Education</option>
                    <option value="Mutual Funds & SIP Education">Mutual Funds & SIP Education</option>
                    <option value="Free Trading Guide">Free Trading Guide</option>
                    <option value="Expert Consultation">Expert Consultation</option>
                  </>
                )}
              </select>
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Question / Note */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Your Question or Goal <span className="text-slate-500 font-normal">(Optional)</span>
            </label>
            <div className="relative">
              <div className="absolute top-2.5 left-3 pointer-events-none text-slate-400">
                <HelpCircle className="w-4 h-4" />
              </div>
              <textarea
                rows={2}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="What trading or market concept do you want help with?"
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0B1220]/80 border border-brand-border text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors resize-none"
              />
            </div>
          </div>

          {/* Privacy Consent */}
          <div className="flex items-start gap-2 pt-1">
            <input
              type="checkbox"
              id="expert-consent"
              checked={agreeConsent}
              onChange={(e) => setAgreeConsent(e.target.checked)}
              className="mt-0.5 h-3.5 w-3.5 rounded border-brand-border bg-[#0B1220] text-brand-gold focus:ring-brand-gold focus:ring-offset-0 cursor-pointer"
            />
            <label htmlFor="expert-consent" className="text-[11px] text-slate-400 leading-tight cursor-pointer">
              I agree to receive educational messages & consultations on WhatsApp. Your data is kept strictly private.
            </label>
          </div>

          {/* CTA Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-brand-gold via-amber-400 to-brand-gold text-slate-950 font-bold text-sm tracking-wide shadow-glow-gold/30 hover:brightness-105 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>Submitting Enquiry...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 text-slate-950 fill-current" />
                <span>Connect with an Expert</span>
              </>
            )}
          </button>
        </form>
      )}

      {/* Trust Badge footer */}
      <div className="mt-4 pt-3 border-t border-brand-border/40 flex items-center justify-center gap-2 text-[11px] text-slate-400">
        <Shield className="w-3.5 h-3.5 text-brand-gold" />
        <span>No spam. 100% Educational guidance. No tip schemes.</span>
      </div>
    </div>
  );
};
