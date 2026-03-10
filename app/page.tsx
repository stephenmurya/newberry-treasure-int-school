import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { home, seo } from "@/lib/siteContent";
import SectionHeading from "@/components/SectionHeading";
import SchoolLevelCard from "@/components/SchoolLevelCard";
import ValueCard from "@/components/ValueCard";
import GalleryGrid from "@/components/GalleryGrid";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: `${seo.siteName} | Day School in Kubwa, Abuja`,
  description: seo.defaultDescription,
  keywords: seo.keywords,
};

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section className="relative bg-navy-dark overflow-hidden min-h-[560px] md:min-h-[640px] flex items-center">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={home.hero.heroImageUrl}
            alt={home.hero.heroImageAlt}
            fill
            priority
            unoptimized
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/90 via-navy-dark/60 to-navy-dark/20" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-xl">
            <span className="inline-block bg-teal/20 text-teal-light text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-5">
              Kubwa, Abuja · British/Nigerian Day School
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-5">
              {home.hero.headline}
            </h1>
            <p className="text-white/75 text-base md:text-lg leading-relaxed mb-8">
              {home.hero.subheadline}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={home.hero.primaryCta.href}
                className="px-7 py-3 bg-sand text-navy-dark font-semibold rounded-md hover:bg-sand/90 transition-colors text-sm md:text-base"
              >
                {home.hero.primaryCta.label}
              </Link>
              <Link
                href={home.hero.secondaryCta.href}
                className="px-7 py-3 bg-white/10 border border-white/30 text-white font-medium rounded-md hover:bg-white/20 transition-colors text-sm md:text-base"
              >
                {home.hero.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WELCOME ──────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                label="Welcome"
                heading={home.welcome.heading}
                align="left"
              />
              <div className="mt-6 space-y-4">
                {home.welcome.body.map((para, i) => (
                  <p key={i} className="text-brand-muted leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
              <Link
                href="/about"
                className="inline-block mt-8 text-teal font-semibold text-sm hover:text-teal-dark transition-colors underline underline-offset-4"
              >
                Learn more about us →
              </Link>
            </div>

            {/* Decorative image panel */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80"
                alt="Children engaged in classroom activity"
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow">
                <p className="text-navy font-heading text-sm font-bold">
                  Crèche to Secondary
                </p>
                <p className="text-brand-muted text-xs mt-0.5">
                  Supporting every stage of your child&apos;s education
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SCHOOL LEVELS ────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-sand-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="School Levels"
            heading="Education at Every Stage"
            subheading="From our youngest learners through to secondary, every child receives the care, structure, and attention they need to progress."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {home.schoolLevels.map((level) => (
              <SchoolLevelCard key={level.title} {...level} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <SectionHeading
                label="Why Parents Choose Us"
                heading="A School Built on Trust"
                align="left"
              />
              <p className="mt-4 text-brand-muted leading-relaxed">
                We know that choosing a school is one of the most important decisions a family makes. Here is what parents tell us matters most to them about Newberry Treasure.
              </p>
            </div>
            <div className="space-y-7">
              {home.whyChooseUs.map((item, i) => (
                <ValueCard key={item.title} {...item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── ENVIRONMENT ──────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-navy-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-card order-last md:order-first">
              <Image
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80"
                alt="Bright, organised school classroom"
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <SectionHeading
                label="Our Environment"
                heading={home.environment.heading}
                align="left"
              />
              <p className="mt-6 text-brand-muted leading-relaxed">
                {home.environment.body}
              </p>
              <p className="mt-4 italic text-xs text-brand-muted/70 border-l-2 border-sand pl-3">
                {home.environment.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── GALLERY ──────────────────────────────────────────────── */}
      <GalleryGrid heading={home.gallery.heading} images={home.gallery.images} />

      {/* ─── ADMISSIONS CTA ───────────────────────────────────────── */}
      <CTABanner
        heading={home.admissionsCta.heading}
        body={home.admissionsCta.body}
        cta={home.admissionsCta.cta}
      />
    </>
  );
}
