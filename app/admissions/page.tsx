import type { Metadata } from "next";
import Link from "next/link";
import { admissions, seo } from "@/lib/siteContent";
import SectionHeading from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Admissions",
  description: `Admissions information for ${seo.siteName} in Kubwa, Abuja. Learn about our intake process from crèche to secondary.`,
};

function PlaceholderBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-2 border-dashed border-sand rounded-xl p-5 bg-sand-light/60">
      <span className="inline-block bg-sand/30 text-sand-dark text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded mb-2 border border-sand/40">
        ✏ Editable Placeholder
      </span>
      <p className="text-brand-muted text-sm italic leading-relaxed">{children}</p>
    </div>
  );
}

export default function AdmissionsPage() {
  return (
    <>
      {/* ─── PAGE HERO ───────────────────────────────────────────── */}
      <section className="bg-navy py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-teal-light/70 text-xs font-semibold uppercase tracking-widest mb-4">
            Joining the School
          </span>
          <h1 className="font-heading text-3xl md:text-4xl text-white mb-4">
            {admissions.hero.heading}
          </h1>
          <p className="text-white/65 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {admissions.hero.subheading}
          </p>
        </div>
      </section>

      {/* ─── INTRO ───────────────────────────────────────────────── */}
      <section className="py-14 md:py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-muted text-base md:text-lg leading-relaxed">
            {admissions.intro}
          </p>
        </div>
      </section>

      {/* ─── AGE GROUPS ──────────────────────────────────────────── */}
      <section className="py-14 md:py-20 bg-teal-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="School Stages"
            heading="Who We Accept"
            subheading="We welcome children across all stages of early and secondary education."
            className="mb-10"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {admissions.ageGroups.map((group) => (
              <div
                key={group.stage}
                className="bg-white rounded-2xl p-5 shadow-card border border-brand-border text-center"
              >
                <h3 className="font-heading text-base text-navy mb-1">{group.stage}</h3>
                <span className="text-teal text-sm font-medium">{group.ages}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STEPS ───────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="The Process"
            heading="How Admissions Works"
            subheading="We have kept our admissions process simple and straightforward for families."
            className="mb-12"
          />
          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" role="list">
            {admissions.steps.map((step, i) => (
              <li
                key={step.step}
                className="relative bg-white rounded-2xl p-6 shadow-card border border-brand-border"
              >
                <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center mb-4">
                  <span className="text-white font-heading font-bold text-sm">
                    {step.step}
                  </span>
                </div>
                {/* Connector line (desktop only, not on last item) */}
                {i < admissions.steps.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-11 left-[calc(100%-1rem)] w-8 h-0.5 bg-brand-border z-10"
                    aria-hidden="true"
                  />
                )}
                <h3 className="font-heading text-base text-navy mb-2">{step.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── PLACEHOLDER DETAILS ─────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-sand-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Details"
            heading="Further Information"
            subheading="The following details are placeholders and should be updated with confirmed information from the school before this website is published."
            className="mb-10"
          />

          <div className="space-y-5">
            <div>
              <h3 className="font-heading text-base text-navy mb-2">Admission Requirements</h3>
              <PlaceholderBox>{admissions.placeholders.requirementsNote}</PlaceholderBox>
            </div>
            <div>
              <h3 className="font-heading text-base text-navy mb-2">Documents Required</h3>
              <PlaceholderBox>{admissions.placeholders.documentsNote}</PlaceholderBox>
            </div>
            <div>
              <h3 className="font-heading text-base text-navy mb-2">School Fees</h3>
              <PlaceholderBox>{admissions.placeholders.feesNote}</PlaceholderBox>
            </div>
            <div>
              <h3 className="font-heading text-base text-navy mb-2">Academic Calendar</h3>
              <PlaceholderBox>{admissions.placeholders.calendarNote}</PlaceholderBox>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-brand-muted">{admissions.ctaNote}</p>
          <div className="mt-6 flex justify-center">
            <Link
              href="/contact"
              className="px-8 py-3 bg-teal text-white font-semibold rounded-md hover:bg-teal-dark transition-colors text-sm"
            >
              Contact the Admissions Team
            </Link>
          </div>
        </div>
      </section>

      {/* ─── CTA ─────────────────────────────────────────────────── */}
      <CTABanner
        heading="Take the First Step"
        body="Fill in our short enquiry form and a member of our team will be in touch to help."
        cta={{ label: "Make an Enquiry", href: "/contact" }}
      />
    </>
  );
}
