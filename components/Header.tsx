"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { school, navLinks } from "@/lib/siteContent";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-white border-b border-brand-border shadow-sm sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo / School Name */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label={`${school.name} — Home`}
          >
            {/* School crest placeholder */}
            <div
              className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-navy flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="text-white font-heading font-bold text-lg">N</span>
            </div>
            <div className="leading-tight">
              <span className="block font-heading font-bold text-navy text-sm md:text-base leading-snug">
                Newberry Treasure
              </span>
              <span className="block text-brand-muted text-xs md:text-sm">
                International School
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-150
                    ${
                      isActive
                        ? "bg-navy-light text-navy font-semibold"
                        : "text-brand-text hover:text-navy hover:bg-navy-light"
                    }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="ml-4 px-5 py-2 bg-teal text-white text-sm font-medium rounded-md hover:bg-teal-dark transition-colors duration-150"
            >
              Enquire Now
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-brand-muted hover:text-navy hover:bg-navy-light transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="md:hidden pb-4 border-t border-brand-border mt-1 pt-3 space-y-1"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-4 py-3 rounded-md text-sm font-medium transition-colors
                    ${
                      isActive
                        ? "bg-navy-light text-navy font-semibold"
                        : "text-brand-text hover:bg-navy-light hover:text-navy"
                    }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="block mt-2 px-4 py-3 bg-teal text-white text-sm font-medium rounded-md text-center hover:bg-teal-dark transition-colors"
            >
              Enquire Now
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
