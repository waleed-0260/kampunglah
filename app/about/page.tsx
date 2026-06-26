import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/shared/Navbar";
import { MobileNav } from "@/components/shared/MobileNav";
import { Footer } from "@/components/shared/Footer";
import { ScrollFadeIn } from "@/components/shared/ScrollFadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The story of Kampunglah @ Raja Laut — a restored Malay timber kampung house, its architecture, and the culinary heritage of Negeri Sembilan and the East Coast.",
};

const sections = [
  {
    label: "The house",
    heading: "Built the old way",
    body: [
      "This house was already old when Kuala Lumpur was still finding itself. Raised on timber stilts, its walls are panels of selected hardwood, its windows the louvred tebar layar screens that Malay carpenters perfected over centuries — designed not just for beauty but for the kampung climate, letting in the breeze and the afternoon light while keeping out the afternoon rain.",
      "When we found it, it had been empty for years. The timber was sound but the house had gone quiet. We spent the better part of two years restoring it — not renovating it into something new, but returning it to what it had been. The beams are the original beams. The floor creaks the same way it always did.",
    ],
    image: "/images/placeholder.svg",
    imageAlt: "Kampunglah exterior — restored Malay timber kampung house with tebar layar screens",
    imageFirst: false,
  },
  {
    label: "The food",
    heading: "Negeri Sembilan and the East Coast",
    body: [
      "Our kitchen draws from two distinct Malay culinary traditions. The first is Negeri Sembilan — the state of our founder's family, where the food is defined by one ingredient above all others: cili padi. The birds eye chilli. Negeri Sembilan cooking is golden and fierce. The masak lemak cili api is its most famous expression: coconut milk, fresh turmeric, and so many small chillies that the gravy glows.",
      "The second tradition is the East Coast — Terengganu, Kelantan, Pahang. Softer in some ways, richer in others. Nasi dagang. Keropok lekor. Patin tempoyak, where the fish is cooked in fermented durian and the result is something that has no equivalent. These are the two lines of the menu, running side by side, sharing the same table.",
    ],
    image: "/images/placeholder.svg",
    imageAlt: "Open kitchen — cooks preparing hidang dishes over a wood fire",
    imageFirst: true,
  },
  {
    label: "The philosophy",
    heading: "Hidang — the way food should be",
    body: [
      "Hidang means the food arrives all at once. Not course by course, not one plate at a time, but everything together — the way a Malay grandmother lays the table for a family meal. Rice in the centre, surrounded by gravies, vegetables, sambals, ulam. You take what you want. You refill when you're running low. You eat until you're full.",
      "We serve this way because it's the right way to eat Malay food. The dishes here are designed to be eaten together — a bit of masak lemak over rice, a sprig of ulam raja dipped in sambal belacan, a bite of ayam goreng between mouthfuls. The flavours talk to each other. That conversation is the meal.",
    ],
    image: "/images/placeholder.svg",
    imageAlt: "Full hidang spread viewed from above — ten dishes around a centre of white rice",
    imageFirst: false,
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <MobileNav />
      <main className="pt-16">
        {/* Hero */}
        <section className="relative py-28 md:py-36 bg-kampung-wood texture-mat overflow-hidden">
          <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
            <ScrollFadeIn>
              <p className="font-accent text-kampung-rattan text-xl mb-3">
                Who we are
              </p>
              <h1 className="font-display text-5xl md:text-6xl font-semibold text-kampung-cream leading-tight mb-6">
                Our Story
              </h1>
              <p className="text-kampung-cream/65 leading-relaxed text-base md:text-lg">
                A house that remembers. A kitchen that doesn't forget where it
                came from.
              </p>
            </ScrollFadeIn>
          </div>
        </section>

        {/* Opening quote */}
        <section className="bg-kampung-cream py-16 md:py-20">
          <div className="max-w-3xl mx-auto px-6">
            <ScrollFadeIn>
              <blockquote className="text-center">
                <p className="font-display text-2xl md:text-3xl font-medium text-kampung-wood leading-relaxed">
                  "We didn't build a restaurant that looks like a kampung house.
                  <br />
                  <span className="text-kampung-rattan">We restored a kampung house</span>{" "}
                  and started cooking in it."
                </p>
              </blockquote>
            </ScrollFadeIn>
          </div>
        </section>

        {/* Alternating story sections */}
        {sections.map((sec, i) => (
          <section
            key={sec.label}
            className={`py-20 md:py-28 ${i % 2 === 1 ? "bg-kampung-cream" : "bg-kampung-leaf/5 texture-mat"}`}
            aria-labelledby={`section-${i}-heading`}
          >
            <div className="max-w-7xl mx-auto px-6">
              <div
                className={`grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20 items-center ${
                  sec.imageFirst ? "" : ""
                }`}
              >
                {/* Text */}
                <div className={`flex flex-col gap-8 ${sec.imageFirst ? "lg:order-last" : ""}`}>
                  <ScrollFadeIn direction={sec.imageFirst ? "right" : "left"}>
                    <SectionHeading
                      label={sec.label}
                      heading={sec.heading}
                      align="left"
                    />
                  </ScrollFadeIn>
                  {sec.body.map((para, j) => (
                    <ScrollFadeIn
                      key={j}
                      delay={0.1 + j * 0.08}
                      direction={sec.imageFirst ? "right" : "left"}
                    >
                      <p className="text-kampung-ink/70 leading-relaxed text-base md:text-lg">
                        {para}
                      </p>
                    </ScrollFadeIn>
                  ))}
                </div>

                {/* Image */}
                <ScrollFadeIn direction={sec.imageFirst ? "left" : "right"}>
                  <div className="relative h-[400px] md:h-[520px] rounded-2xl overflow-hidden shadow-lg">
                    <Image
                      src={sec.image}
                      alt={sec.imageAlt}
                      fill
                      unoptimized
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-kampung-wood/10" />
                  </div>
                </ScrollFadeIn>
              </div>
            </div>
          </section>
        ))}

        {/* Private events callout */}
        <section className="py-20 bg-kampung-rattan/10 texture-mat">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <ScrollFadeIn>
              <SectionHeading
                label="Private events"
                heading="The house is yours"
                subheading="Kampunglah is available for private bookings — weddings, corporate lunches, family gatherings, cultural events. The space seats up to 80 guests for a full hidang."
              />
            </ScrollFadeIn>
            <ScrollFadeIn delay={0.1}>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="px-8 py-4 rounded-lg bg-kampung-chili text-white font-medium text-sm hover:bg-kampung-chili/90 transition-colors"
                >
                  Enquire About Private Events
                </a>
                <a
                  href="/reservations"
                  className="px-8 py-4 rounded-lg border border-kampung-wood/30 text-kampung-wood font-medium text-sm hover:bg-kampung-wood/5 transition-colors"
                >
                  Reserve a Regular Table
                </a>
              </div>
            </ScrollFadeIn>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
