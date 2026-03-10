import Image from "next/image";
import SectionHeading from "./SectionHeading";

interface GalleryImage {
  url: string;
  alt: string;
}

interface GalleryGridProps {
  heading: string;
  images: GalleryImage[];
}

export default function GalleryGrid({ heading, images }: GalleryGridProps) {
  return (
    <section className="py-16 md:py-24 bg-cream-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Our School" heading={heading} className="mb-10" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-xl bg-brand-border
                ${i === 0 ? "col-span-2 md:col-span-1 aspect-[4/3]" : "aspect-[4/3]"}
              `}
            >
              <Image
                src={img.url}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover hover:scale-105 transition-transform duration-500"
                unoptimized
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
