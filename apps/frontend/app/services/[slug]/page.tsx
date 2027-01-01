import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft, FiCheckCircle, FiArrowDown } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import { getServiceBySlug, getServices } from '@/lib/api';
import { ServiceIcon } from '@/components/ServiceIcon';
import { GlassCard } from '@/components/GlassCard';
import { ContactSection } from '@/sections/ContactSection';
import { buildServiceJsonLd } from '@/lib/seo';

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: 'Service Not Found' };

  return {
    title: service.title,
    description: service.shortDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const jsonLd = buildServiceJsonLd(service.title, service.shortDescription, service.slug);

  return (
    <div className="pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative bg-[#020807] pb-20">
        <div
          aria-hidden="true"
          className="emerald-radial pointer-events-none absolute top-0 left-1/2 h-[420px] w-[780px] -translate-x-1/2 opacity-60"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-[#A5B8B1] transition hover:text-[#00D6A0]"
          >
            <FiArrowLeft className="h-4 w-4" />
            <span>Back to all services</span>
          </Link>

          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-3 rounded-full border border-[#00D6A0]/30 bg-[#041512]/80 px-4 py-1.5">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#00D6A0]">
                  SERVICE {service.order}
                </span>
              </div>
              <h1 className="font-display mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-[#A5B8B1]">
                {service.fullDescription}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#00D6A0] px-6 py-3 text-sm font-semibold text-[#020807] transition hover:bg-[#19e6b3]"
                >
                  <span>Get a Quote</span>
                  <FiArrowDown className="h-4 w-4" />
                </a>
                <a
                  href={`https://wa.me/916261478315?text=${encodeURIComponent(`Hello AstrumPropel! I would like to enquire about ${service.title}.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#00D6A0]/35 bg-[#041512] px-6 py-3 text-sm font-semibold text-white transition hover:border-[#00D6A0] hover:text-[#00D6A0]"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#00D6A0]" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#00D6A0]/35 bg-[#003F35]/60 text-[#00D6A0] shadow-[0_0_32px_rgba(0,214,160,0.2)]">
              <ServiceIcon iconKey={service.iconKey} className="h-7 w-7" />
            </div>
          </div>

          <div className="mt-10 glass-panel relative overflow-hidden rounded-[2rem] p-3">
            <div className="relative aspect-[16/9] max-h-[420px] w-full overflow-hidden rounded-[1.5rem] bg-[#041512]">
              <Image
                src={service.imageUrl || `/images/services/${service.slug}.${service.slug === '3d-printing' ? 'jpg' : 'webp'}`}
                alt={`${service.title} — AstrumPropel`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1100px"
                className="logo-dark object-cover object-center"
              />
              <Image
                src={service.imageUrl || `/images/services-light/${service.slug}.${service.slug === '3d-printing' ? 'jpg' : 'webp'}`}
                alt={`${service.title} — AstrumPropel`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1100px"
                className="logo-light object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#020807]/60 via-transparent to-transparent"
              />
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <GlassCard className="p-8" interactive={false}>
              <h2 className="font-display text-xl font-semibold text-white">Key Capabilities</h2>
              <ul className="mt-6 space-y-3.5">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-[#A5B8B1]">
                    <FiCheckCircle className="h-4 w-4 shrink-0 text-[#00D6A0]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard className="p-8" interactive={false}>
              <h2 className="font-display text-xl font-semibold text-white">
                Typical Deliverables
              </h2>
              <ul className="mt-6 space-y-3.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-[#A5B8B1]">
                    <FiCheckCircle className="h-4 w-4 shrink-0 text-[#00D6A0]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </div>
      </section>

      <ContactSection defaultService={service.title} />
    </div>
  );
}
