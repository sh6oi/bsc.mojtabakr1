import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Moon, Share2, Sun } from 'lucide-react';
import { HUB_LINKS, PROFILE_INFO } from './data/links';
import { ProfilePortrait } from './components/ProfilePortrait';
import { LinkCard } from './components/LinkCard';
import { ShareSheet } from './components/ShareSheet';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const copyToClipboard = useCallback(
    async (text: string, label: string) => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
        showToast(`تم نسخ ${label}`);
      } catch {
        showToast('تعذر النسخ تلقائياً');
      }
    },
    [showToast]
  );

  return (
    <div className="relative min-h-[100dvh] bg-[#FAFAFA] text-[#0B0B0D] dark:bg-[#0A0A0C] dark:text-white bg-subtle-grid transition-colors duration-200 flex flex-col">
      {/* Top Yellow Accent Bar */}
      <div aria-hidden="true" className="h-1.5 w-full bg-[#FFD800]" />

      {/* Minimal Utility Header (keeps sticky height compact and clean) */}
      <header className="sticky top-0 z-30 h-14 border-b border-[#0B0B0D]/8 dark:border-white/8 bg-[#FAFAFA]/85 dark:bg-[#0A0A0C]/85 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <span className="font-display text-sm font-extrabold tracking-tight text-[#0B0B0D] dark:text-white whitespace-nowrap shrink-0">
            {PROFILE_INFO.name}
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'}
              title={isDark ? 'الوضع الفاتح' : 'الوضع الداكن'}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0B0B0D]/12 bg-white text-[#0B0B0D] hover:border-[#0B0B0D] dark:border-white/14 dark:bg-[#141417] dark:text-[#FFD800] dark:hover:border-[#FFD800] transition-colors active:scale-95"
            >
              {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </button>

            <button
              type="button"
              onClick={() => setIsShareOpen(true)}
              className="flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B0B0D] px-3.5 text-xs font-bold text-white hover:bg-[#1C1C21] dark:bg-[#FFD800] dark:text-[#0B0B0D] dark:hover:bg-[#FFE133] transition-colors active:scale-95 whitespace-nowrap shrink-0"
            >
              <Share2 className="h-4 w-4" strokeWidth={2.2} />
              <span>مشاركة</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area: Mobile-first single column, Desktop editorial 2-column split */}
      <main className="mx-auto flex w-full max-w-md lg:max-w-5xl flex-1 flex-col justify-center px-4 sm:px-6 py-6 sm:py-8 lg:py-12">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Portrait Column (Top on Mobile, Right side in RTL Desktop) */}
          <section className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[340px] sm:max-w-[380px] lg:max-w-none">
              <ProfilePortrait />
            </div>

            {/* Mobile Identity Lockup (Directly below portrait on mobile & tablet) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-center lg:hidden"
            >
              <h1 className="font-display text-[28px] sm:text-[32px] font-black leading-tight tracking-tight text-[#0B0B0D] dark:text-white [text-wrap:balance]">
                {PROFILE_INFO.name}
              </h1>
              <div className="mx-auto mt-2.5 flex items-center justify-center gap-2.5">
                <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-[#FFD800]" />
                <p className="text-[15px] font-medium text-[#0B0B0D]/70 dark:text-white/75">
                  {PROFILE_INFO.tagline}
                </p>
                <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-[#FFD800]" />
              </div>
            </motion.div>
          </section>

          {/* Links Column (Below identity on Mobile, Left side in RTL Desktop) */}
          <section className="lg:col-span-7 flex flex-col">
            {/* Desktop Identity Lockup */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block mb-7 text-right"
            >
              <h1 className="font-display text-4xl xl:text-[42px] font-black leading-tight tracking-tight text-[#0B0B0D] dark:text-white [text-wrap:balance]">
                {PROFILE_INFO.name}
              </h1>
              <div className="mt-3 flex items-center gap-3">
                <span aria-hidden="true" className="h-1 w-10 rounded-full bg-[#FFD800]" />
                <p className="text-lg font-medium text-[#0B0B0D]/70 dark:text-white/75">
                  {PROFILE_INFO.tagline}
                </p>
              </div>
            </motion.div>

            {/* Primary Navigation Links Stack */}
            <nav aria-label="الروابط الرئيسية" className="flex flex-col gap-3.5">
              {HUB_LINKS.map((item, idx) => (
                <LinkCard
                  key={item.id}
                  item={item}
                  index={idx}
                  onCopy={copyToClipboard}
                />
              ))}
            </nav>

            {/* Quiet Footer Note */}
            <footer className="mt-8 pt-5 border-t border-[#0B0B0D]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#0B0B0D]/55 dark:text-white/50">
              <span>{PROFILE_INFO.name}</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <button
                type="button"
                onClick={() => copyToClipboard(window.location.href, 'رابط الصفحة')}
                className="font-medium text-[#0B0B0D]/75 hover:text-[#0B0B0D] dark:text-[#FFD800]/90 dark:hover:text-[#FFD800] underline-offset-4 hover:underline transition-colors min-h-[36px] flex items-center"
              >
                نسخ رابط هذه الصفحة
              </button>
            </footer>
          </section>
        </div>
      </main>

      {/* Share Sheet */}
      <ShareSheet
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        onCopy={copyToClipboard}
      />

      {/* Clipboard Feedback Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 rounded-xl bg-[#0B0B0D] px-4 py-2.5 text-xs font-bold text-white shadow-xl border border-[#FFD800]/35 dark:bg-[#FFD800] dark:text-[#0B0B0D] dark:border-[#0B0B0D]/15 whitespace-nowrap"
          >
            <Check className="h-4 w-4 text-[#FFD800] dark:text-[#0B0B0D]" strokeWidth={2.6} />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
