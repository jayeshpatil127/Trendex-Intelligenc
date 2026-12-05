import React from 'react';
import {
  MessageCircle,
  Mail,
  MapPin,
  Instagram,
  Youtube,
  Send as TelegramIcon,
  ArrowUpRight,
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
    <section id="contact" className="py-20 bg-[#0B1220] border-t border-[#1A2B48]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold mb-2">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Reach Our Education Desk
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300">
            Questions about a learning track or starter guide? Connect with us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* WhatsApp */}
          <div className="p-6 rounded-2xl bg-[#111E36] border border-[#1E3252] hover:border-emerald-500/40 transition-colors flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mb-4">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">WhatsApp</h3>
              <p className="text-xs text-slate-400 mb-3">
                Quick support for program queries and consultation scheduling.
              </p>
              <div className="text-sm font-semibold text-emerald-400 font-mono">
                +{settings.whatsappNumber || '91 9876543210'}
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-[#1E3252]">
              <a
                href={getWhatsAppLink('Hello! I would like to enquire about your trading education programs.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="p-6 rounded-2xl bg-[#111E36] border border-[#1E3252] hover:border-brand-gold/40 transition-colors flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-brand-gold/10 border border-brand-gold/25 flex items-center justify-center text-brand-gold mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">Email</h3>
              <p className="text-xs text-slate-400 mb-3">
                Write to our team for curriculum details or general inquiries.
              </p>
              <div className="text-sm font-semibold text-brand-gold break-all">
                {settings.email || 'support@trendexintelligence.com'}
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-[#1E3252]">
              <a
                href={`mailto:${settings.email || 'support@trendexintelligence.com'}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-gold hover:text-brand-goldLight"
              >
                <span>Send Email</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="p-6 rounded-2xl bg-[#111E36] border border-[#1E3252] hover:border-blue-500/40 transition-colors flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400 mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">Office</h3>
              <p className="text-xs text-slate-400 mb-3">
                Administrative desk and study center address.
              </p>
              <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {settings.address || 'Bandra Kurla Complex (BKC), Mumbai, Maharashtra 400051'}
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-[#1E3252]">
              <span className="text-xs text-slate-400">
                Visits by prior appointment
              </span>
            </div>
          </div>
        </div>

        {/* Social Links Bar */}
        {socialLinks.length > 0 && (
          <div className="p-5 rounded-xl bg-[#111E36]/70 border border-[#1E3252] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <h4 className="text-sm font-semibold text-white">Follow Our Channels</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Educational notes, market wrap-ups, and session updates.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0B1220] border border-[#233554] text-slate-300 text-xs font-medium transition-colors ${s.color}`}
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
