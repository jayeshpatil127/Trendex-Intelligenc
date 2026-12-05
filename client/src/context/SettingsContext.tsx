import React, { createContext, useContext, useState, useEffect } from 'react';
import { WebsiteSettings } from '../types';
import { getPublicSettings } from '../services/api';

interface SettingsContextType {
  settings: WebsiteSettings;
  loading: boolean;
  refreshSettings: () => Promise<void>;
  getWhatsAppLink: (customMessage?: string) => string;
}

const defaultSettings: WebsiteSettings = {
  brandName: 'Trendex Intelligence',
  whatsappNumber: '919876543210',
  whatsappDefaultMessage: 'Hello! I would like to enquire about your financial and trading education programs.',
  email: 'contact@trendexintelligence.com',
  address: 'Bandra Kurla Complex (BKC), Mumbai, Maharashtra 400051',
  googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSc-demo-trading-guide-form/viewform',
  instagramUrl: 'https://instagram.com/trendexintelligence',
  youtubeUrl: 'https://youtube.com/@trendexintelligence',
  telegramUrl: 'https://t.me/trendexintelligence',
  riskDisclaimer: 'Trading in equities, derivatives (F&O), commodities, and currencies involves significant risk of capital loss. Past performance is not indicative of future returns. All educational materials, seminars, and consultations provided are strictly for educational and informational purposes only and do not constitute investment advice or trading calls. SEBI registration regulations apply. Consult a certified financial advisor before making any investment decisions.',
};

const SettingsContext = createContext<SettingsContextType>({
  settings: defaultSettings,
  loading: true,
  refreshSettings: async () => {},
  getWhatsAppLink: () => '',
});

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<WebsiteSettings>(defaultSettings);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchSettings = async () => {
    try {
      const data = await getPublicSettings();
      if (data) {
        setSettings(data);
      }
    } catch (err) {
      console.warn('Using default fallback settings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const getWhatsAppLink = (customMessage?: string) => {
    const rawNumber = settings.whatsappNumber ? settings.whatsappNumber.replace(/\D/g, '') : '919876543210';
    const msg = customMessage || settings.whatsappDefaultMessage || 'Hello! I want to enquire about trading education.';
    return `https://wa.me/${rawNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        loading,
        refreshSettings: fetchSettings,
        getWhatsAppLink,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
