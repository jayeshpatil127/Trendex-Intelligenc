import React from 'react';
import {
  MessageCircle,
  Mail,
  MapPin,
  Instagram,
  Youtube,
  Send as TelegramIcon,
  ArrowUpRight,
  Headphones,
} from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

export const ContactSection: React.FC = () => {
  const { settings, getWhatsAppLink } = useSettings();

  const socialLinks = [
    {
      name: 'Instagram',
      url: settings.instagramUrl,
      icon: Instagram,
      color: 'hover:text-pink-400 hover:border-pink-500/40',
    },
    {
      name: 'YouTube',
      url: settings.youtubeUrl,
      icon: Youtube,
      color: 'hover:text-red-400 hover:border-red-500/40',
    },
    {
      name: 'Telegram',
      url: settings.telegramUrl,
      icon: TelegramIcon,
      color: 'hover:text-sky-400 hover:border-sky-500/40',
    },
  ].filter((s) => Boolean(s.url));

  return (
    <section id="contact" className="py-24 bg-[#0B1220] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-card border border-brand-border text-brand-gold text-xs font-semibold uppercase tracking-wider mb-3">
            <Headphones className="w-3.5 h-3.5 text-brand-gold" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Connect With Our Team
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Have questions about our course syllabus or need assistance choosing an educational track? Reach out to us through any of the channels below.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          
          {/* WhatsApp Contact */}
          <div className="p-7 rounded-2xl bg-gradient-to-b from-[#14233D] to-[#0E1A2E] border border-brand-border hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-105 transition-transform">
                <MessageCircle className="w-6 h-6 fill-current" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1">WhatsApp Chat</h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-4">
                Fastest response for quick course details and syllabus queries.
              </p>
              <div className="text-sm font-semibold text-emerald-400 font-mono">
                +{settings.whatsappNumber || '91 9876543210'}
              </div>
            </div>
            <div className="pt-5 mt-5 border-t border-brand-border/60">
              <a
                href={getWhatsAppLink('Hello! I would like to enquire about your financial and trading education courses.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 group-hover:text-emerald-300 transition-colors"
              >
                <span>Open Chat</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Email Support */}
          <div className="p-7 rounded-2xl bg-gradient-to-b from-[#14233D] to-[#0E1A2E] border border-brand-border hover:border-brand-gold/50 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold mb-5 group-hover:scale-105 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Official Email</h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-4">
                Send us detailed queries, partnership requests, or student feedback.
              </p>
              <div className="text-sm font-semibold text-brand-gold break-all">
                {settings.email || 'support@trendexintelligence.com'}
              </div>
            </div>
            <div className="pt-5 mt-5 border-t border-brand-border/60">
              <a
                href={`mailto:${settings.email || 'support@trendexintelligence.com'}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gold group-hover:text-brand-goldLight transition-colors"
              >
                <span>Send Email</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Physical Office / Address */}
          <div className="p-7 rounded-2xl bg-gradient-to-b from-[#14233D] to-[#0E1A2E] border border-brand-border hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-5 group-hover:scale-105 transition-transform">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Center Location</h3>
              <p className="text-xs sm:text-sm text-slate-400 mb-4">
                Administrative desk & educational workshop studio.
              </p>
              <div className="text-xs text-slate-300 leading-relaxed">
                {settings.address || 'Financial District, Bandra Kurla Complex (BKC), Mumbai, Maharashtra 400051'}
              </div>
            </div>
            <div className="pt-5 mt-5 border-t border-brand-border/60">
              <span className="text-xs font-medium text-slate-400">
                In-person meetings by appointment
              </span>
            </div>
          </div>

        </div>

        {/* Social Media Channels */}
        {socialLinks.length > 0 && (
          <div className="p-6 rounded-2xl bg-brand-card/60 border border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <h4 className="text-sm font-bold text-white">Join Our Community Channels</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Follow our official social pages for daily market learning snippets and webinar alerts.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B1220] border border-brand-border text-slate-300 text-xs font-semibold transition-all ${s.color}`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{s.name}</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-500" />
                  </a>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
