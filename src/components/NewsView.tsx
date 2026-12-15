import React, { useMemo, useState } from 'react';
import { ChevronLeft, Share2 } from 'lucide-react';
import { NEWS_ITEMS, NewsItem } from '../data/hilalData';
import { MobileBottomSheet } from './MobileBottomSheet';

interface NewsViewProps {
  onToast: (msg: string) => void;
}

type NewsTopic = 'all' | 'matches' | 'transfers' | 'injuries';

export const NewsView: React.FC<NewsViewProps> = ({ onToast }) => {
  const [topic, setTopic] = useState<NewsTopic>('all');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const filteredNews = useMemo(() => {
    if (topic === 'all') return NEWS_ITEMS;
    if (topic === 'injuries') {
      return NEWS_ITEMS.filter((n) => /إصابة|يغيب/.test(n.title + n.summary));
    }
    if (topic === 'transfers') {
      return NEWS_ITEMS.filter((n) => /سوق|إعارة|التسجيل|انتقالات/.test(n.title + n.summary));
    }
    return NEWS_ITEMS.filter((n) => !/إصابة|سوق|إعارة|التسجيل/.test(n.title));
  }, [topic]);

  const handleShareNews = async (item: NewsItem) => {
    const text = `${item.title}\n${item.summary}\n— ${item.source}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: item.title, text });
        return;
      } catch {
        // Fallback below
      }
    }
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
        onToast('تم نسخ نص الخبر');
        return;
      } catch {
        // Fallback below
      }
    }
    onToast(item.title);
  };

  const topicTabs: { key: NewsTopic; label: string }[] = [
    { key: 'all', label: 'الكل' },
    { key: 'matches', label: 'المباريات' },
    { key: 'transfers', label: 'الانتقالات' },
    { key: 'injuries', label: 'الإصابات' },
  ];

  return (
    <div className="space-y-4">
      <h2 className="hidden md:block text-lg font-extrabold">آخر الأخبار</h2>

      <div
        role="tablist"
        aria-label="تصنيف الأخبار"
        className="flex gap-1.5 overflow-x-auto rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 p-1"
      >
        {topicTabs.map((item) => {
          const active = topic === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTopic(item.key)}
              className={`flex-1 min-h-[44px] rounded-xl px-3 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-gradient-to-br from-[#f3dc8a] to-[#d4af37] text-[#0a1a4a]'
                  : 'text-[#4a5b8f] dark:text-[#9fb0e0] hover:text-[#0b1b4d] dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* MOBILE: Compact Feed List -> Bottom Sheet Reader */}
      <div className="md:hidden space-y-2.5">
        {filteredNews.map((item) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setSelectedNews(item)}
            className="w-full text-right rounded-2xl border border-[#d4af37]/25 bg-white/95 dark:bg-white/5 p-4 flex items-center justify-between gap-3 active:scale-[0.99] transition-transform cursor-pointer"
          >
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold leading-snug">{item.title}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
                {item.summary}
              </p>
              <div className="mt-2 text-[11px] font-bold text-[#9a7312] dark:text-[#f3dc8a]">
                {item.source}
              </div>
            </div>
            <ChevronLeft className="h-4 w-4 shrink-0 text-[#4a5b8f] dark:text-[#9fb0e0]" aria-hidden="true" />
          </button>
        ))}
      </div>

      {/* DESKTOP: 2-Column Editorial Grid */}
      <div className="hidden md:grid grid-cols-2 gap-4">
        {filteredNews.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <h3 className="text-base font-extrabold leading-relaxed">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4a5b8f] dark:text-[#9fb0e0]">
                {item.summary}
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#d4af37]/15">
              <span className="text-xs font-bold text-[#9a7312] dark:text-[#f3dc8a]">{item.source}</span>
              <button
                type="button"
                onClick={() => handleShareNews(item)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#d4af37]/25 bg-slate-50 dark:bg-white/5 px-3 py-1.5 text-xs font-bold text-[#9a7312] dark:text-[#f3dc8a] hover:bg-[#d4af37]/15 transition-colors cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>مشاركة</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Mobile News Reader Bottom Sheet */}
      <MobileBottomSheet
        open={Boolean(selectedNews)}
        onClose={() => setSelectedNews(null)}
        title={selectedNews?.title || ''}
        subtitle={selectedNews?.source}
      >
        {selectedNews && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-[#0b1b4d] dark:text-[#f4f6ff]">
              {selectedNews.summary}
            </p>
            <button
              type="button"
              onClick={() => handleShareNews(selectedNews)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-[#f3dc8a] to-[#d4af37] px-4 py-2 text-xs font-extrabold text-[#0a1a4a] cursor-pointer"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>مشاركة الخبر</span>
            </button>
          </div>
        )}
      </MobileBottomSheet>
    </div>
  );
};
