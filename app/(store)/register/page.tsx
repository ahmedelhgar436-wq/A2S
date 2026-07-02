import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Create Account" };

export default function RegisterPage() {
  return (
    <div className="container flex max-w-sm flex-col py-24">
      <h1 className="font-display text-4xl italic">Create Account</h1>
      {/* Wire to: supabase.auth.signUp({ email, password, options: { data: { full_name } } }) */}
      <form className="mt-8 flex flex-col gap-4">
        <input className="input" placeholder="Full Name" required />
        <input className="input" type="email" placeholder="Email" required />
        <input className="input" type="password" placeholder="Password" required />
        <button type="submit" className="btn-ink mt-2">Create Account</button>
      </form>
      <p className="mt-6 text-sm text-smoke">
        Already have an account? <Link href="/login" className="underline-reveal text-ink">Log in</Link>
      </p>
    </div>
  );
}
