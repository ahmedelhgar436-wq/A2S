"use client";

import { useState } from "react";
import { toast } from "sonner";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Wire to: supabase.from('newsletter_subscribers').insert({ email })
    await new Promise((r) => setTimeout(r, 600));
    toast.success("You're on the list.");
    setEmail("");
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex border-b border-line pb-2">
      <input
        type="email"
        required
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full bg-transparent text-sm placeholder:text-smoke focus:outline-none"
      />
      <button
        type="submit"
        disabled={loading}
        className="eyebrow shrink-0 disabled:opacity-50"
      >
        {loading ? "..." : "Join"}
      </button>
    </form>
  );
}
