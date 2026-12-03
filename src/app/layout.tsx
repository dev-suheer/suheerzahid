import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CursorGlow } from "@/components/layout/cursor-glow";
import "./globals.css";

// Headings: characterful grotesque. Body: highly legible humanist sans.
// Labels and code: a true developer mono. All three are variable fonts, so
// any weight is available without extra downloads.
const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const code = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://suheerzahid.com";
const TITLE = "Suheer Zahid — Full Stack Developer";
const DESCRIPTION =
  "Full stack developer in Lahore, Pakistan. I build web apps, mobile experiences and admin panels with React, Next.js and Node.js, from first commit to production.";

export const metadata: Metadata = {
  // Makes the generated opengraph-image URL absolute in link previews.
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Suheer Zahid",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@suheerzahid_",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${code.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-grid">
        <CursorGlow />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
