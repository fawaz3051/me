import React, { useState } from 'react';

interface TeamCrestProps {
  team: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

const TEAM_LOGO_IDS: Record<string, number> = {
  الهلال: 2529,
  النصر: 101918,
  القادسية: 101919,
  الأهلي: 2530,
  الاتحاد: 8577,
  نيوم: 1699505,
  الاتفاق: 101915,
  الشباب: 101916,
  الخلود: 1523706,
  الدرعية: 1787233,
  الخليج: 550433,
  الفيحاء: 582749,
  الفيصلي: 205687,
  الحزم: 101911,
  الرياض: 582739,
  التعاون: 205686,
  الفتح: 177356,
  أبها: 150414,
  العين: 102117,
  استقلال: 101614,
  الاستقلال: 101614,
  الوصل: 102111,
  'شباب الأهلي': 102119,
  الشمال: 101904,
  نفيتشي: 102145,
  'القوة الجوية': 101656,
  السد: 101895,
  باختاكور: 102141,
  تراكتور: 176352,
  الغرافة: 101897,
  'شنغهاي بورت': 198616,
  'كونج آن هانوي': 614354,
  جوهور: 165228,
  راتشابوري: 421346,
  كاشيما: 4397,
  'نيوكاسل جيتس': 6454,
};

const SIZE_CLASSES: Record<NonNullable<TeamCrestProps['size']>, string> = {
  xs: 'h-6 w-6 p-0.5 rounded-lg',
  sm: 'h-8 w-8 p-1 rounded-xl',
  md: 'h-11 w-11 p-1.5 rounded-2xl',
  lg: 'h-14 w-14 sm:h-16 sm:w-16 p-2 rounded-2xl',
};

export const TeamCrest: React.FC<TeamCrestProps> = ({ team, size = 'md' }) => {
  const [failed, setFailed] = useState(false);
  const logoId = TEAM_LOGO_IDS[team];
  const sizeCls = SIZE_CLASSES[size];
  const letter = team.replace(/^ال/, '')[0] || team[0] || 'ن';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border border-[#d4af37]/30 bg-white/95 shadow-xs ${sizeCls}`}
    >
      {logoId && !failed ? (
        <img
          src={`/logos/${logoId}.png`}
          alt={`شعار ${team}`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="text-xs font-extrabold text-[#0a1a4a]" aria-hidden="true">
          {letter}
        </span>
      )}
    </span>
  );
};
