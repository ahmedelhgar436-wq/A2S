import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "sonner";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kova.example.com"),
  title: { default: "KOVA — Form Over Noise", template: "%s · KOVA" },
  description:
    "KOVA is a minimal luxury streetwear studio: structured essentials, technical outerwear, and considered accessories built to last past the season.",
  keywords: ["KOVA", "minimal streetwear", "luxury fashion", "premium clothing"],
  openGraph: {
    title: "KOVA — Form Over Noise",
    description: "Minimal luxury streetwear. Structured essentials, made to last.",
    type: "website",
    siteName: "KOVA",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable} font-body antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Navbar />
          <main className="min-h-screen pt-20">{children}</main>
          <Footer />
          <Toaster position="bottom-center" toastOptions={{ style: { borderRadius: 0 } }} />
        </ThemeProvider>
      </body>
    </html>
  );
}
