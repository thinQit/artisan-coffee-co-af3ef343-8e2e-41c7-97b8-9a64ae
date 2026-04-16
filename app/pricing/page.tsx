"use client";

import { motion } from "framer-motion";
import { HeroMinimal } from '@/components/blocks/HeroMinimal'
import { PricingTable } from '@/components/blocks/PricingTable'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTAGlass } from '@/components/blocks/CTAGlass'

const sectionAnim = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function PricingPage() {
  return (
    <div className="bg-background text-foreground">
      <motion.section {...sectionAnim} className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero.png" alt="Pricing hero" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative container mx-auto max-w-7xl px-4 py-20 md:py-28">
          <div className="text-white">
            <HeroMinimal
              headline="Pricing built for momentum"
              subheadline="Choose a subscription for steady drops, or book a workshop to upgrade your technique."
              primaryCta={{ label: "Shop products", href: "/product" }}
              secondaryCta={{ label: "Contact", href: "/contact" }}
              imageUrl="/images/product-3.png"
            />
          </div>
        </div>
      </motion.section>

      <motion.div {...sectionAnim}>
        <PricingTable
          headline="Subscriptions & workshops"
          subheadline="Transparent tiers for home brewers, enthusiasts, and teams."
          tiers={[
            {
              name: "Starter Drop",
              price: "$18",
              period: "/month",
              description: "One rotating single-origin bag + brew notes.",
              features: ["1x 250g bag", "Roast profile card", "Brew recipe guide"],
              ctaLabel: "Start Starter",
              ctaHref: "/contact"
            },
            {
              name: "Lab Rotation",
              price: "$34",
              period: "/month",
              description: "Two bags monthly for exploration and dialing-in.",
              features: ["2x 250g bags", "Rotation priority", "Dial-in support (email)"],
              ctaLabel: "Choose Lab Rotation",
              ctaHref: "/contact",
              highlighted: true
            },
            {
              name: "Workshop Pass",
              price: "$79",
              period: "/session",
              description: "Hands-on training for espresso or pourover.",
              features: ["90-minute session", "Recipe worksheet", "Troubleshooting map"],
              ctaLabel: "Book a session",
              ctaHref: "/contact"
            }
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <FAQAccordion
          headline="Pricing FAQ"
          items={[
            {
              question: "Can I pause or skip a month?",
              answer:
                "Yes. Contact us before your next roast date and we’ll pause or shift your shipment."
            },
            {
              question: "Do you offer team training for cafés?",
              answer:
                "Yes—team sessions are available. Send your staff size and goals and we’ll propose a plan."
            }
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <CTAGlass
          headline="Need a custom plan?"
          description="Wholesale, team training, or a tailored subscription—tell us what you need."
          ctaLabel="Talk to us"
          ctaHref="/contact"
          secondaryCtaLabel="View services"
          secondaryCtaHref="/services"
        />
      </motion.div>
    </div>
  );
}
