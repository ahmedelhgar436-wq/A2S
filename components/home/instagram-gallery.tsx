import Image from "next/image";

const IMAGES = [
  "https://images.unsplash.com/photo-1551232864-3f0890e580d9?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1520367445093-50dc08a59d9d?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop",
];

export function InstagramGallery() {
  return (
    <section className="py-24">
      <div className="container mb-10 text-center">
        <h2 className="font-display text-4xl italic">@kova.studio</h2>
      </div>
      <div className="grid grid-cols-3 gap-1 md:grid-cols-6">
        {IMAGES.map((src, i) => (
          <a key={i} href="#" className="group relative aspect-square overflow-hidden">
            <Image
              src={src}
              alt="KOVA on Instagram"
              fill
              sizes="16vw"
              className="object-cover transition-transform duration-700 ease-signature group-hover:scale-110"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
