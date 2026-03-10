import Link from "next/link";

interface CTABannerProps {
  heading: string;
  body: string;
  cta: { label: string; href: string };
}

export default function CTABanner({ heading, body, cta }: CTABannerProps) {
  return (
    <section className="bg-navy py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-heading text-2xl md:text-3xl text-white mb-4">{heading}</h2>
        <p className="text-white/75 text-base md:text-lg max-w-xl mx-auto mb-8">{body}</p>
        <Link
          href={cta.href}
          className="inline-block px-8 py-3 bg-sand text-navy-dark font-semibold rounded-md hover:bg-sand/90 transition-colors duration-150 text-sm md:text-base"
        >
          {cta.label}
        </Link>
      </div>
    </section>
  );
}
