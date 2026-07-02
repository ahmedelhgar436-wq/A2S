"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "@/types";
import { DialogTitle, DialogDescription } from "@/components/ui/dialog";

export function ProductForm({ product, onSaved }: { product?: Product; onSaved: () => void }) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Wire to Supabase, e.g.:
    // const fd = new FormData(e.currentTarget);
    // await supabase.from('products').upsert({ id: product?.id, name: fd.get('name'), ... });
    // Images go through supabase.storage.from('media').upload(...) then product_images insert.
    await new Promise((r) => setTimeout(r, 500));
    toast.success(product ? "Product updated." : "Product created.");
    setLoading(false);
    onSaved();
  }

  return (
    <>
      <DialogTitle>{product ? "Edit Product" : "New Product"}</DialogTitle>
      <DialogDescription>
        {product ? `Editing ${product.name}` : "Fill in the details below — all fields are editable later."}
      </DialogDescription>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <Field label="Product Name">
          <input name="name" defaultValue={product?.name} required className="input" />
        </Field>
        <Field label="Slug">
          <input name="slug" defaultValue={product?.slug} required className="input" />
        </Field>
        <Field label="Description">
          <textarea name="description" defaultValue={product?.description} rows={3} className="input resize-none" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Price (USD)">
            <input name="price" type="number" step="0.01" defaultValue={product ? product.priceCents / 100 : undefined} required className="input" />
          </Field>
          <Field label="Sale Price (optional)">
            <input name="salePrice" type="number" step="0.01" defaultValue={product?.salePriceCents ? product.salePriceCents / 100 : undefined} className="input" />
          </Field>
        </div>
        <Field label="Product Images">
          <input name="images" type="file" multiple accept="image/*" className="input" />
          <p className="mt-1 text-xs text-smoke">Uploads to Supabase Storage bucket "media".</p>
        </Field>
        <div className="grid grid-cols-3 gap-3 pt-2">
          <Checkbox name="isNewArrival" label="New Arrival" defaultChecked={product?.isNewArrival} />
          <Checkbox name="isBestSeller" label="Best Seller" defaultChecked={product?.isBestSeller} />
          <Checkbox name="isPublished" label="Published" defaultChecked={product?.isPublished ?? true} />
        </div>

        <button type="submit" disabled={loading} className="btn-ink mt-4 disabled:opacity-60">
          {loading ? "Saving..." : "Save Product"}
        </button>
      </form>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block">{label}</span>
      {children}
    </label>
  );
}

function Checkbox({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="h-4 w-4 accent-ink" />
      {label}
    </label>
  );
}
