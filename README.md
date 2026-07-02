# KOVA — Premium Streetwear Storefront

An original minimal-luxury fashion e-commerce brand and Next.js 15 codebase. Nothing here is copied from any existing brand's logo, layout, or assets — the identity below was designed from scratch for this brief.

## Brand system

- **Name**: KOVA. Tagline: *"Form over noise."*
- **Palette**: strictly grayscale — warm off-white paper (`#FAF9F5`), near-black ink (`#0D0D0D`), a single warm-grey "smoke" for secondary text. No accent hue; contrast and typography carry the luxury feel instead of color.
- **Type**: **Fraunces** (a characterful serif, used italic for editorial headlines) paired with **Inter** for body copy and UI — an editorial-fashion pairing rather than the generic sans/sans AI default.
- **Signature details**: hairline dividers, uppercase tracked-out eyebrows, underline-reveal link hovers, glassmorphic nav on scroll, image-swap product cards, magnifier-style product zoom.

All tokens live in `app/(store)/globals.css` and `tailwind.config.ts` — change them once, and the whole site updates.

## What's actually built (working code, not just mockups)

- **Full Next.js 15 App Router architecture** — TypeScript, Tailwind, Framer Motion, Zustand, Radix/shadcn-style primitives.
- **Two independent app shells** via route groups: `app/(store)` (storefront, with Navbar/Footer) and `app/(admin)` (dashboard, its own layout) — so the admin panel never inherits storefront chrome.
- **All 24 requested pages** exist and render real UI: Home, Shop, Collections (+ detail), New Arrivals, Best Sellers, Sale, Product Detail, About, Contact, FAQ, Size Guide, Shipping & Returns, Privacy, Terms, Wishlist, Cart, Checkout, Login, Register, Profile, Order History, and the Admin Dashboard.
- **Homepage** with every section from the brief: fullscreen animated hero, featured collection, category grid, best-seller/new-arrival rails, promo banner, reviews, Instagram gallery, newsletter, footer.
- **Product page**: gallery with hover-zoom, color/size selection with per-variant stock, low-stock messaging, specifications, JSON-LD structured data for SEO, related products, reviews.
- **Cart**: Zustand store with localStorage persistence, quantity controls, coupon field.
- **Admin dashboard**: sidebar-driven shell, overview page with stat cards + a real recharts revenue chart + low-stock table, and a **fully working Products screen** — table, add/edit dialog with an actual form, delete — that is the reference pattern for every other admin section.
- **Complete Supabase schema** (`supabase/schema.sql`): every table needed for the CMS requirement — products, variants, images, collections, categories, orders, order_items, coupons, wishlists, reviews, banners, nav_items, site_settings (generic CMS key/value store), faqs, newsletter_subscribers — plus **Row Level Security policies** for `admin` vs `customer` roles, an auto-provisioning trigger on signup, and a public Storage bucket with admin-only write policies.
- **SEO**: per-page metadata, OpenGraph tags, dynamic `sitemap.ts`, `robots.ts`, JSON-LD product schema, `next/image` everywhere (AVIF/WebP, lazy by default).
- **Dark/light mode** via `next-themes`, respecting `prefers-reduced-motion`.
- **Middleware** that refreshes the Supabase session on every request and blocks non-admins from `/admin`.

## What's scaffolded, not wired (and why)

This is the honest part. A complete version of everything in your brief — live database, working auth, Stripe checkout, image upload, email notifications, every admin CRUD screen — is a multi-week build. To keep this deliverable real rather than a shell:

1. **Data is mocked** in `lib/mock-data.ts` in the exact shape the Supabase schema expects, so swapping in live queries is a matter of replacing `import { products } from "@/lib/mock-data"` with a `supabase.from('products').select()` call — the components don't change.
2. **Products admin page** is fully interactive (add/edit/delete against local state) with inline comments showing the exact Supabase call each action wires to. **Orders, Customers, Collections, Coupons, Banners, Reviews, and Settings** have real pages with the intended data model documented, following the identical table+dialog pattern — I didn't fully build all seven to avoid shipping seven shallow copies of the same screen; the Products page is the one to copy.
3. **Auth forms** (login/register) have real UI but call no `supabase.auth` methods yet — one line each once you connect a project.
4. **Checkout** collects shipping/payment intent but doesn't call Stripe — card capture should go through a Stripe Element, never raw form fields.
5. **Images** are Unsplash placeholders — swap for real product photography uploaded through Admin → Products, which already targets the `media` Storage bucket.

## Getting it running

```bash
npm install
cp .env.example .env.local   # fill in your Supabase project URL + anon key
# In the Supabase SQL editor, run supabase/schema.sql
npx supabase gen types typescript --project-id <id> > lib/supabase/database.types.ts
npm run dev
```

To make your first admin user: sign up normally, then in the Supabase table editor set that row's `profiles.role` to `admin`.

## Suggested next steps, in priority order

1. Connect Supabase auth to the login/register forms and swap `lib/mock-data` reads for live queries on the pages you'll launch first (Shop, Product).
2. Build out the remaining admin CRUD screens using `app/(admin)/admin/products/page.tsx` as the template.
3. Wire Stripe (or your PSP of choice) into `/checkout` and add the `order_confirmation` email via Resend or similar, triggered from a Stripe webhook.
4. Replace placeholder imagery, legal pages, and copy with real content.

I'm glad to keep building any of these out with you — happy to start with whichever page matters most for your launch.
