import { AdminSidebar } from "@/components/admin/sidebar";

// NOTE: In production, gate this layout with a server-side check against
// `profiles.role === 'admin'` (see lib/supabase/server.ts) and redirect
// non-admins to /login. Omitted here since this scaffold has no live auth session.
export default function AdminSectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 pb-24">{children}</div>
    </div>
  );
}
