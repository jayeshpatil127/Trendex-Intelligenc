import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { FAQSection } from '../components/FAQSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';
import { FreeGuideModal } from '../components/FreeGuideModal';
import { TalkToExpertCard } from '../components/TalkToExpertCard';
import { Service, MarketNews } from '../types';
import { getPublicServices, getPublicMarketNews } from '../services/api';

export const LandingPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [marketNews, setMarketNews] = useState<MarketNews[]>([]);
  const [selectedServiceForForm, setSelectedServiceForForm] = useState<string>('Equity Trading Education');
  const [isFreeGuideOpen, setIsFreeGuideOpen] = useState(false);
  const [isExpertPopupOpen, setIsExpertPopupOpen] = useState(false);

  const hasSubmittedExpertRef = useRef(false);
  const isFreeGuideOpenRef = useRef(false);

  useEffect(() => {
    isFreeGuideOpenRef.current = isFreeGuideOpen;
  }, [isFreeGuideOpen]);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [servicesData, newsData] = await Promise.allSettled([
          getPublicServices(),
          getPublicMarketNews(),
        ]);

        if (servicesData.status === 'fulfilled' && servicesData.value?.length > 0) {
          setServices(servicesData.value);
        }
        if (newsData.status === 'fulfilled' && newsData.value?.length > 0) {
          setMarketNews(newsData.value);
        }
      } catch (err) {
        console.warn('Using default fallback data on landing page');
      }
    };
    fetchInitialData();
  }, []);

  // Flash Talk to an Expert medium card 5 seconds after opening the website
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!hasSubmittedExpertRef.current && !isFreeGuideOpenRef.current) {
        setIsExpertPopupOpen(true);
      }
    }, 5000);

    return () => window.clearTimeout(timer);
  }, []);

  // Close popup on Escape key
  useEffect(() => {
    if (!isExpertPopupOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsExpertPopupOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExpertPopupOpen]);

  const handleSelectService = (title: string) => {
    setSelectedServiceForForm(title);
  };

  const handleScrollToExpert = () => {
    const el = document.getElementById('talk-expert-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-slate-100 flex flex-col selection:bg-brand-gold/30 selection:text-white">
      {/* Sticky Responsive Navbar + Top Market News Bar */}
      <Navbar
        onOpenFreeGuide={() => setIsFreeGuideOpen(true)}
        onOpenTalkToExpert={handleScrollToExpert}
        marketNews={marketNews}
      />

      {/* Main Sections */}
      <main className="flex-1">
        <HeroSection
          services={services}
          onOpenFreeGuide={() => setIsFreeGuideOpen(true)}
          selectedServiceForForm={selectedServiceForForm}
          onExpertSubmitted={() => {
            hasSubmittedExpertRef.current = true;
          }}
        />

        <AboutSection />

        <ServicesSection
          services={services}
          onSelectService={handleSelectService}
          onOpenFreeGuide={() => setIsFreeGuideOpen(true)}
        />

        <HowItWorksSection />

        <WhyChooseUsSection />

        <FAQSection />

        <ContactSection />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Free Guide Modal */}
      <FreeGuideModal
        isOpen={isFreeGuideOpen}
        onClose={() => setIsFreeGuideOpen(false)}
      />

      {/* 5-Second Timed Talk to an Expert Flash Popup */}
      {isExpertPopupOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={() => setIsExpertPopupOpen(false)}
        >
          <div
            className="w-full max-w-md animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <TalkToExpertCard
              services={services}
              defaultService={selectedServiceForForm}
              isModal
              onClose={() => setIsExpertPopupOpen(false)}
              onSuccess={() => {
                hasSubmittedExpertRef.current = true;
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
