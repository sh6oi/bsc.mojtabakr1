import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpLeft, BookOpenText, Check, Copy, Gamepad2, Scan } from 'lucide-react';
import { HubLinkItem, LinkIconKey } from '../data/links';

interface LinkCardProps {
  item: HubLinkItem;
  index: number;
  onCopy: (url: string, title: string) => void;
}

function LinkBrandIcon({ icon, className }: { icon: LinkIconKey; className?: string }) {
  switch (icon) {
    case 'game':
      return <Gamepad2 className={className} strokeWidth={2.1} aria-hidden="true" />;
    case 'positions':
      return <Scan className={className} strokeWidth={2.1} aria-hidden="true" />;
    case 'articles':
      return <BookOpenText className={className} strokeWidth={2.1} aria-hidden="true" />;
    case 'youtube':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.54 12 3.54 12 3.54s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
        </svg>
      );
    case 'telegram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M21.93 4.37c.27-1.15-.44-1.6-1.18-1.32L2.88 9.95c-1.22.49-1.2 1.18-.22 1.48l4.57 1.43 10.62-6.7c.5-.31.96-.14.58.2l-8.6 7.77-.33 4.74c.48 0 .7-.22.97-.48l2.33-2.26 4.84 3.57c.89.49 1.53.24 1.75-.82l2.54-13.51Z" />
        </svg>
      );
  }
}

export function LinkCard({ item, index, onCopy }: LinkCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onCopy(item.url, item.title);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const isFeatured = Boolean(item.featured);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: 0.08 + index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative flex items-stretch"
    >
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className={[
          'relative flex w-full items-center gap-3.5 rounded-2xl p-4 pl-16 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
          'min-h-[78px] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FFD800]',
          isFeatured
            ? 'bg-[#0B0B0D] text-white border border-[#0B0B0D] shadow-[0_14px_30px_-14px_rgba(11,11,13,0.55)] hover:-translate-y-0.5 hover:bg-[#141418] dark:bg-[#FFD800] dark:text-[#0B0B0D] dark:border-[#FFD800] dark:shadow-[0_14px_32px_-14px_rgba(255,216,0,0.35)] dark:hover:bg-[#FFE133]'
            : 'bg-white text-[#0B0B0D] border border-[#0B0B0D]/12 shadow-[0_4px_14px_-8px_rgba(11,11,13,0.12)] hover:-translate-y-0.5 hover:border-[#0B0B0D] hover:shadow-[0_12px_24px_-12px_rgba(11,11,13,0.2)] dark:bg-[#141417] dark:text-white dark:border-white/12 dark:hover:border-[#FFD800] dark:hover:bg-[#1A1A1F]',
        ].join(' ')}
      >
        {/* Icon container */}
        <div
          className={[
            'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-200',
            isFeatured
              ? 'bg-[#FFD800] text-[#0B0B0D] dark:bg-[#0B0B0D] dark:text-[#FFD800]'
              : 'bg-[#F4F4F5] text-[#0B0B0D] group-hover:bg-[#FFD800] group-hover:text-[#0B0B0D] dark:bg-white/8 dark:text-[#FFD800] dark:group-hover:bg-[#FFD800] dark:group-hover:text-[#0B0B0D]',
          ].join(' ')}
        >
          <LinkBrandIcon icon={item.icon} className="h-5 w-5" />
        </div>

        {/* Text stack */}
        <div className="min-w-0 flex-1 text-right">
          <div className="flex items-center gap-2">
            <span
              className={[
                'font-mono text-[11px] font-semibold tabular-nums',
                isFeatured
                  ? 'text-[#FFD800] dark:text-[#0B0B0D]/70'
                  : 'text-[#0B0B0D]/40 dark:text-white/40',
              ].join(' ')}
            >
              {item.orderLabel}
            </span>
            <h2 className="font-display text-[17px] font-bold leading-snug tracking-tight truncate">
              {item.title}
            </h2>
          </div>

          <p
            className={[
              'mt-0.5 text-[13px] leading-relaxed line-clamp-1',
              isFeatured
                ? 'text-white/75 dark:text-[#0B0B0D]/80'
                : 'text-[#0B0B0D]/60 dark:text-white/60',
            ].join(' ')}
          >
            {item.subtitle}
          </p>
        </div>

        {/* Directional open affordance */}
        <div
          aria-hidden="true"
          className={[
            'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5',
            isFeatured
              ? 'text-[#FFD800] dark:text-[#0B0B0D]'
              : 'text-[#0B0B0D]/45 group-hover:text-[#0B0B0D] dark:text-white/45 dark:group-hover:text-[#FFD800]',
          ].join(' ')}
        >
          <ArrowUpLeft className="h-5 w-5" strokeWidth={2.2} />
        </div>
      </a>

      {/* Quick copy link action (valid sibling button, >= 44px touch target) */}
      <button
        type="button"
        onClick={handleCopyClick}
        aria-label={`نسخ رابط ${item.title}`}
        title="نسخ الرابط"
        className={[
          'absolute left-2 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD800]',
          isFeatured
            ? 'text-white/65 hover:bg-white/10 hover:text-[#FFD800] dark:text-[#0B0B0D]/70 dark:hover:bg-[#0B0B0D]/10 dark:hover:text-[#0B0B0D]'
            : 'text-[#0B0B0D]/45 hover:bg-[#0B0B0D]/6 hover:text-[#0B0B0D] dark:text-white/45 dark:hover:bg-white/10 dark:hover:text-[#FFD800]',
        ].join(' ')}
      >
        {copied ? (
          <Check
            className={isFeatured ? 'h-4 w-4 text-[#FFD800] dark:text-[#0B0B0D]' : 'h-4 w-4 text-[#0B0B0D] dark:text-[#FFD800]'}
            strokeWidth={2.6}
          />
        ) : (
          <Copy className="h-4 w-4" strokeWidth={2} />
        )}
      </button>
    </motion.div>
  );
}
