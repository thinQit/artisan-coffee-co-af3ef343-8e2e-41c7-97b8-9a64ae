"use client";

import { motion } from "framer-motion";

import { HeroMinimal } from '@/components/blocks/HeroMinimal'
import { LogoCloud } from '@/components/blocks/LogoCloud'
import { FeaturesGrid } from '@/components/blocks/FeaturesGrid'
import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { TestimonialsAnimated } from '@/components/blocks/TestimonialsAnimated'
import { CTAGlass } from '@/components/blocks/CTAGlass'
import { NewsletterSignup } from '@/components/blocks/NewsletterSignup'

const sectionAnim = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero.png"
            alt="Artisan Coffee Co hero"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/70" />
        </div>

        <div className="relative">
          <div className="container mx-auto max-w-7xl px-4 py-20 md:py-32">
            <motion.div {...sectionAnim}>
              <div className="text-white">
                <HeroMinimal
                  headline="Hii sankalp here"
                  subheadline="Artisan Coffee Co is a premium roastery built like a flavor lab—single-origin beans, precision gear, and workshops that turn curiosity into craft."
                  primaryCta={{ label: "Browse products", href: "/product" }}
                  secondaryCta={{ label: "Book a workshop", href: "/services" }}
                  imageUrl="/images/product-1.png"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust / Logos */}
      <motion.div {...sectionAnim}>
        <LogoCloud
          headline="Trusted by cafés, studios, and home brewers"
          logos={[
            { name: "Partner 1", imageUrl: "/images/product-2.png" },
            { name: "Partner 2", imageUrl: "/images/product-3.png" },
            { name: "Partner 3", imageUrl: "/images/product-3.png" },
            { name: "Partner 4", imageUrl: "/images/product-3.png" }
          ]}
        />
      </motion.div>

      {/* Features */}
      <motion.div {...sectionAnim}>
        <FeaturesGrid
          badge="The Technical Alchemist"
          headline="Coffee, engineered for clarity"
          subheadline="No clichés—just clean sourcing, transparent roast profiles, and gear that makes repeatable cups."
          features={[
            {
              icon: "🧪",
              title: "Roast profiles you can read",
              description:
                "Altitude, process, and tasting notes presented like a lab report—so you can dial in faster."
            },
            {
              icon: "🌍",
              title: "Single-origin, always traceable",
              description:
                "We prioritize farms and lots with clear provenance and consistent post-harvest practices."
            },
            {
              icon: "⚙️",
              title: "Brew gear that earns its place",
              description:
                "Curated grinders, drippers, kettles, and scales—selected for repeatability and longevity."
            },
            {
              icon: "🎓",
              title: "Workshops that level you up",
              description:
                "Hands-on training for espresso, pourover, and sensory—built for beginners and pros."
            }
          ]}
        />
      </motion.div>

      {/* Process / Sticky reveal */}
      <motion.section {...sectionAnim} className="py-20 md:py-28">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              From green to cup—repeatable, not random
            </h2>
            <p className="mt-3 text-muted-foreground">
              A simple workflow that keeps quality consistent across every bag.
            </p>
          </div>

          <div className="mt-10">
            <StickyScrollReveal
              content={[
                {
                  title: "Source with intent",
                  description:
                    "We select lots for clarity and character—then document what matters: varietal, altitude, and process.",
                  content: (
                    <img
                      src="/images/product-2.png"
                      alt="Sourcing"
                      className="h-full w-full rounded-xl object-cover"
                    />
                  )
                },
                {
                  title: "Roast for structure",
                  description:
                    "Profiles are tuned for sweetness and definition—so your brew variables actually behave.",
                  content: (
                    <img
                      src="/images/product-3.png"
                      alt="Roasting"
                      className="h-full w-full rounded-xl object-cover"
                    />
                  )
                },
                {
                  title: "Brew with precision",
                  description:
                    "Guides and workshops help you lock grind, ratio, and temperature—then iterate with confidence.",
                  content: (
                    <img
                      src="/images/product-1.png"
                      alt="Brewing"
                      className="h-full w-full rounded-xl object-cover"
                    />
                  )
                }
              ]}
            />
          </div>
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.div {...sectionAnim}>
        <TestimonialsAnimated
          headline="What customers say"
          subheadline="Clean cups. Clear notes. Consistent results."
          testimonials={[
            {
              quote:
                "The roast notes read like a spec sheet—in the best way. Dialing in took half the time.",
              name: "Avery",
              designation: "Home brewer",
              src: "/images/product-1.png"
            },
            {
              quote:
                "We switched our retail shelf to Artisan Coffee Co and saw fewer returns and more repeat buyers.",
              name: "Jordan",
              designation: "Café manager",
              src: "/images/product-1.png"
            },
            {
              quote:
                "The workshop made espresso finally click. Practical, technical, and fun.",
              name: "Sam",
              designation: "Workshop attendee",
              src: "/images/product-2.png"
            }
          ]}
        />
      </motion.div>

      {/* CTA */}
      <motion.div {...sectionAnim}>
        <CTAGlass
          headline="Ready to taste the difference?"
          description="Explore single-origin drops, precision brew gear, and workshops designed to sharpen your craft."
          ctaLabel="Shop the collection"
          ctaHref="/product"
          secondaryCtaLabel="Contact us"
          secondaryCtaHref="/contact"
        />
      </motion.div>

      {/* Newsletter */}
      <motion.div {...sectionAnim}>
        <NewsletterSignup
          headline="Get drop alerts + brew notes"
          subheadline="New origins, workshop dates, and extraction guides—sent occasionally."
          buttonLabel="Subscribe"
        />
      </motion.div>
    </div>
  );
}
