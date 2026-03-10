import Image from "next/image";

interface SchoolLevelCardProps {
  title: string;
  ageRange: string;
  description: string;
  icon: string;
  imageUrl?: string;
  imageAlt?: string;
}

export default function SchoolLevelCard({
  title,
  ageRange,
  description,
  icon,
  imageUrl,
  imageAlt,
}: SchoolLevelCardProps) {
  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-card border border-brand-border hover:shadow-card-hover transition-shadow duration-200 flex flex-col">
      {imageUrl && (
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={imageUrl}
            alt={imageAlt || title}
            fill
            unoptimized
            className="object-cover"
          />
        </div>
      )}
      <div className="p-6 md:p-8 flex flex-col gap-4">
        <div className="w-12 h-12 flex items-center justify-center bg-teal-light rounded-xl text-2xl" aria-hidden="true">
          {icon}
        </div>
        <div>
          <h3 className="font-heading text-lg text-navy">{title}</h3>
          <span className="inline-block mt-1 text-xs font-medium text-teal bg-teal-light px-2.5 py-0.5 rounded-full">
            {ageRange}
          </span>
        </div>
        <p className="text-sm md:text-base text-brand-muted leading-relaxed">{description}</p>
      </div>
    </article>
  );
}
