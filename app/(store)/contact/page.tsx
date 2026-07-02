import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="container max-w-lg py-20">
      <h1 className="font-display text-4xl italic">Contact</h1>
      <p className="mt-3 text-sm text-smoke">We reply within one business day.</p>
      <form className="mt-8 flex flex-col gap-4">
        <input className="input" placeholder="Name" required />
        <input className="input" type="email" placeholder="Email" required />
        <textarea className="input resize-none" rows={5} placeholder="Message" required />
        <button type="submit" className="btn-ink w-fit">Send Message</button>
      </form>
      <div className="mt-12 border-t border-line pt-8 text-sm text-smoke">
        <p>hello@kova-studio.example</p>
        <p className="mt-1">+1 (555) 010-2938</p>
      </div>
    </div>
  );
}
