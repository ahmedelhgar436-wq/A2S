export default function AdminCollectionsPage() {
  return (
    <div className="p-8">
      <h1 className="font-display text-3xl">Collections</h1>
      <p className="mt-2 max-w-lg text-sm text-smoke">
        Create unlimited collections (seasonal drops, capsules, etc.) by adding rows to
        `collections`, then attach products via `product_collections`. Toggling `is_featured`
        controls the homepage Featured Collection block.
      </p>
    </div>
  );
}
