"use client";

import Image from "next/image";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import { ProductForm } from "@/components/admin/product-form";
import { products as initialProducts } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [editing, setEditing] = useState<Product | undefined>(undefined);
  const [open, setOpen] = useState(false);

  function handleDelete(id: string) {
    // Wire to: supabase.from('products').delete().eq('id', id)
    setProducts((p) => p.filter((prod) => prod.id !== id));
    toast.success("Product deleted.");
  }

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl">Products</h1>
          <p className="mt-1 text-sm text-smoke">{products.length} products</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <button onClick={() => setEditing(undefined)} className="btn-ink">
              <Plus size={16} /> Add Product
            </button>
          </DialogTrigger>
          <DialogContent>
            <ProductForm product={editing} onSaved={() => setOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="border border-line">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-smoke">
              <th className="p-4 font-normal">Product</th>
              <th className="p-4 font-normal">Price</th>
              <th className="p-4 font-normal">Stock</th>
              <th className="p-4 font-normal">Status</th>
              <th className="p-4 font-normal text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const stock = p.variants.reduce((s, v) => s + v.stock, 0);
              return (
                <tr key={p.id} className="border-b border-line last:border-0">
                  <td className="flex items-center gap-3 p-4">
                    <div className="relative h-14 w-11 shrink-0 overflow-hidden bg-surface">
                      <Image src={p.images[0].url} alt={p.name} fill sizes="44px" className="object-cover" />
                    </div>
                    {p.name}
                  </td>
                  <td className="p-4">{formatPrice(p.salePriceCents ?? p.priceCents)}</td>
                  <td className="p-4">{stock === 0 ? <span className="text-smoke">Sold out</span> : stock}</td>
                  <td className="p-4">
                    <span className={`eyebrow px-2 py-1 ${p.isPublished ? "bg-ink text-paper" : "border border-line"}`}>
                      {p.isPublished ? "Live" : "Draft"}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-3">
                      <Dialog>
                        <DialogTrigger asChild>
                          <button aria-label="Edit" onClick={() => setEditing(p)}>
                            <Pencil size={15} />
                          </button>
                        </DialogTrigger>
                        <DialogContent>
                          <ProductForm product={p} onSaved={() => {}} />
                        </DialogContent>
                      </Dialog>
                      <button aria-label="Delete" onClick={() => handleDelete(p.id)}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
