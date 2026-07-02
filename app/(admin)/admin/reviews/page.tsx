export default function AdminReviewsPage() {
  return (
    <div className="p-8">
      <h1 className="font-display text-3xl">Reviews</h1>
      <p className="mt-2 max-w-lg text-sm text-smoke">
        Approve, feature, or remove customer reviews from the `reviews` table. Mirrors the
        Products table pattern with an added "Verified Buyer" toggle.
      </p>
    </div>
  );
}
