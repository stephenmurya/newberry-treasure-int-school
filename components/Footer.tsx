import Link from "next/link";
import { school, footer, contact } from "@/lib/siteContent";

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand column */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-heading font-bold text-lg">N</span>
              </div>
              <div>
                <span className="block font-heading font-bold text-white text-sm leading-snug">
                  Newberry Treasure
                </span>
                <span className="block text-white/60 text-xs">International School</span>
              </div>
            </div>
            <p className="text-sm text-white/65 leading-relaxed">{footer.tagline}</p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {footer.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h3>
            <address className="not-italic text-sm text-white/65 space-y-2">
              <p>
                {school.location.city}, {school.location.state}
              </p>
              <p className="italic text-white/45 text-xs">{contact.phone}</p>
              <p className="italic text-white/45 text-xs">{contact.email}</p>
            </address>
            <p className="mt-4 text-xs text-white/45 leading-relaxed">
              {contact.enquiryNote}
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-white/40">
          {footer.legal}
        </div>
      </div>
    </footer>
  );
}
