"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Package, ShoppingCart, Users, Star, Ticket,
  Image as ImageIcon, LayoutTemplate, Settings, ArrowLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Collections", href: "/admin/collections", icon: LayoutTemplate },
  { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { label: "Customers", href: "/admin/customers", icon: Users },
  { label: "Reviews", href: "/admin/reviews", icon: Star },
  { label: "Coupons", href: "/admin/coupons", icon: Ticket },
  { label: "Banners", href: "/admin/banners", icon: ImageIcon },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 border-r border-line md:block">
      <div className="flex h-20 items-center border-b border-line px-6">
        <span className="font-display text-xl tracking-widest uppercase">KOVA</span>
        <span className="eyebrow ml-2 text-smoke">Admin</span>
      </div>
      <nav className="flex flex-col gap-1 p-4">
        {LINKS.map((link) => {
          const active = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition-colors",
                active ? "bg-ink text-paper" : "text-ink/80 hover:bg-surface"
              )}
            >
              <Icon size={16} />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4">
        <Link href="/" className="flex items-center gap-2 text-sm text-smoke">
          <ArrowLeft size={14} /> Back to store
        </Link>
      </div>
    </aside>
  );
}
