import React, { useState } from 'react';
import { Check, Clock } from 'lucide-react';
import { ASIA_TABLE, CUP_STEPS, LEAGUE_TABLE } from '../data/hilalData';
import { ScorersView } from './ScorersView';
import { TeamCrest } from './TeamCrest';

type TabKey = 'roshn' | 'asia' | 'cup' | 'scorers';

export const TableView: React.FC = () => {
  const [tab, setTab] = useState<TabKey>('roshn');

  return (
    <div className="space-y-4">
      <div
        role="tablist"
        aria-label="البطولات"
        className="flex gap-1.5 overflow-x-auto rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 p-1"
      >
        {[
          { key: 'roshn' as const, label: 'دوري روشن' },
          { key: 'asia' as const, label: 'أبطال آسيا للنخبة' },
          { key: 'cup' as const, label: 'كأس الملك' },
          { key: 'scorers' as const, label: 'الهدافون', mobileOnly: true },
        ].map((item) => {
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.key)}
              className={`${
                item.mobileOnly ? 'md:hidden ' : ''
              }flex-1 min-h-[44px] rounded-xl px-3 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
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

      {tab === 'roshn' && (
        <div>
          <div className="overflow-x-auto rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5">
            <table className="w-full min-w-[440px] border-collapse text-xs sm:text-sm tabular-nums">
              <thead>
                <tr className="border-b border-[#d4af37]/20 text-[#4a5b8f] dark:text-[#9fb0e0]">
                  <th className="px-2.5 py-3 text-center font-semibold">#</th>
                  <th className="px-2.5 py-3 text-right font-semibold">الفريق</th>
                  <th className="px-2 py-3 text-center font-semibold">لعب</th>
                  <th className="px-2 py-3 text-center font-semibold">ف</th>
                  <th className="px-2 py-3 text-center font-semibold">ت</th>
                  <th className="px-2 py-3 text-center font-semibold">خ</th>
                  <th className="px-2 py-3 text-center font-semibold">فارق</th>
                  <th className="px-2.5 py-3 text-center font-semibold">نقاط</th>
                </tr>
              </thead>
              <tbody>
                {LEAGUE_TABLE.map((row, idx) => {
                  const isHilal = row.team === 'الهلال';
                  const isRelegation = idx >= LEAGUE_TABLE.length - 3;
                  const diff = row.gf - row.ga;

                  return (
                    <tr
                      key={row.team}
                      className={`border-b border-[#d4af37]/15 last:border-b-0 ${
                        isHilal
                          ? 'bg-[#1d4fd8]/15 dark:bg-[#1d4fd8]/35 font-extrabold text-[#9a7312] dark:text-[#f3dc8a]'
                          : isRelegation
                          ? 'bg-rose-500/5 dark:bg-rose-500/10'
                          : ''
                      }`}
                    >
                      <td className="px-2.5 py-2.5 text-center">{idx + 1}</td>
                      <td className="px-2.5 py-2.5 text-right font-bold whitespace-nowrap">
                        <span className="inline-flex items-center gap-2">
                          <TeamCrest team={row.team} size="xs" />
                          <span>{row.team}</span>
                          {isRelegation && (
                            <span className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                              هبوط
                            </span>
                          )}
                        </span>
                      </td>
                      <td className="px-2 py-2.5 text-center">{row.played}</td>
                      <td className="px-2 py-2.5 text-center">{row.won}</td>
                      <td className="px-2 py-2.5 text-center">{row.drawn}</td>
                      <td className="px-2 py-2.5 text-center">{row.lost}</td>
                      <td className="px-2 py-2.5 text-center" dir="ltr">
                        {diff > 0 ? `+${diff}` : diff}
                      </td>
                      <td className="px-2.5 py-2.5 text-center font-extrabold">{row.pts}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
            بعد الجولة 15 · الهلال لديه مباراة مؤجلة أقل من النصر · المراكز الثلاثة الأخيرة في منطقة الهبوط.
          </p>
        </div>
      )}

      {tab === 'asia' && (
        <div>
          <div className="overflow-x-auto rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5">
            <table className="w-full border-collapse text-xs sm:text-sm tabular-nums">
              <thead>
                <tr className="border-b border-[#d4af37]/20 text-[#4a5b8f] dark:text-[#9fb0e0]">
                  <th className="px-3 py-3 text-center font-semibold w-14">#</th>
                  <th className="px-3 py-3 text-right font-semibold">الفريق (القسم الغربي)</th>
                  <th className="px-3 py-3 text-center font-semibold w-24">نقاط</th>
                </tr>
              </thead>
              <tbody>
                {ASIA_TABLE.map((row, idx) => {
                  const isHilal = row.team === 'الهلال';
                  const isQualified = idx < 8;

                  return (
                    <tr
                      key={row.team}
                      className={`border-b border-[#d4af37]/15 last:border-b-0 ${
                        isHilal
                          ? 'bg-[#1d4fd8]/15 dark:bg-[#1d4fd8]/35 font-extrabold text-[#9a7312] dark:text-[#f3dc8a]'
                          : isQualified
                          ? 'bg-[#d4af37]/5'
                          : ''
                      }`}
                    >
                      <td className="px-3 py-2.5 text-center">{idx + 1}</td>
                      <td className="px-3 py-2.5 text-right font-bold whitespace-nowrap">
                        <span className="inline-flex items-center gap-2">
                          <TeamCrest team={row.team} size="xs" />
                          <span>{row.team}</span>
                          {idx === 7 && (
                            <span className="text-[11px] font-medium text-[#9a7312] dark:text-[#f3dc8a]">
                              حد التأهل
                            </span>
                          )}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-center font-extrabold">{row.pts}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
            بعد 6 جولات من 8 · الثمانية الأوائل يتأهلون مباشرة إلى دور الـ16.
          </p>
        </div>
      )}

      {tab === 'cup' && (
        <div>
          <div className="space-y-2.5">
            {CUP_STEPS.map((step) => (
              <div
                key={step.round}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 px-4 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                      step.status === 'done'
                        ? 'bg-[#d4af37] text-[#0a1a4a]'
                        : step.status === 'now'
                        ? 'bg-[#1d4fd8] text-white'
                        : 'bg-slate-200/80 dark:bg-white/10 text-[#4a5b8f] dark:text-[#9fb0e0]'
                    }`}
                  >
                    {step.status === 'done' ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <div className="font-bold text-sm">{step.round}</div>
                    <div className="text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">{step.detail}</div>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#9a7312] dark:text-[#f3dc8a]">
                  {step.status === 'done' ? 'مكتمل' : step.status === 'now' ? 'المقبل' : 'قادم'}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">الهلال حامل لقب النسخة الماضية.</p>
        </div>
      )}

      {tab === 'scorers' && <ScorersView />}
    </div>
  );
};
