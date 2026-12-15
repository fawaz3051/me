import React, { useState } from 'react';
import { Check, Copy, Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  onToast: (msg: string) => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ onToast }) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [platformTab, setPlatformTab] = useState<'ios' | 'android'>(isIOS ? 'ios' : 'android');
  const [copied, setCopied] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handlePrimaryClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) {
        onToast('تم تثبيت تطبيق الزعيم على جهازك بنجاح.');
      }
      return;
    }
    setPlatformTab(isIOS ? 'ios' : 'android');
    setShowGuide(true);
  };

  const handleCopyLink = async () => {
    const url = window.location.origin;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      onToast('تم نسخ رابط التطبيق. افتحه في Safari أو Chrome للتثبيت.');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onToast(url);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handlePrimaryClick}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-br from-[#f3dc8a] to-[#d4af37] px-3.5 py-2 text-xs font-bold text-[#0a1a4a] shadow-sm transition-transform active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{isInstallable ? 'تثبيت التطبيق' : 'تنزيل على الجوال'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl border border-[#d4af37]/30 bg-white dark:bg-[#081233] p-5 pb-7 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-white/20 sm:hidden" />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f3dc8a] to-[#d4af37] text-[#0a1a4a]">
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="pwa-install-title" className="text-base font-extrabold text-[#0b1b4d] dark:text-[#f4f6ff]">
                    تثبيت «الزعيم» على الجوال
                  </h2>
                  <p className="text-xs text-[#4a5b8f] dark:text-[#9fb0e0]">
                    يعمل كتطبيق مستقل على الشاشة الرئيسية وبدون إنترنت
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="إغلاق"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#4a5b8f] hover:bg-slate-100 dark:text-[#9fb0e0] dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl border border-[#d4af37]/25 bg-slate-100/80 dark:bg-white/5 p-1">
              <button
                type="button"
                onClick={() => setPlatformTab('ios')}
                className={`min-h-[40px] rounded-lg px-3 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  platformTab === 'ios'
                    ? 'bg-gradient-to-br from-[#f3dc8a] to-[#d4af37] text-[#0a1a4a]'
                    : 'text-[#4a5b8f] dark:text-[#9fb0e0]'
                }`}
              >
                آيفون (Safari)
              </button>
              <button
                type="button"
                onClick={() => setPlatformTab('android')}
                className={`min-h-[40px] rounded-lg px-3 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  platformTab === 'android'
                    ? 'bg-gradient-to-br from-[#f3dc8a] to-[#d4af37] text-[#0a1a4a]'
                    : 'text-[#4a5b8f] dark:text-[#9fb0e0]'
                }`}
              >
                أندرويد (Chrome)
              </button>
            </div>

            {platformTab === 'ios' ? (
              <ol className="mt-4 space-y-3 text-sm text-[#0b1b4d] dark:text-[#f4f6ff]">
                <li className="flex items-start gap-3 rounded-2xl border border-[#d4af37]/20 bg-slate-50 dark:bg-white/5 p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#d4af37]/20 text-xs font-extrabold text-[#a8821a] dark:text-[#f3dc8a] tabular-nums">
                    1
                  </span>
                  <div className="leading-relaxed">
                    افتح رابط التطبيق في متصفح <strong>Safari</strong> على الآيفون (وليس داخل تطبيق آخر).
                  </div>
                </li>
                <li className="flex items-start gap-3 rounded-2xl border border-[#d4af37]/20 bg-slate-50 dark:bg-white/5 p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#d4af37]/20 text-xs font-extrabold text-[#a8821a] dark:text-[#f3dc8a] tabular-nums">
                    2
                  </span>
                  <div className="leading-relaxed">
                    اضغط على زر <strong>المشاركة</strong>{' '}
                    <Share className="inline h-4 w-4 text-[#a8821a] dark:text-[#f3dc8a]" aria-hidden="true" /> في
                    الشريط السفلي للمتصفح.
                  </div>
                </li>
                <li className="flex items-start gap-3 rounded-2xl border border-[#d4af37]/20 bg-slate-50 dark:bg-white/5 p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#d4af37]/20 text-xs font-extrabold text-[#a8821a] dark:text-[#f3dc8a] tabular-nums">
                    3
                  </span>
                  <div className="leading-relaxed">
                    مرّر للأسفل واختر <strong>«إضافة إلى الشاشة الرئيسية»</strong> ثم اضغط <strong>«إضافة»</strong>.
                  </div>
                </li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-3 text-sm text-[#0b1b4d] dark:text-[#f4f6ff]">
                <li className="flex items-start gap-3 rounded-2xl border border-[#d4af37]/20 bg-slate-50 dark:bg-white/5 p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#d4af37]/20 text-xs font-extrabold text-[#a8821a] dark:text-[#f3dc8a] tabular-nums">
                    1
                  </span>
                  <div className="leading-relaxed">
                    افتح رابط التطبيق في متصفح <strong>Google Chrome</strong> على جهاز الأندرويد.
                  </div>
                </li>
                <li className="flex items-start gap-3 rounded-2xl border border-[#d4af37]/20 bg-slate-50 dark:bg-white/5 p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#d4af37]/20 text-xs font-extrabold text-[#a8821a] dark:text-[#f3dc8a] tabular-nums">
                    2
                  </span>
                  <div className="leading-relaxed">
                    اضغط على قائمة <strong>النقاط الثلاث (⋮)</strong> في أعلى الزاوية.
                  </div>
                </li>
                <li className="flex items-start gap-3 rounded-2xl border border-[#d4af37]/20 bg-slate-50 dark:bg-white/5 p-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#d4af37]/20 text-xs font-extrabold text-[#a8821a] dark:text-[#f3dc8a] tabular-nums">
                    3
                  </span>
                  <div className="leading-relaxed">
                    اختر <strong>«تثبيت التطبيق»</strong> أو <strong>«الإضافة إلى الشاشة الرئيسية»</strong> وسيظهر في
                    شاشة جوالك مباشرة.
                  </div>
                </li>
              </ol>
            )}

            {isAndroid && isInstallable && (
              <button
                type="button"
                onClick={async () => {
                  const ok = await install();
                  if (ok) {
                    setShowGuide(false);
                    onToast('تم تثبيت التطبيق بنجاح.');
                  }
                }}
                className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#f3dc8a] to-[#d4af37] px-4 py-2.5 text-sm font-extrabold text-[#0a1a4a] cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                تثبيت الآن بنقرة واحدة
              </button>
            )}

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#d4af37]/30 bg-slate-100 dark:bg-white/5 px-4 py-2 text-xs font-bold text-[#0b1b4d] dark:text-[#f3dc8a] hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'تم نسخ الرابط' : 'نسخ رابط التطبيق لفتحه في المتصفح'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
