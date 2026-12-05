import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, User, HelpCircle, Shield, X } from 'lucide-react';
import { submitTalkToExpert } from '../services/api';

interface TalkToExpertCardProps {
  services: { title: string }[];
  defaultService?: string;
  onSuccess?: () => void;
  onClose?: () => void;
  isModal?: boolean;
}

export const TalkToExpertCard: React.FC<TalkToExpertCardProps> = ({
  services,
  defaultService,
  onSuccess,
  onClose,
  isModal = false,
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
      setError('Please accept the WhatsApp communication consent');
      return;
    }

    setLoading(true);

    try {
      const res = await submitTalkToExpert({
        fullName: fullName.trim(),
        whatsappNumber: cleanedNumber,
        interestedService,
        question: question.trim(),
        source: isModal ? '5s Flash Popup Form' : 'Talk to an Expert Form',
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

  const consentId = isModal ? 'modal-expert-consent' : 'inline-expert-consent';

  return (
    <div
      id={isModal ? undefined : 'talk-expert-card'}
      className="relative w-full max-w-md mx-auto rounded-2xl bg-[#0C0C10] border border-[#262630] shadow-2xl p-5 sm:p-6"
    >
      <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-brand-gold/80 to-transparent" />

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Talk to an Expert popup"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#191920] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}

      <div className="mb-4 pr-6">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-gold">
          Free Consultation
        </span>
        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mt-0.5">
          Talk to an Expert
        </h3>
        <p className="text-xs text-slate-300 mt-1">
          Share your learning interest and our educator will reach out on WhatsApp.
        </p>
      </div>

      {submitted ? (
        <div className="py-8 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-white">Enquiry Submitted</h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xs mx-auto">
              Thank you, <span className="font-semibold text-white">{fullName}</span>. Our team will message you on WhatsApp shortly.
            </p>
          </div>
          <button
            onClick={handleReset}
            className="text-xs font-medium text-brand-gold hover:text-brand-goldLight underline underline-offset-4"
          >
            Submit another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          {error && (
            <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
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
                placeholder="Enter your full name"
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-black border border-[#262630] text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-gold transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              WhatsApp Number <span className="text-brand-gold">*</span>
            </label>
            <div className="relative flex">
              <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-[#262630] bg-black text-slate-400 text-xs font-medium">
                +91
              </span>
              <input
                type="tel"
                required
                maxLength={10}
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value.replace(/\D/g, ''))}
                placeholder="10-digit WhatsApp number"
                className="w-full pl-3 pr-3 py-2 rounded-r-lg bg-black border border-[#262630] text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-gold transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Interested Service <span className="text-brand-gold">*</span>
            </label>
            <div className="relative">
              <select
                value={interestedService}
                onChange={(e) => setInterestedService(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-black border border-[#262630] text-white text-sm focus:outline-none focus:border-brand-gold transition-colors appearance-none cursor-pointer"
              >
                {services && services.length > 0 ? (
                  services.map((svc) => (
                    <option key={svc.title} value={svc.title} className="bg-black text-white">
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

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Your Question <span className="text-slate-500 font-normal">(Optional)</span>
            </label>
            <div className="relative">
              <div className="absolute top-2.5 left-3 pointer-events-none text-slate-400">
                <HelpCircle className="w-4 h-4" />
              </div>
              <textarea
                rows={2}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Which topic or concept would you like guidance on?"
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-black border border-[#262630] text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-gold transition-colors resize-none"
              />
            </div>
          </div>

          <div className="flex items-start gap-2 pt-0.5">
            <input
              type="checkbox"
              id={consentId}
              checked={agreeConsent}
              onChange={(e) => setAgreeConsent(e.target.checked)}
              className="mt-0.5 h-3.5 w-3.5 rounded border-[#262630] bg-black text-emerald-500 focus:ring-emerald-500 focus:ring-offset-0 cursor-pointer"
            />
            <label htmlFor={consentId} className="text-[11px] text-slate-400 leading-tight cursor-pointer">
              I consent to receive educational guidance on WhatsApp. Your contact details remain confidential.
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Connect with an Expert</span>
              </>
            )}
          </button>
        </form>
      )}

      <div className="mt-3.5 pt-3 border-t border-[#1E1E26] flex items-center justify-center gap-2 text-[11px] text-slate-400">
        <Shield className="w-3.5 h-3.5 text-brand-gold" />
        <span>Strictly educational guidance. No tips or spam.</span>
      </div>
    </div>
  );
};
