export default function AdminSettingsPage() {
  return (
    <div className="p-8">
      <h1 className="font-display text-3xl">Settings</h1>
      <p className="mt-2 max-w-lg text-sm text-smoke">
        Single-source CMS panel backed by the key/value `site_settings` table: navigation menu
        (`nav_items`), footer content, contact info, social links, homepage section order, and
        FAQs (`faqs`). Each panel is a small form that upserts one JSON key — add a new
        editable area by adding a new settings key, never a code deploy.
      </p>
    </div>
  );
}
