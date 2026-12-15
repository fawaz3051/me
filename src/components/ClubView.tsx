import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  BOOKINGS,
  CLUB_CARD,
  INJURIES,
  PAST_TRANSFERS,
  SEASON_STARS,
  SQUAD,
  TRANSFER_PLANS,
} from '../data/hilalData';

type ClubTab = 'transfers' | 'club' | 'squad' | 'absences';

export const ClubView: React.FC = () => {
  const [tab, setTab] = useState<ClubTab>('transfers');
  const [playerQuery, setPlayerQuery] = useState('');
  const [posFilter, setPosFilter] = useState<string>('الكل');

  const daysUntilWindow = Math.max(
    0,
    Math.ceil((new Date('2027-01-03T00:00:00+03:00').getTime() - Date.now()) / 864e5)
  );

  const tabs: { key: ClubTab; label: string }[] = [
    { key: 'transfers', label: 'الانتقالات' },
    { key: 'club', label: 'النادي' },
    { key: 'squad', label: 'اللاعبون' },
    { key: 'absences', label: 'الغيابات' },
  ];

  const positionOptions = ['الكل', ...SQUAD.map((g) => g.position)];

  const filteredSquad = useMemo(() => {
    const q = playerQuery.trim();
    return SQUAD.filter((group) => posFilter === 'الكل' || group.position === posFilter)
      .map((group) => ({
        ...group,
        players: group.players.filter(
          (p) => !q || p.name.includes(q) || String(p.number).includes(q)
        ),
      }))
      .filter((group) => group.players.length > 0);
  }, [playerQuery, posFilter]);

  const renderRows = (items: { label?: string; player?: string; detail: string }[]) => (
    <div className="space-y-2.5">
      {items.map((item) => {
        const title = item.label || item.player || '';
        return (
          <div
            key={`${title}-${item.detail}`}
            className="flex items-center justify-between gap-3 rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 px-4 py-3 text-sm"
          >
            <span className="font-bold">{title}</span>
            <span className="text-left text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">{item.detail}</span>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-4">
      <div
        role="tablist"
        aria-label="ملفات النادي"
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

      {tab === 'transfers' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-[#d4af37]/30 bg-gradient-to-br from-[#1d4fd8]/20 to-transparent dark:from-[#1d4fd8]/35 p-5 text-center">
            <p className="text-xs font-bold text-[#9a7312] dark:text-[#f3dc8a]">سوق الانتقالات الشتوي</p>
            <div className="mt-1 text-2xl font-extrabold tabular-nums">3 – 31 يناير 2027</div>
            <p className="mt-1.5 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
              {daysUntilWindow > 0 ? `يفتح بعد ${daysUntilWindow} يومًا` : 'السوق مفتوح'} · حسب لجنة
              الاحتراف في اتحاد القدم
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <section>
              <h2 className="mb-3 text-base font-extrabold">خطة الهلال المتوقعة</h2>
              {renderRows(TRANSFER_PLANS)}
              <p className="mt-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
                هذه تقارير صحفية (365Scores وغيرها) وليست قرارات رسمية، وتتغير باستمرار. لا توجد صفقة مؤكدة
                جديدة حتى 15 ديسمبر.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-base font-extrabold">آخر نافذة شتوية (يناير 2026)</h2>
              {renderRows(PAST_TRANSFERS)}
              <p className="mt-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
                المصادر: فوتموب والجزيرة. للاطلاع على الوضع الحالي للاعب بنزيمة وغيره راجع حسابات النادي.
              </p>
            </section>
          </div>
        </div>
      )}

      {tab === 'club' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <section>
            <h2 className="mb-3 text-base font-extrabold">بطاقة النادي</h2>
            {renderRows(CLUB_CARD)}
          </section>
          <section>
            <h2 className="mb-3 text-base font-extrabold">أبرز عناصر الموسم</h2>
            {renderRows(SEASON_STARS)}
            <p className="mt-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
              يُعلن تقرير الغيابات الرسمي عادةً قبل المباراة بيوم عبر النادي.
            </p>
          </section>
        </div>
      )}

      {tab === 'squad' && (
        <div className="space-y-4">
          {/* Player Search & Position Filter */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4a5b8f] dark:text-[#9fb0e0]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={playerQuery}
                onChange={(e) => setPlayerQuery(e.target.value)}
                placeholder="ابحث باسم اللاعب أو رقمه..."
                aria-label="ابحث باسم اللاعب أو رقمه"
                className="min-h-[44px] w-full rounded-2xl border border-[#d4af37]/25 bg-white/95 dark:bg-white/5 pr-10 pl-10 text-sm text-[#0b1b4d] dark:text-[#f4f6ff] placeholder:text-[#4a5b8f]/70 dark:placeholder:text-[#9fb0e0]/60 focus:outline-none focus:border-[#d4af37]"
              />
              {playerQuery && (
                <button
                  type="button"
                  onClick={() => setPlayerQuery('')}
                  aria-label="مسح البحث"
                  className="absolute left-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg text-[#4a5b8f] dark:text-[#9fb0e0] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {positionOptions.map((pos) => {
                const active = posFilter === pos;
                return (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => setPosFilter(pos)}
                    className={`min-h-[44px] rounded-2xl px-3.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#1d4fd8] text-white'
                        : 'border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 text-[#4a5b8f] dark:text-[#9fb0e0]'
                    }`}
                  >
                    {pos}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredSquad.length === 0 ? (
            <p className="rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 p-6 text-center text-sm text-[#4a5b8f] dark:text-[#9fb0e0]">
              لا يوجد لاعب مطابق لبحثك.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {filteredSquad.map((group) => (
                <section key={group.position}>
                  <h2 className="mb-3 text-base font-extrabold">{group.position}</h2>
                  <div className="space-y-2">
                    {group.players.map((p) => (
                      <div
                        key={p.name}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-[#d4af37]/25 bg-white/90 dark:bg-white/5 px-4 py-3 text-sm"
                      >
                        <span className="font-bold">
                          {p.name}
                          {p.injured && (
                            <span className="mr-2 text-xs font-semibold text-rose-600 dark:text-rose-400">
                              · مصاب
                            </span>
                          )}
                        </span>
                        <span className="text-xs font-bold text-[#9a7312] dark:text-[#f3dc8a] tabular-nums">
                          {p.number ? `#${p.number}` : '—'}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          <p className="text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
            القائمة من مصادر صحفية وقد لا تشمل لاعبي الفئات السنية أو آخر التغييرات.
          </p>
        </div>
      )}

      {tab === 'absences' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <section>
            <h2 className="mb-3 text-base font-extrabold">المصابون</h2>
            {renderRows(INJURIES)}
            <p className="mt-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
              آخر بيانات طبية رسمية. وحسب طبيب النادي في 15 نوفمبر تعافى نيفيز ومارتينيلي واليامي وسالم
              الدوسري. يُعلن النادي الغيابات عادة قبل المباراة بيوم.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-base font-extrabold">الإنذارات · روشن 2026-27</h2>
            {renderRows(BOOKINGS)}
            <p className="mt-2 text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
              إجمالي إنذارات الهلال 19، وهو الأقل بين أندية الدوري. لا بطاقات حمراء ظاهرة في الإحصاءات
              المنشورة. الإيقاف التلقائي عند 4 إنذارات، والأقرب تمبكتي وكنو وسامرفيل بإنذارين.
            </p>
          </section>
        </div>
      )}
    </div>
  );
};
