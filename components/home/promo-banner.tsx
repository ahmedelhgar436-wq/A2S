import Image from "next/image";
import Link from "next/link";
import type { Banner } from "@/types";

export function PromoBanner({ banner }: { banner: Banner }) {
  return (
    <section className="relative flex h-[60vh] items-center justify-center overflow-hidden">
      <Image
        src={banner.image}
        alt={banner.title}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative z-10 text-center text-paper">
        <p className="eyebrow mb-4 text-paper/80">Limited Time</p>
        <h2 className="font-display text-5xl italic md:text-6xl">{banner.title}</h2>
        <p className="mt-3 text-lg">{banner.subtitle}</p>
        <Link href={banner.ctaHref} className="btn-ink mt-8 inline-flex bg-paper text-ink hover:opacity-90">
          {banner.ctaLabel}
        </Link>
      </div>
    </section>
  );
}
