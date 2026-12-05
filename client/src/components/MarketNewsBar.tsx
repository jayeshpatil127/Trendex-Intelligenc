import React, { useState } from 'react';
import { Pause, Play, ArrowRight, Newspaper, X, ExternalLink, Calendar } from 'lucide-react';
import { MarketNews } from '../types';

interface MarketNewsBarProps {
  news: MarketNews[];
}

const getTagStyles = (tag?: string) => {
  const normalized = (tag || '').toUpperCase();
  if (normalized === 'BREAKING' || normalized === 'ALERT') {
    return 'bg-amber-400 text-slate-950';
  }
  if (normalized === 'POLICY' || normalized === 'RBI' || normalized === 'SEBI') {
    return 'bg-[#F3E6CD] text-[#0B1220]';
  }
  if (normalized === 'IPO') {
    return 'bg-emerald-300 text-slate-950';
  }
  if (normalized === 'GLOBAL') {
    return 'bg-sky-200 text-slate-950';
  }
  return 'bg-[#F3E6CD] text-[#0B1220]';
};

export const MarketNewsBar: React.FC<MarketNewsBarProps> = ({ news }) => {
  const [isPaused, setIsPaused] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);

  if (!news || news.length === 0) {
    return null;
  }

  const handleOpenNews = (id?: string) => {
    setSelectedNewsId(id || null);
    setIsModalOpen(true);
  };

  // Duplicate list for seamless continuous marquee loop
  const tickerItems = [...news, ...news];

  return (
    <>
      <div className="w-full bg-[#061326] border-b border-[#183054] text-white relative z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-3">
          {/* Left LIVE + MARKET NEWS Badge */}
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-brand-gold/50 bg-brand-gold/10 text-[10px] font-bold tracking-wider uppercase text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold shadow-[0_0_8px_#D6A84F] animate-pulse" />
              <span>LIVE</span>
            </span>
            <span className="hidden sm:inline text-[11px] font-extrabold tracking-wider uppercase text-slate-100 whitespace-nowrap">
              MARKET NEWS
            </span>
            <span className="h-4 w-px bg-[#1E3A63] ml-0.5" aria-hidden="true" />
          </div>

          {/* Center Scrolling Ticker */}
          <div className="relative flex-1 overflow-hidden h-full flex items-center">
            <div
              className={`animate-market-ticker items-center ${
                isPaused ? 'ticker-paused' : ''
              }`}
            >
              {tickerItems.map((item, index) => (
                <button
                  key={`${item._id}-${index}`}
                  type="button"
                  onClick={() => handleOpenNews(item._id)}
                  className="inline-flex items-center gap-2.5 px-4 text-xs text-slate-100 hover:text-brand-gold transition-colors whitespace-nowrap group focus:outline-none"
                >
                  {item.tag && (
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider leading-none ${getTagStyles(
                        item.tag
                      )}`}
                    >
                      {item.tag}
                    </span>
                  )}
                  <span className="font-medium group-hover:underline underline-offset-4">
                    {item.title}
                  </span>
                  <span className="h-3.5 w-px bg-[#1E3A63] ml-3" aria-hidden="true" />
                </button>
              ))}
            </div>

            {/* Edge fade masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#061326] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#061326] to-transparent" />
          </div>

          {/* Right Controls: Pause/Play + View all */}
          <div className="flex items-center gap-3 shrink-0 pl-1 bg-[#061326]">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume market news ticker' : 'Pause market news ticker'}
              title={isPaused ? 'Resume ticker' : 'Pause ticker'}
              className="w-7 h-7 rounded-full bg-white hover:bg-brand-gold text-[#0B1220] flex items-center justify-center shadow-sm transition-colors"
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              ) : (
                <Pause className="w-3.5 h-3.5 fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleOpenNews()}
              className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-brand-gold transition-colors whitespace-nowrap"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
            </button>
          </div>
        </div>
      </div>

      {/* View All Market News Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl rounded-2xl bg-[#14233D] border border-brand-border p-6 sm:p-7 shadow-2xl text-left max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-brand-border mb-4 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center text-brand-gold">
                  <Newspaper className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      Market News & Updates
                    </h3>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-gold/15 border border-brand-gold/40 text-[10px] font-bold text-brand-gold uppercase">
                      Live Feed
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Curated educational headlines and market developments
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-brand-cardHover transition-colors"
                aria-label="Close market news modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1 flex-1">
              {news.map((item) => {
                const isHighlighted = selectedNewsId === item._id;
                return (
                  <div
                    key={item._id}
                    className={`p-4 rounded-xl border transition-colors ${
                      isHighlighted
                        ? 'bg-[#0B1220] border-brand-gold/70 shadow-glow-gold/10'
                        : 'bg-[#0B1220]/70 border-brand-border hover:border-brand-border/90'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        {item.tag && (
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider ${getTagStyles(
                              item.tag
                            )}`}
                          >
                            {item.tag}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                          <Calendar className="w-3 h-3" />
                          {new Date(item.publishedAt || item.createdAt).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-gold hover:text-brand-goldLight"
                        >
                          <span>Read More</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                      {item.title}
                    </h4>
                    {item.summary && (
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {item.summary}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-4 mt-4 border-t border-brand-border flex items-center justify-between text-[11px] text-slate-400 shrink-0">
              <span>Strictly for market literacy & educational awareness.</span>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-1.5 rounded-lg bg-brand-gold text-slate-950 font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
