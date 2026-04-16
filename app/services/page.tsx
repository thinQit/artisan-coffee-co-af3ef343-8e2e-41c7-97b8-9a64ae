"use client";

import { motion } from "framer-motion";
import { HeroMinimal } from '@/components/blocks/HeroMinimal'
import { FeaturesGrid } from '@/components/blocks/FeaturesGrid'
import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { CTAGlass } from '@/components/blocks/CTAGlass'

const sectionAnim = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function ServicesPage() {
  return (
    <div className="bg-background text-foreground">
      <motion.section {...sectionAnim} className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero.png" alt="Services hero" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative container mx-auto max-w-7xl px-4 py-20 md:py-28">
          <div className="text-white">
            <HeroMinimal
              headline="Workshops & support"
              subheadline="Hands-on training and technical guidance—built for repeatable extraction at home or behind the bar."
              primaryCta={{ label: "See pricing", href: "/pricing" }}
              secondaryCta={{ label: "Contact", href: "/contact" }}
              imageUrl="/images/product-2.png"
            />
          </div>
        </div>
      </motion.section>

      <motion.div {...sectionAnim}>
        <FeaturesGrid
          badge="Services"
          headline="Choose your path"
          subheadline="From fundamentals to advanced dialing—pick a session that matches your goals."
          features={[
            {
              icon: "☕",
              title: "Espresso Dial-In",
              description:
                "Grind, ratio, yield, and time—learn a repeatable workflow to fix sour/bitter shots."
            },
            {
              icon: "💧",
              title: "Pourover Precision",
              description:
                "Flow rate, agitation, and temperature—build recipes that scale across beans."
            },
            {
              icon: "👃",
              title: "Sensory & Cupping",
              description:
                "Train your palate to identify acidity, sweetness, and defects with confidence."
            },
            {
              icon: "🏪",
              title: "Wholesale & Menu Support",
              description:
                "Rotation planning, brew guides, and staff training for cafés and studios."
            }
          ]}
        />
      </motion.div>

      <motion.section {...sectionAnim} className="py-20 md:py-28">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">How a workshop works</h2>
            <p className="mt-3 text-muted-foreground">
              A structured session designed to make improvement measurable.
            </p>
          </div>

          <div className="mt-10">
            <StickyScrollReveal
              content={[
                {
                  title: "Baseline your current cup",
                  description:
                    "We taste, measure, and identify the biggest variable holding you back.",
                  content: (
                    <img
                      src="/images/product-1.png"
                      alt="Baseline"
                      className="h-full w-full rounded-xl object-cover"
                    />
                  )
                },
                {
                  title: "Build a repeatable recipe",
                  description:
                    "Set ratio, grind range, and temperature targets you can reproduce daily.",
                  content: (
                    <img
                      src="/images/product-2.png"
                      alt="Recipe"
                      className="h-full w-full rounded-xl object-cover"
                    />
                  )
                },
                {
                  title: "Create a troubleshooting map",
                  description:
                    "Learn what to change first (and what not to touch) when flavor shifts.",
                  content: (
                    <img
                      src="/images/product-3.png"
                      alt="Troubleshooting"
                      className="h-full w-full rounded-xl object-cover"
                    />
                  )
                }
              ]}
            />
          </div>
        </div>
      </motion.section>

      <motion.div {...sectionAnim}>
        <CTAGlass
          headline="Want a custom session?"
          description="Tell us your equipment and goals—we’ll tailor a workshop for you or your team."
          ctaLabel="Request a workshop"
          ctaHref="/contact"
          secondaryCtaLabel="Browse products"
          secondaryCtaHref="/product"
        />
      </motion.div>
    </div>
  );
}
