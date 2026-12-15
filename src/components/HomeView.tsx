import React, { useEffect, useState } from 'react';
import {
  CalendarPlus,
  ChevronLeft,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Tv,
} from 'lucide-react';
import {
  ASIA_TABLE,
  FIXTURES,
  LAST_MATCHES,
  LEAGUE_TABLE,
  NEWS_ITEMS,
  TOP_SCORERS_SUMMARY,
} from '../data/hilalData';
import { downloadIcsFile } from '../utils/calendar';
import { MobileBottomSheet } from './MobileBottomSheet';
import { TeamCrest } from './TeamCrest';

export type AppRouteKey = 'home' | 'matches' | 'table' | 'scorers' | 'club' | 'news';

interface HomeViewProps {
  onToast: (msg: string) => void;
  onNavigate: (route: AppRouteKey) => void;
}

const PRED_KEY = 'zp';

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export const HomeView: React.FC<HomeViewProps> = ({ onToast, onNavigate }) => {
  const [now, setNow] = useState(() => Date.now());
  const [predSheetOpen, setPredSheetOpen] = useState(false);
  const [predictions, setPredictions] = useState<Record<string, [number, number]>>(() => {
    try {
      return JSON.parse(localStorage.getItem(PRED_KEY) || '{}') || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    const onVis = () => setNow(Date.now());
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const nextMatch = FIXTURES.find((f) => f.ts && new Date(f.ts).getTime() + 72e5 > now) || null;
  const msRemaining = nextMatch?.ts ? new Date(nextMatch.ts).getTime() - now : 0;
  const totalSeconds = Math.max(0, Math.floor(msRemaining / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  const hilalRow = LEAGUE_TABLE[0];
  const nassrRow = LEAGUE_TABLE[1];
  const hilalRank = LEAGUE_TABLE.findIndex((r) => r.team === 'الهلال') + 1;
  const asiaRank = ASIA_TABLE.findIndex((r) => r.team === 'الهلال') + 1;
  const hilalAsiaPts = ASIA_TABLE.find((r) => r.team === 'الهلال')?.pts ?? 13;
  const eighthAsiaPts = ASIA_TABLE[7]?.pts ?? 8;
  const goalDiffGap = hilalRow.gf - hilalRow.ga - (nassrRow.gf - nassrRow.ga);

  const currentPred: [number, number] = nextMatch?.ts
    ? predictions[nextMatch.ts] || [0, 0]
    : [0, 0];
  const predLocked = nextMatch?.ts ? new Date(nextMatch.ts).getTime() <= now : true;

  const adjustPred = (side: 0 | 1, delta: number) => {
    if (!nextMatch?.ts || predLocked) return;
    const updated: [number, number] = [...currentPred] as [number, number];
    updated[side] = Math.max(0, Math.min(9, updated[side] + delta));
    const nextMap = { ...predictions, [nextMatch.ts]: updated };
    setPredictions(nextMap);
    try {
      localStorage.setItem(PRED_KEY, JSON.stringify(nextMap));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSharePred = async () => {
    if (!nextMatch) return;
    const text = `توقعي: ${nextMatch.a} ${currentPred[0]} – ${currentPred[1]} ${nextMatch.b} #الهلال`;
    if (navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch {
        // User cancelled or unsupported
      }
    }
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
        onToast('تم نسخ توقعك');
        return;
      } catch {
        // Fallback below
      }
    }
    onToast(text);
  };

  const handleAddNextToCalendar = () => {
    if (!nextMatch?.ts) return;
    downloadIcsFile(`hilal-${nextMatch.ts.slice(0, 10)}.ics`, [nextMatch]);
    onToast('تم تحميل ملف المباراة (.ics). افتحه لإضافتها إلى تقويم جوالك.');
  };

  const projPoints = (r: typeof hilalRow) => Math.round((r.pts / r.played) * 34);
  const raceBars = [
    { label: 'نقاط', a: hilalRow.pts, b: nassrRow.pts },
    { label: 'فوز', a: hilalRow.won, b: nassrRow.won },
    { label: 'أهداف له', a: hilalRow.gf, b: nassrRow.gf },
    { label: 'أهداف عليه', a: hilalRow.ga, b: nassrRow.ga },
    { label: 'توقع النهاية', a: projPoints(hilalRow), b: projPoints(nassrRow) },
  ];

  const PredictionControls = (
    <div className="space-y-3.5">
      {nextMatch ? (
        <>
          {[
            { name: nextMatch.a, idx: 0 as const },
            { name: nextMatch.b, idx: 1 as const },
          ].map((side) => (
            <div key={side.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <TeamCrest team={side.name} size="sm" />
                <span className="font-bold text-sm sm:text-base">{side.name}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={predLocked}
                  onClick={() => adjustPred(side.idx, -1)}
                  aria-label={`إنقاص أهداف ${side.name}`}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#d4af37]/30 bg-slate-50 dark:bg-white/5 text-lg font-bold text-[#9a7312] dark:text-[#f3dc8a] disabled:opacity-40 active:scale-95 transition-transform cursor-pointer"
                >
                  −
                </button>
                <b className="min-w-[28px] text-center text-2xl font-extrabold text-[#9a7312] dark:text-[#f3dc8a] tabular-nums">
                  {currentPred[side.idx]}
                </b>
                <button
                  type="button"
                  disabled={predLocked}
                  onClick={() => adjustPred(side.idx, 1)}
                  aria-label={`زيادة أهداف ${side.name}`}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#d4af37]/30 bg-slate-50 dark:bg-white/5 text-lg font-bold text-[#9a7312] dark:text-[#f3dc8a] disabled:opacity-40 active:scale-95 transition-transform cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#d4af37]/15 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
            <span>
              {predLocked
                ? 'أُغلق التوقع مع انطلاق المباراة'
                : `توقعك: ${nextMatch.a} ${currentPred[0]} – ${currentPred[1]} ${nextMatch.b}`}
            </span>
            <button
              type="button"
              onClick={handleSharePred}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-gradient-to-br from-[#f3dc8a] to-[#d4af37] px-3.5 py-1.5 text-xs font-extrabold text-[#0a1a4a] active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>شارك توقعك</span>
            </button>
          </div>
        </>
      ) : (
        <p className="text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">لا توجد مباراة قادمة بموعد مؤكد.</p>
      )}
    </div>
  );

  return (
    <>
      {/* ==================== MOBILE APP EXPERIENCE (< md) ==================== */}
      <div className="md:hidden space-y-5">
        {/* Compact Native Mobile Hero Match Card */}
        <section className="rounded-3xl border border-[#d4af37]/35 bg-gradient-to-b from-[#1d4fd8]/20 via-[#0a1a4a]/10 to-white/70 dark:from-[#1d4fd8]/35 dark:via-[#0a1a4a]/40 dark:to-[#081233]/90 p-4 shadow-md">
          <div className="flex items-center justify-between gap-2 text-xs text-[#9a7312] dark:text-[#f3dc8a] font-bold">
            <span>
              {nextMatch
                ? msRemaining <= 0
                  ? `جارية الآن · ${nextMatch.c}`
                  : `المباراة القادمة · ${nextMatch.c}`
                : 'الموسم الحالي'}
            </span>
            {nextMatch?.v && (
              <span className="text-[11px] font-medium text-[#4a5b8f] dark:text-[#9fb0e0]">
                {nextMatch.v}
              </span>
            )}
          </div>

          {nextMatch ? (
            <>
              <div className="my-4 flex items-center justify-around gap-2">
                <div className="flex flex-col items-center gap-1.5">
                  <TeamCrest team={nextMatch.a} size="lg" />
                  <span className="text-base font-extrabold">{nextMatch.a}</span>
                </div>

                <div className="flex flex-col items-center gap-1 text-center">
                  <span className="text-xs font-extrabold text-[#9a7312] dark:text-[#d4af37]">VS</span>
                  <span className="text-[11px] font-semibold text-[#4a5b8f] dark:text-[#9fb0e0]">
                    {nextMatch.tm}
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <TeamCrest team={nextMatch.b} size="lg" />
                  <span className="text-base font-extrabold">{nextMatch.b}</span>
                </div>
              </div>

              {/* Compact 4-box countdown */}
              <div className="grid grid-cols-4 gap-2" dir="ltr">
                {[
                  { val: pad(days), label: 'يوم' },
                  { val: pad(hours), label: 'ساعة' },
                  { val: pad(mins), label: 'دقيقة' },
                  { val: pad(secs), label: 'ثانية' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[#d4af37]/20 bg-white/85 dark:bg-white/5 py-2 text-center"
                  >
                    <span className="block text-xl font-extrabold text-[#9a7312] dark:text-[#f3dc8a] tabular-nums">
                      {item.val}
                    </span>
                    <span className="text-[10px] text-[#4a5b8f] dark:text-[#9fb0e0]">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#4a5b8f] dark:text-[#9fb0e0]">
                <Tv className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {nextMatch.lab} ·{' '}
                  {/آسيا/.test(nextMatch.c) ? 'beIN Sports وقنوات الكأس' : 'منصة وقنوات ثمانية'}
                </span>
              </div>

              {/* Mobile Thumb-Friendly Primary Actions */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPredSheetOpen(true)}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-br from-[#f3dc8a] to-[#d4af37] px-3 py-2 text-xs font-extrabold text-[#0a1a4a] active:scale-95 transition-transform cursor-pointer"
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  <span>
                    توقّع ({currentPred[0]}–{currentPred[1]})
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleAddNextToCalendar}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-[#d4af37]/35 bg-white/85 dark:bg-white/5 px-3 py-2 text-xs font-bold text-[#9a7312] dark:text-[#f3dc8a] active:scale-95 transition-transform cursor-pointer"
                >
                  <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                  <span>أضف للتقويم</span>
                </button>
              </div>
            </>
          ) : (
            <p className="py-4 text-center text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
              لا توجد مباريات بموعد مؤكد حاليًا
            </p>
          )}
        </section>

        {/* Mobile Horizontal Swipeable Carousel (KPIs + Title Race + Stats) */}
        <section aria-label="ملخص سريع قابل للتمرير">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-extrabold">ملخص الزعيم</h2>
            <span className="text-[11px] text-[#4a5b8f] dark:text-[#9fb0e0]">اسحب لليسار</span>
          </div>

          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4">
            {/* Card 1: Standings Snapshot */}
            <div className="min-w-[82%] snap-center rounded-2xl border border-[#d4af37]/25 bg-white/95 dark:bg-white/5 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#9a7312] dark:text-[#f3dc8a]">
                  موقف البطولات
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('table')}
                  className="text-xs font-bold text-[#1d4fd8] dark:text-[#9fb0e0] cursor-pointer"
                >
                  الترتيب ←
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { val: String(hilalRank), label: 'روشن' },
                  { val: String(hilalRow.pts), label: 'نقطة' },
                  { val: String(asiaRank), label: 'آسيا' },
                  { val: 'حامل', label: 'الكأس' },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl bg-slate-100/80 dark:bg-white/5 py-2 px-1"
                  >
                    <b className="block text-lg font-extrabold text-[#9a7312] dark:text-[#f3dc8a] tabular-nums">
                      {s.val}
                    </b>
                    <span className="text-[11px] text-[#4a5b8f] dark:text-[#9fb0e0]">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Title Race Head-to-Head */}
            <div className="min-w-[85%] snap-center rounded-2xl border border-[#d4af37]/25 bg-white/95 dark:bg-white/5 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-extrabold text-[#9a7312] dark:text-[#f3dc8a]">
                <span className="inline-flex items-center gap-1.5">
                  <TeamCrest team={hilalRow.team} size="xs" />
                  <span>{hilalRow.team}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span>{nassrRow.team}</span>
                  <TeamCrest team={nassrRow.team} size="xs" />
                </span>
              </div>
              {raceBars.slice(0, 4).map((bar) => {
                const max = Math.max(bar.a, bar.b, 1);
                return (
                  <div
                    key={bar.label}
                    className="grid grid-cols-[26px_1fr_64px_1fr_26px] items-center gap-1.5 text-center text-[11px]"
                  >
                    <b className="font-extrabold tabular-nums">{bar.a}</b>
                    <div className="flex h-1.5 justify-end overflow-hidden rounded-full bg-[#1d4fd8]/15 dark:bg-[#1d4fd8]/35">
                      <span
                        className="block h-full rounded-full bg-gradient-to-r from-[#d4af37] to-[#f3dc8a]"
                        style={{ width: `${(bar.a / max) * 100}%` }}
                      />
                    </div>
                    <span className="text-[#4a5b8f] dark:text-[#9fb0e0]">{bar.label}</span>
                    <div className="flex h-1.5 overflow-hidden rounded-full bg-[#1d4fd8]/15 dark:bg-[#1d4fd8]/35">
                      <span
                        className="block h-full rounded-full bg-[#4a5b8f]/65 dark:bg-[#9fb0e0]/70"
                        style={{ width: `${(bar.b / max) * 100}%` }}
                      />
                    </div>
                    <b className="font-extrabold tabular-nums">{bar.b}</b>
                  </div>
                );
              })}
            </div>

            {/* Card 3: Season Efficiency */}
            <div className="min-w-[80%] snap-center rounded-2xl border border-[#d4af37]/25 bg-white/95 dark:bg-white/5 p-4">
              <div className="mb-3 text-xs font-extrabold text-[#9a7312] dark:text-[#f3dc8a]">
                معدلات الموسم
              </div>
              <div className="grid grid-cols-2 gap-2 text-center">
                {[
                  { val: (hilalRow.gf / hilalRow.played).toFixed(1), label: 'هدف / مباراة' },
                  { val: (hilalRow.ga / hilalRow.played).toFixed(1), label: 'يستقبل / مباراة' },
                  {
                    val: `${Math.round((hilalRow.won / hilalRow.played) * 100)}%`,
                    label: 'نسبة الفوز',
                  },
                  { val: (hilalRow.pts / hilalRow.played).toFixed(2), label: 'نقطة / مباراة' },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl bg-slate-100/80 dark:bg-white/5 p-2">
                    <b className="block text-base font-extrabold text-[#9a7312] dark:text-[#f3dc8a] tabular-nums">
                      {m.val}
                    </b>
                    <span className="text-[10px] text-[#4a5b8f] dark:text-[#9fb0e0]">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mobile Quick Action Row */}
        <section className="grid grid-cols-3 gap-2">
          {[
            { label: 'جدول المباريات', route: 'matches' as const },
            { label: 'الهدافون', route: 'scorers' as const },
            { label: 'قائمة الفريق', route: 'club' as const },
          ].map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={() => onNavigate(btn.route)}
              className="flex min-h-[44px] items-center justify-center rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 px-2 text-xs font-bold text-[#0b1b4d] dark:text-[#f4f6ff] active:scale-95 transition-transform cursor-pointer"
            >
              {btn.label}
            </button>
          ))}
        </section>

        {/* Mobile Compact Last Results */}
        <section>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-extrabold">آخر النتائج</h2>
            <button
              type="button"
              onClick={() => onNavigate('matches')}
              className="inline-flex items-center gap-0.5 text-xs font-bold text-[#9a7312] dark:text-[#f3dc8a] cursor-pointer"
            >
              <span>المباريات</span>
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="divide-y divide-[#d4af37]/15 rounded-2xl border border-[#d4af37]/25 bg-white/95 dark:bg-white/5">
            {LAST_MATCHES.map((m) => {
              const [g1, g2] = m.score.split('-').map(Number);
              const hilalGoals = m.a === 'الهلال' ? g1 : g2;
              const oppGoals = m.a === 'الهلال' ? g2 : g1;
              const outcome =
                hilalGoals > oppGoals
                  ? { badge: 'ف', cls: 'bg-emerald-600 text-white' }
                  : hilalGoals < oppGoals
                  ? { badge: 'خ', cls: 'bg-rose-600 text-white' }
                  : { badge: 'ت', cls: 'bg-slate-500 text-white' };

              return (
                <div
                  key={`${m.a}-${m.b}-${m.comp}`}
                  className="flex min-h-[58px] items-center justify-between gap-3 px-4 py-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${outcome.cls}`}
                    >
                      {outcome.badge}
                    </span>
                    <TeamCrest team={m.a === 'الهلال' ? m.b : m.a} size="sm" />
                    <div className="min-w-0">
                      <div className="font-bold text-sm truncate">
                        {m.a} × {m.b}
                      </div>
                      <div className="text-[11px] text-[#4a5b8f] dark:text-[#9fb0e0]">{m.comp}</div>
                    </div>
                  </div>
                  <span
                    className="text-base font-extrabold text-[#9a7312] dark:text-[#f3dc8a] tabular-nums"
                    dir="ltr"
                  >
                    {m.score}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Mobile Latest News Preview */}
        <section>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-extrabold">أبرز الأخبار</h2>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="inline-flex items-center gap-0.5 text-xs font-bold text-[#9a7312] dark:text-[#f3dc8a] cursor-pointer"
            >
              <span>كل الأخبار</span>
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="space-y-2">
            {NEWS_ITEMS.slice(0, 3).map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigate('news')}
                className="w-full text-right rounded-2xl border border-[#d4af37]/25 bg-white/95 dark:bg-white/5 p-3.5 active:scale-[0.99] transition-transform cursor-pointer"
              >
                <div className="font-bold text-sm leading-snug">{item.title}</div>
                <div className="mt-1 text-[11px] font-semibold text-[#9a7312] dark:text-[#f3dc8a]">
                  {item.source}
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* ==================== DESKTOP WEB PORTAL EXPERIENCE (md+) ==================== */}
      <div className="hidden md:block space-y-7">
        {/* Asymmetric Hero Split: Match Spotlight + Inline Prediction */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[#d4af37]/30 bg-gradient-to-br from-[#1d4fd8]/20 via-[#0a1a4a]/10 to-white/75 dark:from-[#1d4fd8]/35 dark:via-[#0a1a4a]/35 dark:to-[#081233]/90 p-6 shadow-lg">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-extrabold text-[#9a7312] dark:text-[#f3dc8a]">
                {nextMatch
                  ? msRemaining <= 0
                    ? `جارية الآن · ${nextMatch.c}`
                    : `المباراة القادمة · ${nextMatch.c}`
                  : 'الموسم الحالي'}
              </span>
              {nextMatch?.ts && (
                <button
                  type="button"
                  onClick={handleAddNextToCalendar}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#d4af37]/30 bg-white/80 dark:bg-white/5 px-3 py-1.5 text-xs font-bold text-[#9a7312] dark:text-[#f3dc8a] hover:bg-[#d4af37]/15 transition-colors cursor-pointer"
                >
                  <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>أضف للتقويم</span>
                </button>
              )}
            </div>

            {nextMatch ? (
              <>
                <div className="my-6 flex items-center justify-center gap-10">
                  <div className="flex flex-col items-center gap-2.5">
                    <TeamCrest team={nextMatch.a} size="lg" />
                    <span className="text-2xl font-extrabold">{nextMatch.a}</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-base font-extrabold text-[#9a7312] dark:text-[#d4af37]">
                      VS
                    </span>
                    <span className="text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">{nextMatch.tm}</span>
                  </div>
                  <div className="flex flex-col items-center gap-2.5">
                    <TeamCrest team={nextMatch.b} size="lg" />
                    <span className="text-2xl font-extrabold">{nextMatch.b}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#d4af37]/15 pt-4">
                  <div className="space-y-0.5 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
                    <p className="font-bold text-[#0b1b4d] dark:text-[#f4f6ff]">
                      {nextMatch.lab} · {nextMatch.tm} بتوقيت الرياض
                    </p>
                    <p>
                      {nextMatch.v ? `${nextMatch.v} · ` : ''}
                      {/آسيا/.test(nextMatch.c) ? 'beIN Sports وقنوات الكأس' : 'منصة وقنوات ثمانية'}
                    </p>
                  </div>

                  <div className="flex gap-2" dir="ltr">
                    {[
                      { val: pad(days), label: 'يوم' },
                      { val: pad(hours), label: 'ساعة' },
                      { val: pad(mins), label: 'دقيقة' },
                      { val: pad(secs), label: 'ثانية' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="min-w-[60px] rounded-2xl border border-[#d4af37]/25 bg-white/85 dark:bg-white/5 px-2 py-2 text-center"
                      >
                        <span className="block text-xl font-extrabold text-[#9a7312] dark:text-[#f3dc8a] tabular-nums">
                          {item.val}
                        </span>
                        <span className="text-[10px] text-[#4a5b8f] dark:text-[#9fb0e0]">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <p className="py-8 text-center text-sm text-[#4a5b8f] dark:text-[#9fb0e0]">
                لا توجد مباريات بموعد مؤكد حاليًا
              </p>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-extrabold">توقّعك للمباراة</h2>
              <Sparkles className="h-4 w-4 text-[#9a7312] dark:text-[#f3dc8a]" aria-hidden="true" />
            </div>
            {PredictionControls}
          </div>
        </section>

        {/* Full-Width 4-Column KPI Strip */}
        <section className="grid grid-cols-4 gap-3">
          {[
            { val: String(hilalRank), label: 'ترتيب دوري روشن' },
            { val: String(hilalRow.pts), label: 'رصيد النقاط' },
            { val: String(asiaRank), label: 'ترتيب أبطال آسيا' },
            { val: 'حامل اللقب', label: 'كأس خادم الحرمين' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 p-4 text-center"
            >
              <b className="block text-2xl font-extrabold text-[#9a7312] dark:text-[#f3dc8a] tabular-nums">
                {stat.val}
              </b>
              <small className="text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">{stat.label}</small>
            </div>
          ))}
        </section>

        {/* 2-Column Analytical Portal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="space-y-6">
            <section>
              <h2 className="mb-3 text-base font-extrabold">سباق الصدارة</h2>
              <div className="rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 p-5 space-y-3.5">
                <div className="flex items-center justify-between text-sm font-extrabold text-[#9a7312] dark:text-[#f3dc8a]">
                  <span className="inline-flex items-center gap-2">
                    <TeamCrest team={hilalRow.team} size="xs" />
                    <span>{hilalRow.team}</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span>{nassrRow.team}</span>
                    <TeamCrest team={nassrRow.team} size="xs" />
                  </span>
                </div>
                {raceBars.map((bar) => {
                  const max = Math.max(bar.a, bar.b, 1);
                  return (
                    <div
                      key={bar.label}
                      className="grid grid-cols-[32px_1fr_82px_1fr_32px] items-center gap-2 text-center text-xs"
                    >
                      <b className="font-extrabold tabular-nums">{bar.a}</b>
                      <div className="flex h-2 justify-end overflow-hidden rounded-full bg-[#1d4fd8]/15 dark:bg-[#1d4fd8]/35">
                        <span
                          className="block h-full rounded-full bg-gradient-to-r from-[#d4af37] to-[#f3dc8a]"
                          style={{ width: `${(bar.a / max) * 100}%` }}
                        />
                      </div>
                      <span className="text-[11px] text-[#4a5b8f] dark:text-[#9fb0e0]">{bar.label}</span>
                      <div className="flex h-2 overflow-hidden rounded-full bg-[#1d4fd8]/15 dark:bg-[#1d4fd8]/35">
                        <span
                          className="block h-full rounded-full bg-[#4a5b8f]/65 dark:bg-[#9fb0e0]/70"
                          style={{ width: `${(bar.b / max) * 100}%` }}
                        />
                      </div>
                      <b className="font-extrabold tabular-nums">{bar.b}</b>
                    </div>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
                توقع النهاية تقدير بسيط: معدل النقاط الحالي × 34 مباراة، وليس تنبؤًا رسميًا. في «أهداف عليه» الأقل أفضل.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-base font-extrabold">أرقام الزعيم</h2>
              <div className="grid grid-cols-4 gap-2.5">
                {[
                  { val: (hilalRow.gf / hilalRow.played).toFixed(1), label: 'هدف/مباراة' },
                  { val: (hilalRow.ga / hilalRow.played).toFixed(1), label: 'يستقبل/مباراة' },
                  {
                    val: `${Math.round((hilalRow.won / hilalRow.played) * 100)}%`,
                    label: 'نسبة الفوز',
                  },
                  { val: (hilalRow.pts / hilalRow.played).toFixed(2), label: 'نقطة/مباراة' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 p-3 text-center"
                  >
                    <b className="block text-xl font-extrabold text-[#9a7312] dark:text-[#f3dc8a] tabular-nums">
                      {stat.val}
                    </b>
                    <small className="text-[11px] text-[#4a5b8f] dark:text-[#9fb0e0]">{stat.label}</small>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-base font-extrabold">الهدافون</h2>
                <button
                  type="button"
                  onClick={() => onNavigate('scorers')}
                  className="text-xs font-bold text-[#9a7312] dark:text-[#f3dc8a] hover:underline cursor-pointer"
                >
                  الجدول الكامل ←
                </button>
              </div>
              <div className="space-y-2">
                {TOP_SCORERS_SUMMARY.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 px-4 py-3 text-sm"
                  >
                    <span className="font-bold">{item.label}</span>
                    <span className="text-xs text-[#4a5b8f] dark:text-[#9fb0e0] tabular-nums">
                      {item.stat}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section>
              <h2 className="mb-3 text-base font-extrabold">حالة الموسم</h2>
              <div className="space-y-2">
                {[
                  {
                    label: 'سجل الهلال في روشن',
                    val: `${hilalRow.won} فوز · ${hilalRow.drawn} تعادل · ${hilalRow.lost} خسارة`,
                  },
                  {
                    label: 'الفارق عن النصر',
                    val: `${
                      hilalRow.pts === nassrRow.pts
                        ? 'متساويان بالنقاط'
                        : `${hilalRow.pts - nassrRow.pts} نقطة`
                    } · فارق الأهداف أفضل بـ${goalDiffGap}`,
                  },
                  { label: 'مباريات الدوري المتبقية', val: `${34 - hilalRow.played} مباراة` },
                  {
                    label: 'الهلال في آسيا',
                    val: `يتقدم بـ${hilalAsiaPts - eighthAsiaPts} نقاط على المركز الثامن (التأهل المباشر)`,
                  },
                  { label: 'الانضباط', val: 'الأقل إنذارات بين أندية الدوري (19)' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 px-4 py-3 text-sm"
                  >
                    <span className="font-bold">{row.label}</span>
                    <span className="text-left text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
                      {row.val}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-3 text-base font-extrabold">آخر النتائج</h2>
              <div className="space-y-2">
                {LAST_MATCHES.map((m) => {
                  const [g1, g2] = m.score.split('-').map(Number);
                  const hilalGoals = m.a === 'الهلال' ? g1 : g2;
                  const oppGoals = m.a === 'الهلال' ? g2 : g1;
                  const outcome =
                    hilalGoals > oppGoals
                      ? { badge: 'ف', cls: 'bg-emerald-600 text-white' }
                      : hilalGoals < oppGoals
                      ? { badge: 'خ', cls: 'bg-rose-600 text-white' }
                      : { badge: 'ت', cls: 'bg-slate-500 text-white' };

                  return (
                    <div
                      key={`${m.a}-${m.b}-${m.comp}`}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 px-4 py-3"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${outcome.cls}`}
                        >
                          {outcome.badge}
                        </span>
                        <TeamCrest team={m.a === 'الهلال' ? m.b : m.a} size="sm" />
                        <div className="min-w-0">
                          <div className="font-bold text-sm truncate">
                            {m.a} × {m.b}
                          </div>
                          <div className="text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">{m.comp}</div>
                        </div>
                      </div>
                      <span
                        className="text-lg font-extrabold text-[#9a7312] dark:text-[#f3dc8a] tabular-nums"
                        dir="ltr"
                      >
                        {m.score}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            <section>
              <h2 className="mb-3 text-base font-extrabold">أين أشاهد؟</h2>
              <div className="space-y-2">
                {[
                  { label: 'دوري روشن وكأس الملك', val: 'منصة وقنوات ثمانية' },
                  { label: 'دوري أبطال آسيا للنخبة', val: 'beIN Sports وقنوات الكأس' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 px-4 py-3 text-sm"
                  >
                    <span className="font-bold">{row.label}</span>
                    <span className="text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">{row.val}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Mobile Prediction Bottom Sheet */}
      <MobileBottomSheet
        open={predSheetOpen}
        onClose={() => setPredSheetOpen(false)}
        title="توقّع نتيجة المباراة"
        subtitle={nextMatch ? `${nextMatch.a} × ${nextMatch.b} · ${nextMatch.lab}` : undefined}
      >
        {PredictionControls}
      </MobileBottomSheet>
    </>
  );
};
