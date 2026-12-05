import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

export const FloatingWhatsApp: React.FC = () => {
  const { settings, getWhatsAppLink } = useSettings();

  const customMessage =
    settings.whatsappDefaultMessage ||
    'Hello! I would like to enquire about your trading education programs.';

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <a
        href={getWhatsAppLink(customMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Connect on WhatsApp"
        className="group relative flex items-center justify-center w-13 h-13 p-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-black/40 transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <MessageCircle className="w-6 h-6" />

        <span className="hidden md:block absolute right-16 px-3 py-1.5 rounded-lg bg-[#111E36] text-white text-xs font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity border border-[#233554] shadow-lg">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
};
