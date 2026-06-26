"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DishCard } from "@/components/sections/DishCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollFadeIn } from "@/components/shared/ScrollFadeIn";
import { signatureDishes } from "@/lib/data";

export function SignatureCarousel() {
  const [active, setActive] = useState(0);
  const total = signatureDishes.length;

  const prev = () => setActive((n) => (n - 1 + total) % total);
  const next = () => setActive((n) => (n + 1) % total);

  return (
    <section
      className="py-24 md:py-32 bg-kampung-wood texture-mat overflow-hidden"
      aria-label="Signature dishes"
    >
      <div className="max-w-7xl mx-auto px-6">
        <ScrollFadeIn>
          <SectionHeading
            label="What to order"
            heading="Signature Dishes"
            subheading="These are the dishes we're known for. Order at least one — then let the hidang fill the rest of the table."
            headingClassName="text-kampung-cream"
          />
        </ScrollFadeIn>

        {/* Desktop: 4-up grid */}
        <div className="hidden lg:grid grid-cols-4 gap-6 mt-16">
          {signatureDishes.map((dish, i) => (
            <DishCard key={dish.id} dish={dish} index={i} />
          ))}
        </div>

        {/* Mobile / tablet: carousel */}
        <div className="lg:hidden mt-12">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <DishCard dish={signatureDishes[active]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              aria-label="Previous dish"
              className="p-3 rounded-full border border-kampung-rattan/30 text-kampung-cream hover:bg-kampung-rattan/20 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2" role="tablist" aria-label="Dish selector">
              {signatureDishes.map((dish, i) => (
                <button
                  key={dish.id}
                  role="tab"
                  aria-selected={i === active}
                  aria-label={dish.name}
                  onClick={() => setActive(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === active
                      ? "bg-kampung-rattan w-6"
                      : "bg-kampung-cream/30"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next dish"
              className="p-3 rounded-full border border-kampung-rattan/30 text-kampung-cream hover:bg-kampung-rattan/20 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* View full menu CTA */}
        <ScrollFadeIn delay={0.2}>
          <div className="mt-16 text-center">
            <a
              href="/menu"
              className="inline-flex items-center gap-2 text-kampung-rattan hover:text-kampung-cream font-medium transition-colors border-b border-kampung-rattan/40 pb-0.5"
            >
              See the full menu
              <ChevronRight size={16} />
            </a>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
