import type { Product, Collection, Review, Banner } from "@/types";

// Placeholder editorial imagery (Unsplash) — swap for real product photography
// uploaded through the Admin Dashboard's media manager. See lib/supabase/storage.ts.

export const collections: Collection[] = [
  {
    id: "c1",
    slug: "monochrome",
    title: "Monochrome",
    description: "Structured essentials in ink and paper tones.",
    heroImage:
      "https://images.unsplash.com/photo-1551232864-3f0890e580d9?q=80&w=1600&auto=format&fit=crop",
    season: "SS26",
    isFeatured: true,
  },
  {
    id: "c2",
    slug: "raw-form",
    title: "Raw Form",
    description: "Oversized silhouettes, unfinished hems, brushed cotton.",
    heroImage:
      "https://images.unsplash.com/photo-1520367445093-50dc08a59d9d?q=80&w=1600&auto=format&fit=crop",
    season: "SS26",
    isFeatured: true,
  },
  {
    id: "c3",
    slug: "night-session",
    title: "Night Session",
    description: "Technical outerwear built for low light.",
    heroImage:
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1600&auto=format&fit=crop",
    season: "FW26",
    isFeatured: false,
  },
];

const img = (url: string, alt: string, position = 0) => ({
  id: crypto.randomUUID?.() ?? Math.random().toString(36),
  url,
  alt,
  position,
});

export const products: Product[] = [
  {
    id: "p1",
    slug: "ink-boxed-tee",
    name: "Ink Boxed Tee",
    description:
      "A heavyweight 240gsm cotton tee, boxed cut through the body with a dropped shoulder. Garment-dyed for a soft, slightly irregular hand-feel.",
    specifications: { Material: "100% combed cotton, 240gsm", Fit: "Boxed / oversized", Origin: "Made in Portugal" },
    priceCents: 6800,
    salePriceCents: null,
    collectionIds: ["c1"],
    categoryId: "tops",
    images: [
      img("https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1400&auto=format&fit=crop", "Ink Boxed Tee front", 0),
      img("https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1400&auto=format&fit=crop", "Ink Boxed Tee detail", 1),
    ],
    variants: [
      { id: "v1", size: "S", color: "Black", colorHex: "#0D0D0D", sku: "IBT-BLK-S", stock: 12 },
      { id: "v2", size: "M", color: "Black", colorHex: "#0D0D0D", sku: "IBT-BLK-M", stock: 8 },
      { id: "v3", size: "L", color: "Black", colorHex: "#0D0D0D", sku: "IBT-BLK-L", stock: 0 },
      { id: "v4", size: "M", color: "Bone", colorHex: "#EDE8DD", sku: "IBT-BONE-M", stock: 5 },
    ],
    isNewArrival: true,
    isBestSeller: true,
    isOnSale: false,
    isPublished: true,
    rating: 4.8,
    reviewCount: 214,
    createdAt: "2026-06-01",
  },
  {
    id: "p2",
    slug: "raw-form-cargo",
    name: "Raw Form Cargo",
    description:
      "Straight-leg cargo trouser in brushed cotton twill. Articulated knee, six-pocket construction, raw-cut hem.",
    specifications: { Material: "98% cotton / 2% elastane twill", Fit: "Relaxed straight", Origin: "Made in Portugal" },
    priceCents: 15800,
    salePriceCents: 12600,
    collectionIds: ["c2"],
    categoryId: "bottoms",
    images: [
      img("https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1400&auto=format&fit=crop", "Raw Form Cargo front", 0),
      img("https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=1400&auto=format&fit=crop", "Raw Form Cargo detail", 1),
    ],
    variants: [
      { id: "v5", size: "30", color: "Graphite", colorHex: "#1C1C1C", sku: "RFC-GRA-30", stock: 6 },
      { id: "v6", size: "32", color: "Graphite", colorHex: "#1C1C1C", sku: "RFC-GRA-32", stock: 9 },
      { id: "v7", size: "34", color: "Graphite", colorHex: "#1C1C1C", sku: "RFC-GRA-34", stock: 3 },
    ],
    isNewArrival: false,
    isBestSeller: true,
    isOnSale: true,
    isPublished: true,
    rating: 4.6,
    reviewCount: 98,
    createdAt: "2026-04-11",
  },
  {
    id: "p3",
    slug: "session-shell-jacket",
    name: "Session Shell Jacket",
    description:
      "Matte technical shell with a bonded seam construction and detachable hood. Built for city weather, cut for stillness.",
    specifications: { Material: "Recycled nylon shell, DWR finish", Fit: "Regular", Origin: "Made in Portugal" },
    priceCents: 34000,
    salePriceCents: null,
    collectionIds: ["c3"],
    categoryId: "outerwear",
    images: [
      img("https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1400&auto=format&fit=crop", "Session Shell Jacket front", 0),
      img("https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1400&auto=format&fit=crop", "Session Shell Jacket detail", 1),
    ],
    variants: [
      { id: "v8", size: "M", color: "Black", colorHex: "#0D0D0D", sku: "SSJ-BLK-M", stock: 4 },
      { id: "v9", size: "L", color: "Black", colorHex: "#0D0D0D", sku: "SSJ-BLK-L", stock: 7 },
    ],
    isNewArrival: true,
    isBestSeller: false,
    isOnSale: false,
    isPublished: true,
    rating: 4.9,
    reviewCount: 61,
    createdAt: "2026-06-18",
  },
  {
    id: "p4",
    slug: "structured-tote",
    name: "Structured Tote",
    description: "Vegetable-tanned leather tote with an internal structured base and magnetic closure.",
    specifications: { Material: "Vegetable-tanned leather", Fit: "One size", Origin: "Made in Italy" },
    priceCents: 28000,
    salePriceCents: null,
    collectionIds: ["c1"],
    categoryId: "accessories",
    images: [
      img("https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1400&auto=format&fit=crop", "Structured Tote", 0),
    ],
    variants: [{ id: "v10", size: "OS", color: "Bone", colorHex: "#EDE8DD", sku: "TOTE-BONE-OS", stock: 15 }],
    isNewArrival: false,
    isBestSeller: true,
    isOnSale: false,
    isPublished: true,
    rating: 4.7,
    reviewCount: 44,
    createdAt: "2026-03-02",
  },
];

export const reviews: Review[] = [
  { id: "r1", productId: "p1", customerName: "Amara O.", rating: 5, title: "Exactly as pictured", body: "The weight of the cotton is unreal for the price. Fits true to boxed sizing.", createdAt: "2026-06-20", verified: true },
  { id: "r2", productId: "p1", customerName: "Théo M.", rating: 5, title: "Staple piece now", body: "Bought it in black, ordering bone next.", createdAt: "2026-06-15", verified: true },
  { id: "r3", productId: "p2", customerName: "Priya K.", rating: 4, title: "Great fabric, runs slightly large", body: "Sized down and it's perfect now.", createdAt: "2026-05-28", verified: true },
];

export const banners: Banner[] = [
  {
    id: "b1",
    placement: "homepage_promo",
    title: "Season-end selects",
    subtitle: "Up to 40% off Raw Form",
    image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=1600&auto=format&fit=crop",
    ctaLabel: "Shop Sale",
    ctaHref: "/sale",
    active: true,
  },
];

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const getCollectionBySlug = (slug: string) => collections.find((c) => c.slug === slug);
export const getReviewsForProduct = (productId: string) => reviews.filter((r) => r.productId === productId);
