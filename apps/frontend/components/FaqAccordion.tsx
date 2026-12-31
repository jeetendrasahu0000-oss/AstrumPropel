'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

const FAQ_CATEGORIES = ['All', 'Services', 'Process & Pricing', 'Hardware & AI', 'Support'] as const;

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered =
    activeCategory === 'All' ? items : items.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Category Filter Pills */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {FAQ_CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setOpenIndex(0);
              }}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                active
                  ? 'border-[#00D6A0] bg-[#00D6A0] text-[#020807] shadow-[0_0_20px_rgba(0,214,160,0.28)]'
                  : 'border-[#00D6A0]/20 bg-[#041512]/70 text-[#A5B8B1] hover:border-[#00D6A0]/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Smooth Accordion Dropdown List */}
      <div className="space-y-3.5">
        {filtered.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className={`glass-panel overflow-hidden rounded-2xl border transition-colors ${
                isOpen ? 'border-[#00D6A0]/45 bg-[#041512]/90' : 'border-[#00D6A0]/15'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[#00D6A0] uppercase">
                    {item.category}
                  </span>
                  <h2 className="font-display mt-1 text-base font-semibold text-white sm:text-lg">
                    {item.question}
                  </h2>
                </div>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.22 }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00D6A0]/25 bg-[#020807]/80 text-[#00D6A0]"
                >
                  <FiChevronDown className="h-4 w-4" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-white/10 px-6 py-5 text-sm leading-relaxed text-[#A5B8B1]">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
