import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { User } from 'lucide-react';
import { PROFILE_INFO } from '../data/links';

export function ProfilePortrait() {
  const [imageError, setImageError] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 220,
    damping: 26,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      className="relative w-full mx-auto will-change-transform"
    >
      {/* Subtle architectural offset frame in black/yellow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-[30px] border border-[#0B0B0D]/10 dark:border-[#FFD800]/20"
      />

      <div className="relative overflow-hidden rounded-[24px] bg-[#FFD800] border-2 border-[#0B0B0D] dark:border-[#FFD800] shadow-[0_18px_40px_-20px_rgba(11,11,13,0.35)] dark:shadow-[0_20px_48px_-20px_rgba(255,216,0,0.22)] aspect-[4/3.8] lg:aspect-[3/4]">
        {!imageError ? (
          <img
            src={PROFILE_INFO.portraitSrc}
            alt={PROFILE_INFO.portraitAlt}
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-[50%_42%] lg:object-[50%_60%] select-none transition-transform duration-500 ease-out hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#FFD800] text-[#0B0B0D] p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0B0B0D] text-[#FFD800]">
              <User className="h-8 w-8" />
            </div>
            <p className="font-display text-lg font-bold">{PROFILE_INFO.name}</p>
          </div>
        )}

        {/* Crisp bottom contrast vignette strictly on the lower edge for visual grounding */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0B0D]/22 via-transparent to-transparent"
        />
      </div>
    </motion.div>
  );
}
