export type Money = number; // stored as integer cents throughout the app

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  position: number;
}

export interface ProductVariant {
  id: string;
  size: string;
  color: string;
  colorHex: string;
  sku: string;
  stock: number;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  body: string;
  createdAt: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  specifications: Record<string, string>;
  priceCents: Money;
  salePriceCents: Money | null;
  collectionIds: string[];
  categoryId: string;
  images: ProductImage[];
  variants: ProductVariant[];
  isNewArrival: boolean;
  isBestSeller: boolean;
  isOnSale: boolean;
  isPublished: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  description: string;
  heroImage: string;
  season: string | null;
  isFeatured: boolean;
}

export interface CartLine {
  productId: string;
  variantId: string;
  slug: string;
  name: string;
  image: string;
  size: string;
  color: string;
  priceCents: Money;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  lines: CartLine[];
  subtotalCents: Money;
  shippingCents: Money;
  totalCents: Money;
  createdAt: string;
  trackingNumber: string | null;
}

export interface Coupon {
  id: string;
  code: string;
  type: "percentage" | "fixed";
  value: number;
  active: boolean;
  expiresAt: string | null;
}

export interface Banner {
  id: string;
  placement: "homepage_hero" | "homepage_promo" | "sale_page";
  title: string;
  subtitle: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  active: boolean;
}

export type UserRole = "admin" | "customer";
