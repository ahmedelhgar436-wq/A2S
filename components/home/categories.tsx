import Image from "next/image";
import Link from "next/link";

const CATEGORIES = [
  { name: "Outerwear", href: "/shop?category=outerwear", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1000&auto=format&fit=crop" },
  { name: "Tops", href: "/shop?category=tops", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop" },
  { name: "Bottoms", href: "/shop?category=bottoms", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000&auto=format&fit=crop" },
  { name: "Accessories", href: "/shop?category=accessories", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop" },
];

export function Categories() {
  return (
    <section className="container py-24">
      <div className="mb-12 flex items-end justify-between">
        <h2 className="font-display text-4xl italic">Shop by Category</h2>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {CATEGORIES.map((cat) => (
          <Link key={cat.name} href={cat.href} className="group relative aspect-[3/4] overflow-hidden">
            <Image
              src={cat.image}
              alt={cat.name}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-signature group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/35" />
            <span className="eyebrow absolute bottom-4 left-4 text-paper">{cat.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
