'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';

/* 1. Growing Card — gently expands into view and lifts on hover */
export function GrowingCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0.65, scale: 0.93 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.025, y: -3 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* 2. Shrinking Headline — large headline subtly scales down on scroll */
export function ShrinkingHeadline({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [1.08, 1, 0.9]);
  const y = useTransform(scrollYProgress, [0, 1], [18, -14]);

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.h2 style={{ scale, y }} className={`origin-left will-change-transform ${className}`}>
        {children}
      </motion.h2>
    </div>
  );
}

/* 3. Drawn Underline — smooth emerald stroke drawn left-to-right */
export function DrawnUnderline({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span>{children}</span>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-0 -bottom-1 left-0 h-[3px] origin-left rounded-full bg-[#00D6A0]"
      />
    </span>
  );
}

/* 4. Button to Tick — morphs cleanly into a confirmed checkmark */
export function ButtonToTick({
  label,
  doneLabel = 'Confirmed',
  onAction,
  className = '',
}: {
  label: string;
  doneLabel?: string;
  onAction?: () => void | Promise<void>;
  className?: string;
}) {
  const [done, setDone] = useState(false);

  const handleClick = async () => {
    if (done) {
      setDone(false);
      return;
    }
    if (onAction) await onAction();
    setDone(true);
    window.setTimeout(() => setDone(false), 2400);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileTap={{ scale: 0.96 }}
      layout
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
        done
          ? 'bg-[#007F6B] text-white'
          : 'bg-[#00D6A0] text-[#020807] hover:bg-[#19e6b3]'
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.span
            key="tick"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center gap-1.5"
          >
            <FiCheck className="h-4 w-4" />
            <span>{doneLabel}</span>
          </motion.span>
        ) : (
          <motion.span
            key="label"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

/* 5. Soft Shake — subtle tactile horizontal wobble */
export function SoftShake({
  trigger,
  children,
  className = '',
}: {
  trigger: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      key={trigger}
      animate={trigger > 0 ? { x: [0, -7, 7, -5, 5, -2, 0] } : undefined}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* 6. Tab Glide — silky sliding pill tabs with layoutId */
export function TabGlide<T extends string>({
  tabs,
  active,
  onChange,
  layoutGroup = 'tab-glide',
}: {
  tabs: readonly T[];
  active: T;
  onChange: (tab: T) => void;
  layoutGroup?: string;
}) {
  return (
    <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#00D6A0]/25 bg-[#041512]/70 p-1">
      {tabs.map((tab) => {
        const isActive = tab === active;
        return (
          <button
            key={tab}
            type="button"
            onClick={() => onChange(tab)}
            className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              isActive ? 'text-[#020807]' : 'text-[#A5B8B1] hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutGroup}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[#00D6A0]"
              />
            )}
            <span className="relative z-10">{tab}</span>
          </button>
        );
      })}
    </div>
  );
}

/* 7. Floating Shapes — subtle drifting geometric emerald accents */
export function FloatingShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-10 -left-10 h-40 w-40 rounded-3xl border border-[#00D6A0]/20 bg-[#00D6A0]/5"
      />
      <motion.div
        animate={{ y: [0, 16, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-8 bottom-12 h-28 w-28 rounded-full border border-[#00D6A0]/25 bg-[#007F6B]/10"
      />
      <motion.div
        animate={{ x: [0, 12, 0], rotate: [45, 58, 45] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 right-1/4 h-16 w-16 rounded-2xl border border-[#00D6A0]/15 bg-[#00D6A0]/5"
      />
    </div>
  );
}
