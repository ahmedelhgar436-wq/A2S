import type { MetadataRoute } from "next";
import { products, collections } from "@/lib/mock-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://kova.example.com";
  const staticRoutes = [
    "", "/shop", "/collections", "/new-arrivals", "/best-sellers", "/sale",
    "/about", "/contact", "/faq", "/size-guide", "/shipping-returns", "/privacy", "/terms",
  ].map((path) => ({ url: `${base}${path}`, lastModified: new Date() }));

  const productRoutes = products.map((p) => ({
    url: `${base}/product/${p.slug}`,
    lastModified: new Date(p.createdAt),
  }));

  const collectionRoutes = collections.map((c) => ({
    url: `${base}/collections/${c.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...productRoutes, ...collectionRoutes];
}
