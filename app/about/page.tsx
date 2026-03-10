import type { Metadata } from "next";
import Image from "next/image";
import { about, seo } from "@/lib/siteContent";
import SectionHeading from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${seo.siteName} — our mission, values, and approach to education in Kubwa, Abuja.`,
};

export default function AboutPage() {
  return (
    <>
      {/* ─── PAGE HERO ───────────────────────────────────────────── */}
      <section className="bg-navy py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-teal-light/70 text-xs font-semibold uppercase tracking-widest mb-4">
            Our Story
          </span>
          <h1 className="font-heading text-3xl md:text-4xl text-white mb-4">
            {about.hero.heading}
          </h1>
          <p className="text-white/65 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {about.hero.subheading}
          </p>
        </div>
      </section>

      {/* ─── OVERVIEW ────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading label="Overview" heading={about.overview.heading} align="left" />
              <div className="mt-6 space-y-4">
                {about.overview.paragraphs.map((p, i) => (
                  <p key={i} className="text-brand-muted leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&q=80"
                alt="Teacher with young student in a caring school environment"
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── MISSION ─────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-teal-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-teal text-xs font-semibold uppercase tracking-widest mb-4">
            Mission
          </span>
          <h2 className="font-heading text-2xl md:text-3xl text-navy mb-6">
            {about.mission.heading}
          </h2>
          <blockquote className="relative">
            <span
              className="absolute -top-6 -left-2 text-6xl text-teal/20 font-heading leading-none select-none"
              aria-hidden="true"
            >
              "
            </span>
            <p className="text-navy/80 text-lg md:text-xl leading-relaxed italic relative z-10">
              {about.mission.statement}
            </p>
          </blockquote>
        </div>
      </section>

      {/* ─── VALUES ──────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Values"
            heading="What We Stand For"
            subheading="Our values guide everything we do — from the decisions we make as a school to the way each child is treated every day."
            className="mb-12"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {about.values.map((value) => (
              <article
                key={value.title}
                className="bg-white rounded-2xl p-6 shadow-card border border-brand-border hover:shadow-card-hover transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-navy-light mb-4 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-navy" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-base text-navy mb-2">{value.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LEARNING PHILOSOPHY ─────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-sand-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-card order-last md:order-first">
              <Image
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80"
                alt="Children working together in a group learning activity"
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <SectionHeading
                label="Our Approach"
                heading={about.philosophy.heading}
                align="left"
              />
              <div className="mt-6 space-y-4">
                {about.philosophy.paragraphs.map((p, i) => (
                  <p key={i} className="text-brand-muted leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LOCATION ────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            label="Location"
            heading={about.location.heading}
            className="mb-6"
          />
          <p className="text-brand-muted leading-relaxed max-w-2xl mx-auto">
            {about.location.body}
          </p>
        </div>
      </section>

      {/* ─── CTA ─────────────────────────────────────────────────── */}
      <CTABanner
        heading="Interested in Enrolling?"
        body="Our admissions team is happy to discuss the right fit for your child. Reach out to start a conversation."
        cta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
