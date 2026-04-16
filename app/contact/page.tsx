"use client";

import { motion } from "framer-motion";
import { HeroMinimal } from '@/components/blocks/HeroMinimal'
import { ContactForm } from '@/components/blocks/ContactForm'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'

const sectionAnim = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <motion.section {...sectionAnim} className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero.png" alt="Contact hero" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative container mx-auto max-w-7xl px-4 py-20 md:py-28">
          <div className="text-white">
            <HeroMinimal
              headline="Contact Artisan Coffee Co"
              subheadline="Questions about beans, gear, workshops, or wholesale? Send a note—our team replies quickly."
              primaryCta={{ label: "Browse products", href: "/product" }}
              secondaryCta={{ label: "See pricing", href: "/pricing" }}
              imageUrl="/images/product-1.png"
            />
          </div>
        </div>
      </motion.section>

      <motion.div {...sectionAnim}>
        <ContactForm
          headline="Send an inquiry"
          subheadline="Tell us what you’re brewing and what you want to improve—we’ll recommend a bean + recipe."
          contactInfo={[
            { icon: "📧", label: "Email", value: "hello@artisancoffeeco.com" },
            { icon: "📍", label: "Studio", value: "Artisan Coffee Co — Roastery Lab (by appointment)" },
            { icon: "⏱️", label: "Response time", value: "Typically within 1–2 business days" }
          ]}
        />
      </motion.div>

      <motion.div {...sectionAnim}>
        <FAQAccordion
          headline="Contact FAQ"
          items={[
            {
              question: "Do you offer wholesale?",
              answer:
                "Yes. Send your café details, weekly volume, and preferred brew style—we’ll propose a rotation and pricing."
            },
            {
              question: "Can I book a private workshop?",
              answer:
                "Yes. Private sessions are available for teams and events. Share your group size and goals via the form."
            }
          ]}
        />
      </motion.div>
    </div>
  );
}
