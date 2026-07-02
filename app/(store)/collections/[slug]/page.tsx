import { notFound } from "next/navigation";
import { getCollectionBySlug, products } from "@/lib/mock-data";
import { ProductRail } from "@/components/home/product-rail";

export default async function CollectionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();
  const collectionProducts = products.filter((p) => p.collectionIds.includes(collection.id));

  return (
    <div className="py-12">
      <div className="container mb-10">
        <p className="eyebrow mb-3">{collection.season}</p>
        <h1 className="font-display text-5xl italic">{collection.title}</h1>
        <p className="mt-3 max-w-md text-smoke">{collection.description}</p>
      </div>
      <ProductRail title="" products={collectionProducts} viewAllHref="/shop" />
    </div>
  );
}
