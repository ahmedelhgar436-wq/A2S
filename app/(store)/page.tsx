import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { FeaturedCollection } from "@/components/home/featured-collection";
import { Categories } from "@/components/home/categories";
import { ProductRail } from "@/components/home/product-rail";
import { PromoBanner } from "@/components/home/promo-banner";
import { ReviewsSection } from "@/components/home/reviews-section";
import { InstagramGallery } from "@/components/home/instagram-gallery";
import { collections, products, reviews, banners } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "KOVA — Minimal Luxury Streetwear",
  description: "Structured essentials and technical outerwear. Form over noise.",
};

export default function HomePage() {
  const bestSellers = products.filter((p) => p.isBestSeller);
  const newArrivals = products.filter((p) => p.isNewArrival);
  const promo = banners.find((b) => b.placement === "homepage_promo");

  return (
    <>
      <Hero />
      <FeaturedCollection collection={collections[0]} />
      <Categories />
      <ProductRail title="Best Sellers" subtitle="What everyone keeps reordering." products={bestSellers} viewAllHref="/best-sellers" />
      {promo && <PromoBanner banner={promo} />}
      <ProductRail title="New Arrivals" subtitle="Just landed." products={newArrivals} viewAllHref="/new-arrivals" />
      <ReviewsSection reviews={reviews} />
      <InstagramGallery />
    </>
  );
}
