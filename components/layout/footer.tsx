import Link from "next/link";
import { NewsletterForm } from "@/components/home/newsletter-form";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "New Arrivals", href: "/new-arrivals" },
      { label: "Best Sellers", href: "/best-sellers" },
      { label: "Collections", href: "/collections" },
      { label: "Sale", href: "/sale" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Size Guide", href: "/size-guide" },
      { label: "Shipping & Returns", href: "/shipping-returns" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="hairline mt-32 bg-paper">
      <div className="container grid gap-12 py-20 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <span className="font-display text-2xl tracking-[0.2em] uppercase">KOVA</span>
          <p className="eyebrow mt-4 max-w-xs normal-case tracking-normal text-smoke">
            Form over noise. Considered clothing for people who dress with intent.
          </p>
          <div className="mt-8 max-w-sm">
            <NewsletterForm />
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 className="eyebrow mb-5">{col.title}</h4>
            <ul className="flex flex-col gap-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="underline-reveal text-sm text-ink/80">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="hairline container flex flex-col items-center justify-between gap-4 py-8 text-xs text-smoke md:flex-row">
        <p>© {new Date().getFullYear()} KOVA Studio. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="underline-reveal">Instagram</a>
          <a href="#" className="underline-reveal">TikTok</a>
          <a href="#" className="underline-reveal">Pinterest</a>
        </div>
      </div>
    </footer>
  );
}
