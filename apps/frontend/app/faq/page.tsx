import type { Metadata } from 'next';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { FaqAccordion, FaqItem } from '@/components/FaqAccordion';
import { ContactSection } from '@/sections/ContactSection';

export const metadata: Metadata = {
  title: 'FAQ — Frequently Asked Questions',
  description:
    'Find clear answers about AstrumPropel IT solutions, AI development, robotics, PCB design, 3D printing, web & app development, pricing, and ongoing support.',
  alternates: { canonical: '/faq' },
};

const FAQS: FaqItem[] = [
  {
    category: 'Services',
    question: 'What services does AstrumPropel provide?',
    answer:
      'AstrumPropel delivers 9 core service categories: IT Solutions, Robotics & Automation, PCB & Electronics, Artificial Intelligence, Digital Marketing, 3D Printing, App Development, Web Development, and Business Support.',
  },
  {
    category: 'Services',
    question: 'Can you build both hardware and software for a single product?',
    answer:
      'Yes. We routinely combine custom multi-layer PCB design, embedded firmware, 3D-printed enclosures, cloud NestJS APIs, and responsive Next.js web or mobile dashboards under one unified engineering workflow.',
  },
  {
    category: 'Hardware & AI',
    question: 'Do you provide manufacturing-ready Gerber files and BOM for PCB projects?',
    answer:
      'Yes. Every PCB engagement includes schematics, verified Gerber manufacturing packages, drill files, a bill of materials (BOM), and design-for-manufacturing (DFM) notes.',
  },
  {
    category: 'Hardware & AI',
    question: 'How do you integrate AI into existing business systems?',
    answer:
      'We build practical AI capabilities—such as computer vision inspection, intelligent chatbots, and workflow automation—exposed through clean, secure REST APIs that plug directly into your current apps.',
  },
  {
    category: 'Process & Pricing',
    question: 'How does AstrumPropel manage a project from idea to launch?',
    answer:
      'We follow a transparent 6-step process: Discover, Strategize, Design, Develop, Deliver, and Support. Explore the full workflow on our How We Work page.',
  },
  {
    category: 'Process & Pricing',
    question: 'How can I request a quotation or estimate?',
    answer:
      'Submit your project requirements via our Contact form or click Get a Quote on any service page. You can also call us directly on +91 62614 78315 or +91 74151 45429.',
  },
  {
    category: 'Support',
    question: 'Where are AstrumPropel offices located?',
    answer:
      'We operate across Electronic City (Bengaluru), Bhawarkua (Indore), and Gaur City Mall, Noida (Delhi NCR), while supporting clients remotely worldwide.',
  },
  {
    category: 'Support',
    question: 'Do you offer post-launch maintenance and technical support?',
    answer:
      'Yes. After deployment, clients receive structured handover documentation and can submit requests through our Customer Portal (/portal) or ongoing support plans.',
  },
];

export default function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <div className="pt-[65px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="relative bg-[#020807] py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="emerald-radial pointer-events-none absolute top-0 left-1/2 h-[420px] w-[780px] -translate-x-1/2 opacity-55"
        />

        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#00D6A0] uppercase">
              Got Questions?
            </p>
            <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Frequently Asked <span className="text-emerald-glow">Questions.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-[#A5B8B1]">
              Clear answers about our engineering capabilities, process, hardware/software delivery,
              and ongoing support.
            </p>
          </div>

          <div className="mt-12">
            <FaqAccordion items={FAQS} />
          </div>

          <div className="glass-panel mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl p-6 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">
                Still have a specific question?
              </h2>
              <p className="mt-1 text-xs text-[#A5B8B1]">
                Talk directly with our engineering team or open a client ticket.
              </p>
            </div>
            <Link
              href="/portal"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#00D6A0] px-5 py-2.5 text-xs font-semibold text-[#020807] hover:bg-[#19e6b3]"
            >
              <span>Visit Client Portal</span>
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
