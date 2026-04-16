"use client";

import { motion } from "framer-motion";
import { HeroMinimal } from '@/components/blocks/HeroMinimal'
import { GalleryMasonry } from '@/components/blocks/GalleryMasonry'
import { HoverEffect } from '@/components/ui/effects/HoverEffect'
import { CTAGlass } from '@/components/blocks/CTAGlass'

const sectionAnim = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function PortfolioPage() {
  return (
    <div className="bg-background text-foreground">
      <motion.section {...sectionAnim} className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero.png" alt="Portfolio hero" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative container mx-auto max-w-7xl px-4 py-20 md:py-28">
          <div className="text-white">
            <HeroMinimal
              headline="Projects & experiments"
              subheadline="A gallery of roast drops, brew experiments, and workshop moments—documented like an editorial lab notebook."
              primaryCta={{ label: "Shop products", href: "/product" }}
              secondaryCta={{ label: "Contact", href: "/contact" }}
              imageUrl="/images/product-1.png"
            />
          </div>
        </div>
      </motion.section>

      <motion.section {...sectionAnim} className="py-20 md:py-28">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Highlights</h2>
            <p className="mt-3 text-muted-foreground">
              Short stories that show how we think—process, measurement, and taste.
            </p>
          </div>

          <div className="mt-10">
            <HoverEffect
              items={[
                {
                  title: "Extraction Guide: Sweetness First",
                  description:
                    "A step-by-step method to stabilize sweetness before chasing acidity.",
                  link: "/services"
                },
                {
                  title: "Roast Profile: Indigo Curve",
                  description:
                    "How we tune development to keep fruit notes clean and structured.",
                  link: "/about"
                },
                {
                  title: "Workshop: Espresso Troubleshooting Map",
                  description:
                    "A simple decision tree for sour, bitter, thin, or harsh shots.",
                  link: "/pricing"
                }
              ]}
            />
          </div>
        </div>
      </motion.section>

      <motion.div {...sectionAnim}>
        <GalleryMasonry
          headline="Gallery"
          subheadline="A rotating set of images from our collection and sessions."
          images={[
            { url: "/images/product-2.png", alt: "Gallery image 1", caption: "Single-origin drop" },
            { url: "/images/product-3.png", alt: "Gallery image 2", caption: "Brew gear detail" },
            { url: "/images/product-3.png", alt: "Gallery image 3", caption: "Workshop setup" },
            { url: "/images/product-1.png", alt: "Gallery image 4", caption: "Recipe notes" }
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <CTAGlass
          headline="Want to collaborate?"
          description="We love partnerships—cafés, studios, and creators. Let’s build something precise and beautiful."
          ctaLabel="Get in touch"
          ctaHref="/contact"
          secondaryCtaLabel="View products"
          secondaryCtaHref="/product"
        />
      </motion.div>
    </div>
  );
}
