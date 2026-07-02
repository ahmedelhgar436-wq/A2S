import Image from "next/image";
import Link from "next/link";
import type { Collection } from "@/types";

export function FeaturedCollection({ collection }: { collection: Collection }) {
  return (
    <section className="container grid gap-0 py-24 md:grid-cols-2 md:gap-8">
      <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto">
        <Image
          src={collection.heroImage}
          alt={collection.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col justify-center py-12 md:py-0 md:pl-8">
        <p className="eyebrow mb-4">{collection.season} — Featured Collection</p>
        <h2 className="font-display text-5xl italic leading-tight md:text-6xl">{collection.title}</h2>
        <p className="mt-6 max-w-sm text-smoke">{collection.description}</p>
        <Link href={`/collections/${collection.slug}`} className="btn-outline mt-8 w-fit">
          Explore {collection.title}
        </Link>
      </div>
    </section>
  );
}
