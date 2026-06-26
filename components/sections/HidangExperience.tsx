"use client";

import Image from "next/image";
import { ScrollFadeIn } from "@/components/shared/ScrollFadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Everything comes out together",
    description:
      "When you order hidang, the kitchen doesn't trickle dishes out one by one. Everything arrives at once — rice, gravy, ulam, sambal, sides — laid across the table.",
  },
  {
    number: "02",
    title: "You help yourself",
    description:
      "There's no prescribed order. Scoop what you want, how much you want. Mix your gravies onto the rice. Eat the ulam raw between bites. This is kampung eating.",
  },
  {
    number: "03",
    title: "Share, refill, eat slowly",
    description:
      "Food is replenished as you go. The point is the table — the conversation, the reaching, the communal hunger. No rush. Take your time.",
  },
];

export function HidangExperience() {
  return (
    <section
      className="py-24 md:py-32 bg-kampung-cream"
      aria-labelledby="hidang-heading"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          {/* Image */}
          <ScrollFadeIn direction="left" className="order-last lg:order-first">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/placeholder.svg"
                alt="Hidang spread — all dishes brought out together on the communal table"
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Warm overlay */}
              <div className="absolute inset-0 bg-kampung-wood/10" />
              {/* Quote overlay */}
              <div className="absolute bottom-8 left-8 right-8">
                <blockquote className="font-display text-2xl text-white leading-snug drop-shadow-lg">
                  "Makan beramai-ramai —<br />
                  <span className="font-accent text-kampung-rattan text-xl">
                    eat together
                  </span>"
                </blockquote>
              </div>
            </div>
          </ScrollFadeIn>

          {/* Text */}
          <div className="flex flex-col gap-10">
            <ScrollFadeIn direction="right">
              <SectionHeading
                label="How we serve"
                heading="The Hidang Experience"
                subheading="Hidang isn't just a serving style. It's a philosophy — one that insists the meal belongs to everyone at the table."
                align="left"
              />
            </ScrollFadeIn>

            <div className="flex flex-col gap-8">
              {steps.map((step, i) => (
                <ScrollFadeIn key={step.number} delay={i * 0.1} direction="right">
                  <div className="flex gap-5">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-kampung-rattan/15 flex items-center justify-center">
                      <span className="font-display text-sm font-semibold text-kampung-rattan">
                        {step.number}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-kampung-wood mb-1.5">
                        {step.title}
                      </h3>
                      <p className="text-kampung-ink/65 text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </ScrollFadeIn>
              ))}
            </div>

            <ScrollFadeIn delay={0.3} direction="right">
              <p className="text-sm text-kampung-ink/50 italic border-l-2 border-kampung-rattan/40 pl-4">
                Hidang is best for groups of 4 or more. Reservations recommended
                — call us to discuss set hidang packages for larger gatherings.
              </p>
            </ScrollFadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
