import React, { useCallback, useEffect, useState } from 'react';
import { CalendarDays, Home, Moon, Newspaper, Shield, Sun, Target, Trophy } from 'lucide-react';
import { ClubView } from './components/ClubView';
import { AppRouteKey, HomeView } from './components/HomeView';
import { MatchesView } from './components/MatchesView';
import { NewsView } from './components/NewsView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { ScorersView } from './components/ScorersView';
import { TableView } from './components/TableView';
import { TeamCrest } from './components/TeamCrest';

const DESKTOP_NAV_ITEMS: {
  key: AppRouteKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: 'home', label: 'الرئيسية', icon: Home },
  { key: 'matches', label: 'المباريات', icon: CalendarDays },
  { key: 'table', label: 'الترتيب', icon: Trophy },
  { key: 'scorers', label: 'الهدافون', icon: Target },
  { key: 'club', label: 'النادي', icon: Shield },
  { key: 'news', label: 'الأخبار', icon: Newspaper },
];

const MOBILE_NAV_ITEMS: {
  key: Exclude<AppRouteKey, 'scorers'>;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: 'home', label: 'الرئيسية', icon: Home },
  { key: 'matches', label: 'المباريات', icon: CalendarDays },
  { key: 'table', label: 'الترتيب', icon: Trophy },
  { key: 'club', label: 'النادي', icon: Shield },
  { key: 'news', label: 'الأخبار', icon: Newspaper },
];

const ROUTE_TITLES: Record<AppRouteKey, string> = {
  home: 'الزعيم',
  matches: 'المباريات',
  table: 'الترتيب والهدافون',
  scorers: 'الهدافون',
  club: 'النادي',
  news: 'الأخبار',
};

const THEME_KEY = 'zt';

function getInitialNav(): AppRouteKey {
  const hash = window.location.hash.replace('#', '') as AppRouteKey;
  return DESKTOP_NAV_ITEMS.some((i) => i.key === hash) ? hash : 'home';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppRouteKey>(getInitialNav);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#050b1f' : '#f2f5fc');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    const onHash = () => setActiveTab(getInitialNav());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 5500);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  const navigateTo = useCallback((key: AppRouteKey) => {
    setActiveTab(key);
    window.location.hash = key;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen pb-[calc(82px+env(safe-area-inset-bottom,0px))] md:pb-12">
      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#d4af37]/20 bg-[#f2f5fc]/90 dark:bg-[#050b1f]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
          {/* Mobile Brand / Active Screen Title */}
          <div className="flex md:hidden items-center gap-2.5 min-w-0">
            <TeamCrest team="الهلال" size="sm" />
            <span className="text-base font-extrabold tracking-tight truncate">
              {ROUTE_TITLES[activeTab]}
            </span>
          </div>

          {/* Desktop Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="hidden md:flex items-center gap-2.5 shrink-0 cursor-pointer"
          >
            <TeamCrest team="الهلال" size="sm" />
            <span className="text-lg font-extrabold tracking-tight whitespace-nowrap">الزعيم</span>
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="التنقل الرئيسي" className="hidden md:flex items-center gap-6 text-sm font-bold">
            {DESKTOP_NAV_ITEMS.map((item) => {
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => navigateTo(item.key)}
                  className={`py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#9a7312] dark:text-[#f3dc8a] border-b-2 border-[#d4af37]'
                      : 'text-[#4a5b8f] dark:text-[#9fb0e0] hover:text-[#0b1b4d] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Actions Zone */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton onToast={showToast} />
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#d4af37]/25 bg-white/80 dark:bg-white/5 text-[#0b1b4d] dark:text-[#f4f6ff] hover:bg-[#d4af37]/15 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 pt-4 md:pt-6">
        <OfflineIndicator />

        {activeTab === 'home' && <HomeView onToast={showToast} onNavigate={navigateTo} />}
        {activeTab === 'matches' && <MatchesView onToast={showToast} />}
        {activeTab === 'table' && <TableView />}
        {activeTab === 'scorers' && <ScorersView />}
        {activeTab === 'club' && <ClubView />}
        {activeTab === 'news' && <NewsView onToast={showToast} />}

        <footer className="mt-10 border-t border-[#d4af37]/15 pt-5 text-center text-xs leading-relaxed text-[#4a5b8f] dark:text-[#9fb0e0]">
          <p>البيانات لقطة بتاريخ 15 ديسمبر 2026 من مصادر صحفية وقد تتغير المواعيد.</p>
          <p>تأكد من الموعد عبر حسابات النادي والرابطة ومنصة ثمانية.</p>
        </footer>
      </main>

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-x-4 bottom-[calc(84px+env(safe-area-inset-bottom,0px))] md:bottom-6 z-40 mx-auto max-w-md rounded-2xl border border-[#d4af37] bg-white/95 dark:bg-[#081233]/95 px-4 py-3 text-sm font-bold text-[#0b1b4d] dark:text-[#f4f6ff] shadow-xl backdrop-blur-md"
        >
          {toastMsg}
        </div>
      )}

      {/* Mobile Native 5-Tab Bottom Bar */}
      <nav
        aria-label="شريط التنقل السفلي"
        className="md:hidden fixed inset-x-0 bottom-0 z-30 border-t border-[#d4af37]/25 bg-[#f2f5fc]/95 dark:bg-[#050b1f]/95 backdrop-blur-md pb-safe"
      >
        <div className="mx-auto grid h-16 max-w-xl grid-cols-5 items-center px-1.5">
          {MOBILE_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              activeTab === item.key || (item.key === 'table' && activeTab === 'scorers');
            return (
              <button
                key={item.key}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => navigateTo(item.key)}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1 text-[11px] font-bold transition-colors active:scale-95 cursor-pointer ${
                  active
                    ? 'bg-[#1d4fd8]/15 dark:bg-[#1d4fd8]/35 text-[#9a7312] dark:text-[#f3dc8a]'
                    : 'text-[#4a5b8f] dark:text-[#9fb0e0]'
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="truncate max-w-full">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
