import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

export const FloatingWhatsApp: React.FC = () => {
  const { settings, getWhatsAppLink } = useSettings();
  const [showTooltip, setShowTooltip] = useState(true);

  const customMessage = settings.whatsappDefaultMessage || 'Hello! I would like to enquire about your trading education programs.';

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-auto">
      {/* Friendly Tooltip Bubble */}
      {showTooltip && (
        <div className="relative mb-3 mr-1 bg-[#14233D] text-white p-3 rounded-2xl border border-brand-border shadow-2xl max-w-xs animate-in fade-in slide-in-from-bottom-2 duration-300">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center text-xs"
            aria-label="Close tooltip"
          >
            <X className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-xs font-bold text-white">Chat with Mentor</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-tight">
            Need guidance selecting a course? Talk to an expert educator instantly on WhatsApp!
          </p>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={getWhatsAppLink(customMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Connect on WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-xl shadow-emerald-950/60 transition-transform duration-300 hover:scale-110 active:scale-95"
      >
        {/* Glow Ping Ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-400 opacity-30 animate-pulse pointer-events-none"></span>
        
        <MessageCircle className="w-7 h-7 fill-current relative z-10" />

        {/* Floating Label for Desktop Hover */}
        <span className="hidden md:block absolute right-16 px-3 py-1.5 rounded-xl bg-[#14233D] text-white text-xs font-semibold whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity border border-brand-border shadow-lg">
          Connect on WhatsApp
        </span>
      </a>
    </div>
  );
};
