"use client";

import { motion } from "framer-motion";
import { HeroMinimal } from '@/components/blocks/HeroMinimal'
import { StatsCounter } from '@/components/blocks/StatsCounter'
import { TeamGrid } from '@/components/blocks/TeamGrid'
import { TestimonialsAnimated } from '@/components/blocks/TestimonialsAnimated'
import { CTAGlass } from '@/components/blocks/CTAGlass'

const sectionAnim = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <motion.section {...sectionAnim} className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero.png" alt="About hero" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative container mx-auto max-w-7xl px-4 py-20 md:py-28">
          <div className="text-white">
            <HeroMinimal
              headline="A roastery built like a lab"
              subheadline="Artisan Coffee Co blends editorial design with technical rigor—so every cup is explainable, repeatable, and worth sharing."
              primaryCta={{ label: "Explore products", href: "/product" }}
              secondaryCta={{ label: "Contact", href: "/contact" }}
              imageUrl="/images/product-2.png"
            />
          </div>
        </div>
      </motion.section>

      <motion.div {...sectionAnim}>
        <StatsCounter
          bgColor="bg-foreground text-background"
          stats={[
            { value: "100%", label: "Single-origin focus" },
            { value: "3", label: "Core brew styles", suffix: "" },
            { value: "12+", label: "Workshop modules" },
            { value: "Small", label: "Batch roasting" }
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <TeamGrid
          headline="The people behind the profiles"
          subheadline="A small team obsessed with clarity, sweetness, and the science of extraction."
          members={[
            {
              name: "Roast Lead",
              title: "Profile & QA",
              bio: "Builds roast curves for sweetness and definition; validates with cupping and brew tests.",
              imageUrl: "/images/product-3.png"
            },
            {
              name: "Workshop Host",
              title: "Education",
              bio: "Turns complex variables into simple habits—ratio, grind, temperature, and flow.",
              imageUrl: "/images/product-2.png"
            },
            {
              name: "Gear Curator",
              title: "Equipment",
              bio: "Selects tools that improve repeatability and reduce friction in daily brewing.",
              imageUrl: "/images/product-2.png"
            }
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <TestimonialsAnimated
          headline="Why we do it"
          subheadline="Because coffee should be both art and evidence."
          testimonials={[
            {
              quote:
                "When the notes match the cup, you trust the process—and you keep experimenting.",
              name: "Customer",
              designation: "Subscriber",
              src: "/images/product-1.png"
            },
            {
              quote:
                "The workshop didn’t just teach recipes—it taught how to think about extraction.",
              name: "Attendee",
              designation: "Workshop student",
              src: "/images/product-2.png"
            }
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <CTAGlass
          headline="Come taste it in person"
          description="Join a workshop session or reach out for wholesale and café partnerships."
          ctaLabel="View services"
          ctaHref="/services"
          secondaryCtaLabel="Contact"
          secondaryCtaHref="/contact"
        />
      </motion.div>
    </div>
  );
}
