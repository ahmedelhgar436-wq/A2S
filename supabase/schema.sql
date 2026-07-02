-- KOVA — Supabase schema
-- Run in the Supabase SQL editor, or via `supabase db push`.
-- Everything the admin dashboard manages lives in these tables so that
-- no part of the storefront ever requires a code change to update.

-- ========== EXTENSIONS ==========
create extension if not exists "uuid-ossp";

-- ========== PROFILES & ROLES ==========
create type user_role as enum ('admin', 'customer');

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role user_role not null default 'customer',
  avatar_url text,
  created_at timestamptz not null default now()
);

-- Auto-create a profile row whenever a new auth user signs up.
create function handle_new_user() returns trigger as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, new.raw_user_meta_data->>'full_name', 'customer');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- ========== CATALOG ==========
create table categories (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  position int not null default 0
);

create table collections (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  title text not null,
  description text,
  hero_image text,
  season text,
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table products (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  description text,
  specifications jsonb not null default '{}',
  price_cents int not null,
  sale_price_cents int,
  category_id uuid references categories(id),
  is_new_arrival boolean not null default false,
  is_best_seller boolean not null default false,
  is_on_sale boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table product_collections (
  product_id uuid references products(id) on delete cascade,
  collection_id uuid references collections(id) on delete cascade,
  primary key (product_id, collection_id)
);

create table product_images (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) on delete cascade,
  url text not null,
  alt text,
  position int not null default 0
);

create table product_variants (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) on delete cascade,
  size text not null,
  color text not null,
  color_hex text not null default '#000000',
  sku text unique not null,
  stock int not null default 0,
  low_stock_threshold int not null default 3
);

create table reviews (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references products(id) on delete cascade,
  customer_id uuid references profiles(id),
  rating int not null check (rating between 1 and 5),
  title text,
  body text,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

-- ========== COMMERCE ==========
create table orders (
  id uuid primary key default uuid_generate_v4(),
  customer_id uuid references profiles(id),
  status text not null default 'pending'
    check (status in ('pending','processing','shipped','delivered','cancelled')),
  subtotal_cents int not null,
  shipping_cents int not null default 0,
  total_cents int not null,
  coupon_code text,
  tracking_number text,
  shipping_address jsonb,
  created_at timestamptz not null default now()
);

create table order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references orders(id) on delete cascade,
  variant_id uuid references product_variants(id),
  product_name text not null,
  size text,
  color text,
  unit_price_cents int not null,
  quantity int not null
);

create table coupons (
  id uuid primary key default uuid_generate_v4(),
  code text unique not null,
  type text not null check (type in ('percentage','fixed')),
  value int not null,
  active boolean not null default true,
  expires_at timestamptz
);

create table wishlists (
  customer_id uuid references profiles(id) on delete cascade,
  product_id uuid references products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (customer_id, product_id)
);

-- ========== CMS (site-wide, editable from /admin) ==========
create table banners (
  id uuid primary key default uuid_generate_v4(),
  placement text not null, -- homepage_hero | homepage_promo | sale_page ...
  title text,
  subtitle text,
  image text,
  cta_label text,
  cta_href text,
  active boolean not null default true,
  position int not null default 0
);

create table nav_items (
  id uuid primary key default uuid_generate_v4(),
  label text not null,
  href text not null,
  position int not null default 0,
  parent_id uuid references nav_items(id)
);

create table site_settings (
  key text primary key,       -- e.g. 'footer', 'contact_info', 'social_links', 'homepage_sections'
  value jsonb not null
);

create table faqs (
  id uuid primary key default uuid_generate_v4(),
  question text not null,
  answer text not null,
  position int not null default 0
);

create table newsletter_subscribers (
  email text primary key,
  subscribed_at timestamptz not null default now()
);

-- ========== INDEXES ==========
create index on products (is_published);
create index on products (is_new_arrival);
create index on products (is_best_seller);
create index on products (is_on_sale);
create index on product_variants (product_id);
create index on orders (customer_id);
create index on reviews (product_id);

-- ========== ROW LEVEL SECURITY ==========
alter table profiles enable row level security;
alter table categories enable row level security;
alter table collections enable row level security;
alter table products enable row level security;
alter table product_collections enable row level security;
alter table product_images enable row level security;
alter table product_variants enable row level security;
alter table reviews enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table coupons enable row level security;
alter table wishlists enable row level security;
alter table banners enable row level security;
alter table nav_items enable row level security;
alter table site_settings enable row level security;
alter table faqs enable row level security;
alter table newsletter_subscribers enable row level security;

-- Helper: is the current user an admin?
create function is_admin() returns boolean as $$
  select exists (
    select 1 from profiles where id = auth.uid() and role = 'admin'
  );
$$ language sql security definer stable;

-- Public read access to published catalog + CMS content
create policy "public read categories" on categories for select using (true);
create policy "public read collections" on collections for select using (true);
create policy "public read published products" on products for select using (is_published = true or is_admin());
create policy "public read product_collections" on product_collections for select using (true);
create policy "public read product_images" on product_images for select using (true);
create policy "public read product_variants" on product_variants for select using (true);
create policy "public read reviews" on reviews for select using (true);
create policy "public read banners" on banners for select using (active = true or is_admin());
create policy "public read nav_items" on nav_items for select using (true);
create policy "public read site_settings" on site_settings for select using (true);
create policy "public read faqs" on faqs for select using (true);

-- Admin-only write access across the catalog & CMS
create policy "admin write categories" on categories for all using (is_admin()) with check (is_admin());
create policy "admin write collections" on collections for all using (is_admin()) with check (is_admin());
create policy "admin write products" on products for all using (is_admin()) with check (is_admin());
create policy "admin write product_collections" on product_collections for all using (is_admin()) with check (is_admin());
create policy "admin write product_images" on product_images for all using (is_admin()) with check (is_admin());
create policy "admin write product_variants" on product_variants for all using (is_admin()) with check (is_admin());
create policy "admin write banners" on banners for all using (is_admin()) with check (is_admin());
create policy "admin write nav_items" on nav_items for all using (is_admin()) with check (is_admin());
create policy "admin write site_settings" on site_settings for all using (is_admin()) with check (is_admin());
create policy "admin write faqs" on faqs for all using (is_admin()) with check (is_admin());
create policy "admin write coupons" on coupons for all using (is_admin()) with check (is_admin());
create policy "admin moderate reviews" on reviews for update using (is_admin());
create policy "admin delete reviews" on reviews for delete using (is_admin());

-- Profiles: users read/update themselves; admins read/update everyone
create policy "self read profile" on profiles for select using (auth.uid() = id or is_admin());
create policy "self update profile" on profiles for update using (auth.uid() = id or is_admin());

-- Reviews: signed-in customers can create their own
create policy "customer create review" on reviews for insert with check (auth.uid() = customer_id);

-- Orders: customers see their own; admins see all
create policy "customer read own orders" on orders for select using (auth.uid() = customer_id or is_admin());
create policy "customer create own order" on orders for insert with check (auth.uid() = customer_id);
create policy "admin update orders" on orders for update using (is_admin());
create policy "read own order items" on order_items for select
  using (exists (select 1 from orders o where o.id = order_id and (o.customer_id = auth.uid() or is_admin())));
create policy "admin write order items" on order_items for all using (is_admin()) with check (is_admin());

-- Coupons: public can validate active ones at checkout, only admins manage them
create policy "public read active coupons" on coupons for select using (active = true or is_admin());

-- Wishlists: strictly private to the owner
create policy "own wishlist" on wishlists for all using (auth.uid() = customer_id) with check (auth.uid() = customer_id);

-- Newsletter: anyone can subscribe, only admins can read the list
create policy "anyone subscribes" on newsletter_subscribers for insert with check (true);
create policy "admin reads subscribers" on newsletter_subscribers for select using (is_admin());

-- ========== STORAGE ==========
-- Run once: creates a public bucket for product photography, hero banners, etc.
insert into storage.buckets (id, name, public) values ('media', 'media', true)
  on conflict (id) do nothing;

create policy "public read media" on storage.objects for select using (bucket_id = 'media');
create policy "admin upload media" on storage.objects for insert
  with check (bucket_id = 'media' and is_admin());
create policy "admin manage media" on storage.objects for update using (bucket_id = 'media' and is_admin());
create policy "admin delete media" on storage.objects for delete using (bucket_id = 'media' and is_admin());
