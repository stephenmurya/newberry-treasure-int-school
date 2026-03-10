interface ValueCardProps {
  title: string;
  description: string;
  index?: number;
}

export default function ValueCard({ title, description, index = 0 }: ValueCardProps) {
  return (
    <article className="flex gap-4 items-start">
      <div
        className="flex-shrink-0 w-9 h-9 rounded-full bg-navy-light flex items-center justify-center text-navy font-heading font-bold text-sm"
        aria-hidden="true"
      >
        {index + 1}
      </div>
      <div>
        <h3 className="font-heading text-base text-navy mb-1">{title}</h3>
        <p className="text-sm text-brand-muted leading-relaxed">{description}</p>
      </div>
    </article>
  );
}
