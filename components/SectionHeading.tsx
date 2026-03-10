interface SectionHeadingProps {
  label?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  label,
  heading,
  subheading,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      {label && (
        <span className="inline-block text-teal text-xs font-semibold uppercase tracking-widest mb-3">
          {label}
        </span>
      )}
      <h2 className="font-heading text-2xl md:text-3xl lg:text-display-sm text-navy leading-snug">
        {heading}
      </h2>
      {subheading && (
        <p className="mt-4 text-base md:text-lg text-brand-muted leading-relaxed">
          {subheading}
        </p>
      )}
    </div>
  );
}
