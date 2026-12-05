import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, MessageCircle, FileText, BookOpen, ShieldCheck } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { MarketNews } from '../types';
import { MarketNewsBar } from './MarketNewsBar';

interface NavbarProps {
  onOpenFreeGuide: () => void;
  onOpenTalkToExpert: () => void;
  marketNews?: MarketNews[];
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenFreeGuide,
  onOpenTalkToExpert,
  marketNews = [],
}) => {
  const { settings, getWhatsAppLink } = useSettings();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Live Market News Ticker */}
      <MarketNewsBar news={marketNews} />

      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'glass-nav py-3 shadow-lg shadow-black/30'
            : 'bg-[#0B1220]/70 backdrop-blur-md py-4 border-b border-brand-border/30'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Name */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-card to-[#1B2E50] border border-brand-gold/40 flex items-center justify-center shadow-glow-gold/20 group-hover:border-brand-gold transition-colors">
              <span className="font-extrabold text-brand-gold text-lg tracking-wider">T</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg md:text-xl text-white tracking-tight flex items-center gap-1.5">
                {settings.brandName || 'Trendex Intelligence'}
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-brand-gold font-medium">
                Trading Education
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-brand-gold transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-brand-gold hover:after:w-full after:transition-all after:duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            {/* Get Free Guide */}
            <button
              onClick={onOpenFreeGuide}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-brand-gold bg-brand-card/70 hover:bg-brand-gold hover:text-slate-950 border border-brand-gold/50 rounded-lg transition-all duration-200 shadow-sm"
              title="Access educational starter guide"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Get Free Guide</span>
            </button>

            {/* Google Form Button */}
            <a
              href={settings.googleFormUrl || 'https://docs.google.com/forms'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-200 bg-brand-card hover:bg-brand-cardHover border border-brand-border rounded-lg transition-colors"
              title="Open Google Form in a new tab"
            >
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>Google Form</span>
              <ArrowUpRight className="w-3 h-3 text-slate-400" />
            </a>

            {/* WhatsApp Button */}
            <a
              href={getWhatsAppLink('Hello! I would like to enquire about your financial and trading education courses.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow-md shadow-emerald-950/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
              title="Chat with educator on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenFreeGuide}
              className="px-2.5 py-1.5 text-xs font-semibold text-brand-gold border border-brand-gold/60 rounded-lg bg-brand-card/60"
            >
              Free Guide
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-brand-card border border-brand-border transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-brand-border/60 mt-3 px-5 py-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-brand-gold py-1 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-brand-border space-y-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTalkToExpert();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-brand-gold text-slate-950 font-semibold text-sm shadow-glow-gold/30 hover:bg-brand-goldLight transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Talk to an Expert</span>
            </button>

            <a
              href={settings.googleFormUrl || 'https://docs.google.com/forms'}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-brand-card border border-brand-border text-slate-200 font-semibold text-sm hover:bg-brand-cardHover transition-colors"
            >
              <FileText className="w-4 h-4 text-blue-400" />
              <span>Google Form (External)</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </a>

            <a
              href={getWhatsAppLink('Hello! I would like to enquire about your financial and trading education.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
      </nav>
    </header>
  );
};
