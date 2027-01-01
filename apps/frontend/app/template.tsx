'use client';

import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

/**
 * 10. Page Slide — subtle smooth vertical slide & fade on every public route change.
 * Skips /admin so the dashboard stays snappy and instant.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
