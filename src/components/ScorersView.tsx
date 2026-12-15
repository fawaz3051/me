import React, { useState } from 'react';
import { HILAL_SCORERS, SCORERS_BY_COMP } from '../data/hilalData';
import { TeamCrest } from './TeamCrest';

type ScorerTab = 'roshn' | 'asia' | 'cup' | 'hilal';

export const ScorersView: React.FC = () => {
  const [tab, setTab] = useState<ScorerTab>('roshn');

  const tabs: { key: ScorerTab; label: string }[] = [
    { key: 'roshn', label: 'روشن' },
    { key: 'asia', label: 'آسيا' },
    { key: 'cup', label: 'كأس الملك' },
    { key: 'hilal', label: 'الهلال' },
  ];

  const renderTable = (rows: typeof SCORERS_BY_COMP.roshn) => (
    <div className="overflow-x-auto rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5">
      <table className="w-full border-collapse text-xs sm:text-sm tabular-nums">
        <thead>
          <tr className="border-b border-[#d4af37]/20 text-[#4a5b8f] dark:text-[#9fb0e0]">
            <th className="px-3 py-3 text-center font-semibold w-12">#</th>
            <th className="px-3 py-3 text-right font-semibold">اللاعب</th>
            <th className="px-3 py-3 text-right font-semibold">الفريق</th>
            <th className="px-3 py-3 text-center font-semibold w-20">أهداف</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            const isHilal = row.team === 'الهلال';
            return (
              <tr
                key={`${row.player}-${row.team}`}
                className={`border-b border-[#d4af37]/15 last:border-b-0 ${
                  isHilal
                    ? 'bg-[#1d4fd8]/15 dark:bg-[#1d4fd8]/35 font-extrabold text-[#9a7312] dark:text-[#f3dc8a]'
                    : ''
                }`}
              >
                <td className="px-3 py-2.5 text-center">{idx + 1}</td>
                <td className="px-3 py-2.5 text-right font-bold whitespace-nowrap">{row.player}</td>
                <td className="px-3 py-2.5 text-right whitespace-nowrap">
                  <span className="inline-flex items-center gap-2">
                    <TeamCrest team={row.team} size="xs" />
                    <span>{row.team}</span>
                  </span>
                </td>
                <td className="px-3 py-2.5 text-center font-extrabold">{row.goals}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-4">
      <div
        role="tablist"
        aria-label="الهدافون حسب البطولة"
        className="flex gap-1.5 rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 p-1"
      >
        {tabs.map((item) => {
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.key)}
              className={`flex-1 min-h-[44px] rounded-xl px-2 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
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
          {renderTable(SCORERS_BY_COMP.roshn)}
          <p className="mt-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
            بعد الجولة 15 · جواو فيليكس يتصدر التمريرات الحاسمة.
          </p>
        </div>
      )}

      {tab === 'asia' && (
        <div>
          {renderTable(SCORERS_BY_COMP.asia)}
          <p className="mt-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
            دوري أبطال آسيا للنخبة 2026-27 · حتى 8 ديسمبر، أبرز 15 لاعبًا.
          </p>
        </div>
      )}

      {tab === 'cup' && (
        <div>
          {renderTable(SCORERS_BY_COMP.cup)}
          <p className="mt-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
            كأس الملك 2026-27: لم يصدر جدول هدافين رسمي حتى الآن، وهذا هدفا نيفيز في دور الـ32 أمام الرائد.
          </p>
        </div>
      )}

      {tab === 'hilal' && (
        <div>
          <div className="space-y-2.5">
            {HILAL_SCORERS.map((s) => (
              <div
                key={s.player}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 px-4 py-3 text-sm"
              >
                <span className="font-bold">{s.player}</span>
                <span className="text-xs text-[#4a5b8f] dark:text-[#9fb0e0] tabular-nums">{s.detail}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
            الأهداف المعروفة من الجداول المنشورة، وقد لا تشمل كل لاعبي الهلال في روشن.
          </p>
        </div>
      )}
    </div>
  );
};
