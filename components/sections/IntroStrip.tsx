"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ScrollFadeIn } from "@/components/shared/ScrollFadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";

const images = [
  {
    src: "/images/placeholder.svg",
    alt: "Restored Malay timber kampung house exterior at golden hour",
    className: "row-span-2",
  },
  {
    src: "/images/placeholder.svg",
    alt: "Hidang spread on the communal long table",
    className: "",
  },
  {
    src: "/images/placeholder.svg",
    alt: "Louvred tebar layar windows — warm kampung afternoon light",
    className: "",
  },
];

export function IntroStrip() {
  return (
    <section className="py-24 md:py-32 bg-kampung-cream texture-mat" aria-labelledby="intro-heading">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          {/* Text */}
          <div className="flex flex-col gap-8">
            <ScrollFadeIn>
              <SectionHeading
                label="Come, sit, eat together"
                heading="A village home, rebuilt in the city"
                align="left"
              />
            </ScrollFadeIn>

            <ScrollFadeIn delay={0.1}>
              <p className="text-kampung-ink/75 leading-relaxed text-base md:text-lg">
                Step through our gate and you're no longer in Chow Kit. You're
                somewhere between the coconut palms and the open kitchen, in a
                Malay village that used to exist on this very street. This house
                was built the old way — timber and louvre, wide veranda, shared
                table.
              </p>
            </ScrollFadeIn>

            <ScrollFadeIn delay={0.18}>
              <p className="text-kampung-ink/75 leading-relaxed text-base md:text-lg">
                The food is the same philosophy. Recipes from Negeri Sembilan,
                dishes from the East Coast, all brought out together the hidang
                way — not one plate at a time, but everything at once, for
                everyone. Reach across. Try a bit of everything. Eat slowly.
              </p>
            </ScrollFadeIn>

            <ScrollFadeIn delay={0.26}>
              <div className="flex items-center gap-6 pt-2">
                <div className="text-center">
                  <p className="font-display text-3xl font-semibold text-kampung-wood">10+</p>
                  <p className="text-xs text-kampung-ink/50 mt-1 uppercase tracking-wider">Years of heritage</p>
                </div>
                <div className="w-px h-12 bg-kampung-rattan/30" />
                <div className="text-center">
                  <p className="font-display text-3xl font-semibold text-kampung-wood">2</p>
                  <p className="text-xs text-kampung-ink/50 mt-1 uppercase tracking-wider">Regional traditions</p>
                </div>
                <div className="w-px h-12 bg-kampung-rattan/30" />
                <div className="text-center">
                  <p className="font-display text-3xl font-semibold text-kampung-wood">1</p>
                  <p className="text-xs text-kampung-ink/50 mt-1 uppercase tracking-wider">Shared table</p>
                </div>
              </div>
            </ScrollFadeIn>
          </div>

          {/* Image grid */}
          <div className="grid grid-cols-2 grid-rows-2 gap-3 h-[480px]">
            {images.map((img, i) => (
              <motion.div
                key={img.src + i}
                className={`relative overflow-hidden rounded-xl bg-kampung-rattan/10 ${
                  i === 0 ? "row-span-2" : ""
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.85,
                  delay: 0.1 + i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
