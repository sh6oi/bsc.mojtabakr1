import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Link2, Share2, X } from 'lucide-react';
import { HUB_LINKS, PROFILE_INFO } from '../data/links';

interface ShareSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onCopy: (url: string, label: string) => void;
}

export function ShareSheet({ isOpen, onClose, onCopy }: ShareSheetProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopyItem = (id: string, url: string, label: string) => {
    onCopy(url, label);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: PROFILE_INFO.name,
        text: `${PROFILE_INFO.name} — ${PROFILE_INFO.tagline}`,
        url: window.location.href,
      });
    } catch {
      // User dismissed native share dialog
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-sheet-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B0B0D]/60 backdrop-blur-sm"
          />

          {/* Mobile Bottom Sheet / Desktop Modal */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-t-3xl sm:rounded-3xl bg-white text-[#0B0B0D] dark:bg-[#141417] dark:text-white border-t sm:border border-[#0B0B0D]/15 dark:border-white/12 shadow-2xl"
          >
            {/* Mobile Drag Handle */}
            <div className="sm:hidden pt-3 pb-1">
              <div className="mx-auto h-1.5 w-10 rounded-full bg-[#0B0B0D]/15 dark:bg-white/20" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-[#0B0B0D]/8 dark:border-white/10">
              <div>
                <h3 id="share-sheet-title" className="font-display text-lg font-bold">
                  مشاركة الروابط
                </h3>
                <p className="text-xs text-[#0B0B0D]/60 dark:text-white/60">
                  {PROFILE_INFO.name}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق"
                className="flex h-11 w-11 items-center justify-center rounded-xl text-[#0B0B0D]/70 hover:bg-[#0B0B0D]/6 hover:text-[#0B0B0D] dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Primary Page Share Actions */}
            <div className="p-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopyItem('page', window.location.href, 'رابط الصفحة')}
                  className="flex flex-1 min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#FFD800] px-4 py-2.5 text-sm font-bold text-[#0B0B0D] hover:bg-[#F2CC00] active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  {copiedId === 'page' ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                      <span>تم نسخ رابط الصفحة</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="h-4 w-4" strokeWidth={2.2} />
                      <span>نسخ رابط الصفحة</span>
                    </>
                  )}
                </button>

                {canNativeShare && (
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0B0B0D] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1E1E24] dark:bg-white dark:text-[#0B0B0D] dark:hover:bg-white/90 active:scale-[0.98] transition-all whitespace-nowrap"
                  >
                    <Share2 className="h-4 w-4" strokeWidth={2.2} />
                    <span>مشاركة</span>
                  </button>
                )}
              </div>

              {/* Quick Copy List for Individual Links */}
              <div className="pt-2">
                <p className="mb-2 text-xs font-medium text-[#0B0B0D]/55 dark:text-white/55">
                  أو انسخ رابطاً محدداً مباشرة
                </p>
                <div className="divide-y divide-[#0B0B0D]/8 dark:divide-white/8 rounded-2xl border border-[#0B0B0D]/10 dark:border-white/10 overflow-hidden">
                  {HUB_LINKS.map((link) => {
                    const isCopied = copiedId === link.id;
                    return (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => handleCopyItem(link.id, link.url, link.title)}
                        className="flex w-full min-h-[52px] items-center justify-between gap-3 px-4 py-2.5 text-right hover:bg-[#0B0B0D]/4 dark:hover:bg-white/5 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold truncate">{link.title}</p>
                          <p className="text-[11px] text-[#0B0B0D]/50 dark:text-white/50 truncate" dir="ltr">
                            {link.domainLabel}
                          </p>
                        </div>
                        <span
                          className={[
                            'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors',
                            isCopied
                              ? 'bg-[#FFD800] text-[#0B0B0D]'
                              : 'bg-[#0B0B0D]/5 text-[#0B0B0D]/60 dark:bg-white/8 dark:text-white/60',
                          ].join(' ')}
                        >
                          {isCopied ? (
                            <Check className="h-4 w-4" strokeWidth={2.6} />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
