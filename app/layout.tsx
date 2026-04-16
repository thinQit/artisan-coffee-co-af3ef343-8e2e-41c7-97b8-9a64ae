import type { Metadata } from "next";
import "./globals.css";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";

import { NavbarGlass } from '@/components/blocks/NavbarGlass'
import { FooterMultiColumn } from '@/components/blocks/FooterMultiColumn'

const heading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap"
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Artisan Coffee Co",
  description:
    "A premium coffee roastery for single-origin beans, brewing equipment, and workshops."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <div className="fixed top-0 left-0 right-0 w-full z-50">
          <NavbarGlass
            logo="/images/logo.png"
            navItems={[
              { label: "About", href: "/about" },
              { label: "Services", href: "/services" },
              { label: "Pricing", href: "/pricing" },
              { label: "Contact", href: "/contact" },
              { label: "Portfolio", href: "/portfolio" }
            ]}
            ctaLabel="Shop"
            ctaHref="/product"
          />
        </div>

        <main className="pt-20">{children}</main>

        <FooterMultiColumn
          brand="Artisan Coffee Co"
          description="A premium coffee roastery blending technical precision with editorial craft—single-origin beans, brewing equipment, and hands-on workshops."
          columns={[
            {
              title: "Explore",
              links: [
                { label: "Home", href: "/" },
                { label: "Product", href: "/product" },
                { label: "Portfolio", href: "/portfolio" }
              ]
            },
            {
              title: "Company",
              links: [
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Pricing", href: "/pricing" }
              ]
            },
            {
              title: "Support",
              links: [
                { label: "Contact", href: "/contact" },
                { label: "Shipping & Returns", href: "/contact" },
                { label: "Workshops", href: "/services" }
              ]
            }
          ]}
          copyright={`© ${new Date().getFullYear()} Artisan Coffee Co. All rights reserved.`}
          logoUrl="/images/logo.png"
        />
      </body>
    </html>
  );
}
