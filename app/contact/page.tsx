import type { Metadata } from "next";
import { contactPage, contact, school, seo } from "@/lib/siteContent";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${seo.siteName} in Kubwa, Abuja. Enquire about admissions or find out more about our school.`,
};

function ContactDetail({
  label,
  value,
  isPlaceholder = false,
}: {
  label: string;
  value: string;
  isPlaceholder?: boolean;
}) {
  return (
    <div className="py-4 border-b border-brand-border last:border-none">
      <dt className="text-xs font-semibold text-brand-muted uppercase tracking-wide mb-1">
        {label}
      </dt>
      <dd className={`text-sm ${isPlaceholder ? "italic text-brand-muted/70" : "text-brand-text font-medium"}`}>
        {isPlaceholder && (
          <span className="inline-block mr-1 text-[10px] bg-sand/30 border border-sand/40 text-sand-dark px-1.5 py-0.5 rounded font-semibold uppercase tracking-wide not-italic">
            ✏ Placeholder
          </span>
        )}
        {value}
      </dd>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* ─── PAGE HERO ───────────────────────────────────────────── */}
      <section className="bg-navy py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-teal-light/70 text-xs font-semibold uppercase tracking-widest mb-4">
            We&apos;re Here to Help
          </span>
          <h1 className="font-heading text-3xl md:text-4xl text-white mb-4">
            {contactPage.hero.heading}
          </h1>
          <p className="text-white/65 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            {contactPage.hero.subheading}
          </p>
        </div>
      </section>

      {/* ─── CONTACT CONTENT ─────────────────────────────────────── */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Enquiry Form — wider column */}
            <div className="lg:col-span-3">
              <SectionHeading
                label="Enquiry Form"
                heading="Send Us a Message"
                align="left"
                className="mb-8"
              />
              <ContactForm />
            </div>

            {/* Contact sidebar */}
            <aside className="lg:col-span-2">
              <SectionHeading
                label="Find Us"
                heading="Contact Details"
                align="left"
                className="mb-8"
              />

              <div className="bg-white rounded-2xl shadow-card border border-brand-border p-6">
                <dl>
                  <ContactDetail
                    label="Address"
                    value={school.location.streetAddress}
                    isPlaceholder
                  />
                  <ContactDetail
                    label="City"
                    value={`${school.location.city}, ${school.location.state}`}
                  />
                  <ContactDetail
                    label="Phone"
                    value={contact.phone}
                    isPlaceholder
                  />
                  <ContactDetail
                    label="Email"
                    value={contact.email}
                    isPlaceholder
                  />
                  <ContactDetail
                    label="Opening Hours"
                    value={contact.openingHours}
                    isPlaceholder
                  />
                </dl>
              </div>

              {/* Map placeholder */}
              <div className="mt-6 rounded-2xl overflow-hidden bg-brand-border aspect-video relative flex items-center justify-center border border-brand-border">
                <div className="absolute inset-0 bg-navy-light" />
                <div className="relative text-center px-6">
                  <p className="text-brand-muted text-sm font-medium">Map Placeholder</p>
                  <p className="text-brand-muted/60 text-xs mt-1">
                    Paste a Google Maps embed URL in{" "}
                    <code className="bg-brand-border px-1 py-0.5 rounded text-[11px]">
                      lib/siteContent.ts
                    </code>{" "}
                    to display an interactive map.
                  </p>
                </div>
              </div>

              <p className="mt-6 text-xs text-brand-muted leading-relaxed border-l-2 border-sand pl-3">
                {contactPage.note}
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
