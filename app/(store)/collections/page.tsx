import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { collections } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Collections" };

export default function CollectionsPage() {
  return (
    <div className="container py-12">
      <h1 className="mb-10 font-display text-5xl italic">Collections</h1>
      <div className="grid gap-6 md:grid-cols-3">
        {collections.map((c) => (
          <Link key={c.id} href={`/collections/${c.slug}`} className="group">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src={c.heroImage} alt={c.title} fill sizes="33vw" className="object-cover transition-transform duration-700 ease-signature group-hover:scale-105" />
            </div>
            <p className="eyebrow mt-4">{c.season}</p>
            <h2 className="font-display text-2xl italic">{c.title}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}
