import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-[#020807] px-5 pt-24 text-center">
      <p className="text-xs font-semibold tracking-[0.26em] text-[#00D6A0] uppercase">
        Error 404
      </p>
      <h1 className="font-display mt-4 text-4xl font-semibold text-white sm:text-6xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A5B8B1]">
        The page you are looking for may have moved, been unpublished, or does not exist.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-6 py-3 text-sm font-semibold text-[#020807] transition hover:bg-[#19e6b3]"
      >
        <FiArrowLeft className="h-4 w-4" />
        <span>Return to Home</span>
      </Link>
    </section>
  );
}
