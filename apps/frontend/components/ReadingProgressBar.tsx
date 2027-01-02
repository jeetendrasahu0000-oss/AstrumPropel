'use client';

import { useEffect, useState } from 'react';
import { FiBookOpen } from 'react-icons/fi';

interface ReadingProgressBarProps {
  readingTimeMinutes?: number;
}

export function ReadingProgressBar({ readingTimeMinutes = 5 }: ReadingProgressBarProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const article = document.querySelector('article');
      if (!article) {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
        setProgress(pct);
        setVisible(window.scrollY > 180 && pct < 99.5);
        return;
      }
      const rect = article.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight * 0.7);
      const passed = Math.max(0, -rect.top);
      const pct = Math.min(100, Math.max(0, (passed / total) * 100));
      setProgress(pct);
      setVisible(passed > 140);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const minsLeft = Math.max(1, Math.ceil(((100 - progress) / 100) * readingTimeMinutes));

  return (
    <>
      {/* Fixed Top Emerald Reading Progress Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[65] h-[3px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#00a87e] via-[#00D6A0] to-[#19e6b3] shadow-[0_0_14px_rgba(0,214,160,0.75)] transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>

      {/* Subtle Floating Bottom-Left Progress Pill */}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#00D6A0]/30 bg-[#041512]/90 px-3.5 py-2 text-[11px] font-medium text-white shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        <FiBookOpen className="h-3.5 w-3.5 text-[#00D6A0]" />
        <span className="font-mono font-semibold text-[#00D6A0]">{Math.round(progress)}%</span>
        <span className="text-[#A5B8B1]">
          {progress >= 99 ? 'Finished' : `· ${minsLeft} min left`}
        </span>
      </div>
    </>
  );
}
