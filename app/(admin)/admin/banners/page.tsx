export default function AdminBannersPage() {
  return (
    <div className="p-8">
      <h1 className="font-display text-3xl">Promotional Banners</h1>
      <p className="mt-2 max-w-lg text-sm text-smoke">
        Manage the `banners` table (placement: homepage_hero / homepage_promo / sale_page).
        Upload imagery straight to the "media" Storage bucket; the homepage sections read
        whichever banner is `active` for their placement — no code changes required.
      </p>
    </div>
  );
}
