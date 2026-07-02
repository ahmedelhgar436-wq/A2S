import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <div>
      <div className="relative h-[60vh] w-full">
        <Image src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2000&auto=format&fit=crop" alt="KOVA studio" fill className="object-cover" priority />
      </div>
      <div className="container max-w-2xl py-20">
        <p className="eyebrow mb-4">Our Story</p>
        <h1 className="font-display text-5xl italic">Form over noise.</h1>
        <p className="mt-6 text-smoke leading-relaxed">
          KOVA started as a small studio focused on one question: what does a garment look like
          when nothing about it is decorative? Every piece we make is built from that discipline —
          considered fabrics, restrained silhouettes, and construction meant to outlast a season.
        </p>
        <p className="mt-4 text-smoke leading-relaxed">
          We design in small batches, work with mills we visit in person, and would rather sell
          fewer things that people keep wearing in five years than more things they don't.
        </p>
      </div>
    </div>
  );
}
