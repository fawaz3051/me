import React, { useEffect, useState } from 'react';
import { Bell, BellRing, CalendarPlus, ChevronLeft, MapPin, Tv } from 'lucide-react';
import { FIXTURES, Fixture } from '../data/hilalData';
import { dayDelta, downloadIcsFile, relativeDayLabel } from '../utils/calendar';
import { MobileBottomSheet } from './MobileBottomSheet';
import { TeamCrest } from './TeamCrest';

interface MatchesViewProps {
  onToast: (msg: string) => void;
}

type MatchFilter = 'all' | 'roshn' | 'asia' | 'cup';

const REM_KEY = 'zr';
const NOTIF_KEY = 'zn';

function loadList(key: string): string[] {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]') || [];
  } catch {
    return [];
  }
}

function saveList(key: string, items: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage errors
  }
}

export const MatchesView: React.FC<MatchesViewProps> = ({ onToast }) => {
  const [reminders, setReminders] = useState<string[]>(() => loadList(REM_KEY));
  const [filter, setFilter] = useState<MatchFilter>('all');
  const [selectedMatch, setSelectedMatch] = useState<Fixture | null>(null);

  useEffect(() => {
    const checkReminders = () => {
      const now = Date.now();
      const notified = loadList(NOTIF_KEY);
      let changed = false;

      for (const fx of FIXTURES) {
        if (!fx.ts || !reminders.includes(fx.ts)) continue;
        const ms = new Date(fx.ts).getTime() - now;
        if (ms <= 0) continue;

        const level = ms <= 9e5 ? 'm' : ms <= 36e5 ? 'h' : null;
        if (!level || notified.includes(fx.ts + level)) continue;

        notified.push(fx.ts + 'h');
        if (level === 'm') notified.push(fx.ts + 'm');
        changed = true;

        const title = `${fx.a} × ${fx.b}`;
        const body = `تبدأ ${level === 'h' ? 'خلال ساعة' : 'خلال 15 دقيقة'} · ${fx.tm}`;
        onToast(`${title}: ${body}`);

        try {
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, { body, tag: title + body });
          }
        } catch {
          // Ignore Notification errors
        }
      }

      if (changed) {
        saveList(NOTIF_KEY, notified);
      }
    };

    checkReminders();
    const id = window.setInterval(checkReminders, 30000);
    return () => window.clearInterval(id);
  }, [reminders, onToast]);

  const filteredFixtures = FIXTURES.filter((fx) => {
    if (filter === 'roshn') return /روشن/.test(fx.c);
    if (filter === 'asia') return /آسيا/.test(fx.c);
    if (filter === 'cup') return /كأس/.test(fx.c);
    return true;
  });

  const handleAddSingleCalendar = (fx: Fixture) => {
    if (!fx.ts) return;
    downloadIcsFile(`hilal-${fx.ts.slice(0, 10)}.ics`, [fx]);
    onToast('تم تحميل ملف التقويم (.ics). افتحه لإضافة المباراة والتنبيهات.');
  };

  const handleAddAllCalendar = () => {
    const upcoming = FIXTURES.filter((fx) => fx.ts && dayDelta(fx.ts) >= 0);
    if (!upcoming.length) {
      onToast('لا توجد مباريات قادمة بموعد مؤكد.');
      return;
    }
    downloadIcsFile('hilal-matches.ics', upcoming);
    onToast('تم تحميل ملف جميع المباريات (.ics). افتحه ليُضاف للتقويم مع التنبيهات.');
  };

  const handleToggleBell = async (fx: Fixture) => {
    if (!fx.ts) return;
    if (reminders.includes(fx.ts)) {
      const next = reminders.filter((id) => id !== fx.ts);
      setReminders(next);
      saveList(REM_KEY, next);
      onToast('أُلغي التنبيه');
      return;
    }

    const next = [...reminders, fx.ts];
    setReminders(next);
    saveList(REM_KEY, next);

    if ('Notification' in window && Notification.permission === 'default') {
      try {
        const res = await Notification.requestPermission();
        onToast(
          res === 'granted'
            ? 'فُعّل التنبيه: قبل ساعة وقبل 15 دقيقة من المباراة (والصفحة مفتوحة).'
            : 'التنبيه يظهر داخل الصفحة فقط. للتنبيه المضمون أضف المباراة للتقويم.'
        );
        return;
      } catch {
        // Fallback below
      }
    }

    const granted = 'Notification' in window && Notification.permission === 'granted';
    onToast(
      granted
        ? 'فُعّل التنبيه: قبل ساعة وقبل 15 دقيقة من المباراة (والصفحة مفتوحة).'
        : 'التنبيه يظهر داخل الصفحة فقط. للتنبيه المضمون أضف المباراة للتقويم.'
    );
  };

  const filterOptions: { key: MatchFilter; label: string }[] = [
    { key: 'all', label: 'الكل' },
    { key: 'roshn', label: 'دوري روشن' },
    { key: 'asia', label: 'أبطال آسيا' },
    { key: 'cup', label: 'كأس الملك' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="hidden md:block text-lg font-extrabold">المباريات القادمة</h2>
        <button
          type="button"
          onClick={handleAddAllCalendar}
          className="inline-flex min-h-[44px] w-full md:w-auto items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-[#f3dc8a] to-[#d4af37] px-4 py-2 text-xs font-extrabold text-[#0a1a4a] shadow-sm active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
        >
          <CalendarPlus className="h-4 w-4" aria-hidden="true" />
          <span>أضف كل المباريات للتقويم</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="تصفية المباريات حسب البطولة"
        className="flex gap-1.5 overflow-x-auto rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 p-1"
      >
        {filterOptions.map((item) => {
          const active = filter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item.key)}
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

      {/* MOBILE: Native Tap List Rows -> Bottom Sheet */}
      <div className="md:hidden divide-y divide-[#d4af37]/15 rounded-2xl border border-[#d4af37]/25 bg-white/95 dark:bg-white/5">
        {filteredFixtures.map((fx) => {
          const isPast = fx.ts ? dayDelta(fx.ts) < 0 : false;
          const isNotified = fx.ts ? reminders.includes(fx.ts) : false;
          const opp = fx.a === 'الهلال' ? fx.b : fx.a;
          const rel = relativeDayLabel(fx.ts);

          return (
            <button
              key={`${fx.a}-${fx.b}-${fx.lab}`}
              type="button"
              onClick={() => setSelectedMatch(fx)}
              className={`flex w-full min-h-[68px] items-center justify-between gap-3 px-4 py-3 text-right active:bg-[#d4af37]/10 transition-colors cursor-pointer ${
                isPast ? 'opacity-50' : ''
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <TeamCrest team={opp} size="sm" />
                <div className="min-w-0">
                  <div className="font-bold text-sm truncate">
                    {fx.a} × {fx.b}
                  </div>
                  <div className="text-[11px] text-[#4a5b8f] dark:text-[#9fb0e0]">
                    {fx.v ? `${fx.c} · ${fx.v}` : fx.c}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="text-left text-[11px] text-[#4a5b8f] dark:text-[#9fb0e0]">
                  <div className="font-semibold text-[#0b1b4d] dark:text-[#f4f6ff]">{fx.lab}</div>
                  <div>{fx.tm || 'يُحدد'}</div>
                  {rel && <div className="font-bold text-[#9a7312] dark:text-[#f3dc8a]">{rel}</div>}
                </div>
                {isNotified && (
                  <BellRing
                    className="h-4 w-4 text-[#9a7312] dark:text-[#f3dc8a]"
                    aria-label="التنبيه مفعّل"
                  />
                )}
                <ChevronLeft className="h-4 w-4 text-[#4a5b8f] dark:text-[#9fb0e0]" aria-hidden="true" />
              </div>
            </button>
          );
        })}
      </div>

      {/* DESKTOP: Rich Multi-Column Match Cards with Inline Actions */}
      <div className="hidden md:grid grid-cols-2 gap-3.5">
        {filteredFixtures.map((fx) => {
          const isPast = fx.ts ? dayDelta(fx.ts) < 0 : false;
          const canSchedule = Boolean(fx.ts && dayDelta(fx.ts) >= 0);
          const isNotified = fx.ts ? reminders.includes(fx.ts) : false;
          const opp = fx.a === 'الهلال' ? fx.b : fx.a;
          const rel = relativeDayLabel(fx.ts);

          return (
            <div
              key={`${fx.a}-${fx.b}-${fx.lab}`}
              className={`rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 p-4 flex flex-col justify-between gap-3 ${
                isPast ? 'opacity-50' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <TeamCrest team={opp} size="md" />
                  <div className="min-w-0">
                    <div className="font-bold text-sm truncate">
                      {fx.a} × {fx.b}
                    </div>
                    <div className="text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
                      {fx.v ? `${fx.c} · ${fx.v}` : fx.c}
                    </div>
                  </div>
                </div>

                <div className="text-left text-xs text-[#4a5b8f] dark:text-[#9fb0e0] shrink-0">
                  <div className="font-semibold text-[#0b1b4d] dark:text-[#f4f6ff]">{fx.lab}</div>
                  {fx.tm && <div>{fx.tm}</div>}
                  {rel && <div className="font-bold text-[#9a7312] dark:text-[#f3dc8a]">{rel}</div>}
                </div>
              </div>

              {canSchedule && (
                <div className="flex flex-wrap items-center gap-2 pt-2.5 border-t border-[#d4af37]/15">
                  <button
                    type="button"
                    onClick={() => handleAddSingleCalendar(fx)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#d4af37]/30 bg-slate-50 dark:bg-white/5 px-3.5 py-1.5 text-xs font-bold text-[#9a7312] dark:text-[#f3dc8a] hover:bg-[#d4af37]/15 transition-colors cursor-pointer"
                  >
                    <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                    <span>أضف للتقويم</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleBell(fx)}
                    aria-pressed={isNotified}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      isNotified
                        ? 'bg-gradient-to-br from-[#f3dc8a] to-[#d4af37] text-[#0a1a4a]'
                        : 'border border-[#d4af37]/30 bg-slate-50 dark:bg-white/5 text-[#9a7312] dark:text-[#f3dc8a] hover:bg-[#d4af37]/15'
                    }`}
                  >
                    {isNotified ? (
                      <BellRing className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Bell className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{isNotified ? 'التنبيه مفعّل' : 'نبّهني'}</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="space-y-1 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
        <p>
          تنبيه التقويم (قبل ساعة وقبل 15 دقيقة) يوصلك حتى لو أغلقت الصفحة. زر «نبّهني» يعمل والصفحة مفتوحة فقط.
        </p>
        <p>الأدوار الإقصائية تُحدَّد بعد التأهل، ومباريات أبطال آسيا المتبقية هي الجولتان 7 و8.</p>
      </div>

      {/* Mobile Match Details Bottom Sheet */}
      <MobileBottomSheet
        open={Boolean(selectedMatch)}
        onClose={() => setSelectedMatch(null)}
        title={selectedMatch ? `${selectedMatch.a} × ${selectedMatch.b}` : ''}
        subtitle={selectedMatch ? `${selectedMatch.c} · ${selectedMatch.lab}` : undefined}
      >
        {selectedMatch && (
          <div className="space-y-4">
            <div className="flex items-center justify-around rounded-2xl border border-[#d4af37]/20 bg-slate-50 dark:bg-white/5 py-4">
              <div className="flex flex-col items-center gap-1.5">
                <TeamCrest team={selectedMatch.a} size="lg" />
                <span className="font-extrabold text-sm">{selectedMatch.a}</span>
              </div>
              <span className="text-sm font-extrabold text-[#9a7312] dark:text-[#d4af37]">VS</span>
              <div className="flex flex-col items-center gap-1.5">
                <TeamCrest team={selectedMatch.b} size="lg" />
                <span className="font-extrabold text-sm">{selectedMatch.b}</span>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2.5 text-[#4a5b8f] dark:text-[#9fb0e0]">
                <MapPin className="h-4 w-4 text-[#9a7312] dark:text-[#f3dc8a]" aria-hidden="true" />
                <span>{selectedMatch.v || 'الملعب يُحدد لاحقًا'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#4a5b8f] dark:text-[#9fb0e0]">
                <Tv className="h-4 w-4 text-[#9a7312] dark:text-[#f3dc8a]" aria-hidden="true" />
                <span>
                  {/آسيا/.test(selectedMatch.c)
                    ? 'beIN Sports وقنوات الكأس'
                    : 'منصة وقنوات ثمانية'}
                </span>
              </div>
            </div>

            {selectedMatch.ts && dayDelta(selectedMatch.ts) >= 0 ? (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => handleAddSingleCalendar(selectedMatch)}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-br from-[#f3dc8a] to-[#d4af37] px-3 py-2 text-xs font-extrabold text-[#0a1a4a] cursor-pointer"
                >
                  <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                  <span>أضف للتقويم</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleBell(selectedMatch)}
                  className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl px-3 py-2 text-xs font-bold cursor-pointer ${
                    reminders.includes(selectedMatch.ts)
                      ? 'bg-[#1d4fd8] text-white'
                      : 'border border-[#d4af37]/30 bg-slate-50 dark:bg-white/5 text-[#9a7312] dark:text-[#f3dc8a]'
                  }`}
                >
                  <Bell className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {reminders.includes(selectedMatch.ts) ? 'التنبيه مفعّل' : 'نبّهني'}
                  </span>
                </button>
              </div>
            ) : (
              <p className="rounded-2xl bg-slate-100 dark:bg-white/5 p-3 text-center text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
                الموعد الدقيق يُضاف للتقويم فور إعلانه رسميًا.
              </p>
            )}
          </div>
        )}
      </MobileBottomSheet>
    </div>
  );
};
