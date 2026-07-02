import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Log In" };

export default function LoginPage() {
  return (
    <div className="container flex max-w-sm flex-col py-24">
      <h1 className="font-display text-4xl italic">Log In</h1>
      {/* Wire to: supabase.auth.signInWithPassword({ email, password }) */}
      <form className="mt-8 flex flex-col gap-4">
        <input className="input" type="email" placeholder="Email" required />
        <input className="input" type="password" placeholder="Password" required />
        <button type="submit" className="btn-ink mt-2">Log In</button>
      </form>
      <p className="mt-6 text-sm text-smoke">
        No account? <Link href="/register" className="underline-reveal text-ink">Create one</Link>
      </p>
    </div>
  );
}
