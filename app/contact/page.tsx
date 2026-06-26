import type { Metadata } from "next";
import { Navbar } from "@/components/shared/Navbar";
import { MobileNav } from "@/components/shared/MobileNav";
import { Footer } from "@/components/shared/Footer";
import { ScrollFadeIn } from "@/components/shared/ScrollFadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Kampunglah @ Raja Laut — for reservations, private events, catering, and general enquiries.",
};

const hours = [
  { day: "Tuesday – Friday", lunch: "11:30 am – 3:00 pm", dinner: "6:00 pm – 10:00 pm" },
  { day: "Saturday – Sunday", lunch: "10:30 am – 3:00 pm", dinner: "6:00 pm – 10:30 pm" },
  { day: "Monday", lunch: "Closed", dinner: "" },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <MobileNav />
      <main className="pt-16">
        {/* Header */}
        <section className="py-20 md:py-28 bg-kampung-wood texture-mat">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <ScrollFadeIn>
              <p className="font-accent text-kampung-rattan text-xl mb-3">
                Say hello
              </p>
              <h1 className="font-display text-5xl md:text-6xl font-semibold text-kampung-cream leading-tight mb-6">
                Contact Us
              </h1>
              <p className="text-kampung-cream/60 leading-relaxed text-base">
                For reservations, private events, catering, and everything else
                — we're here.
              </p>
            </ScrollFadeIn>
          </div>
        </section>

        {/* Contact details + form */}
        <section className="py-16 md:py-24 bg-kampung-cream">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
              {/* Info */}
              <div className="flex flex-col gap-10">
                <ScrollFadeIn>
                  <SectionHeading
                    label="Get in touch"
                    heading="We'd love to hear from you"
                    align="left"
                  />
                </ScrollFadeIn>

                {/* Contact cards */}
                <div className="flex flex-col gap-5">
                  <ScrollFadeIn delay={0.05}>
                    <div className="flex gap-4 p-5 rounded-xl bg-white/60 border border-kampung-rattan/15">
                      <div className="w-10 h-10 rounded-full bg-kampung-rattan/15 flex items-center justify-center shrink-0">
                        <MapPin size={18} className="text-kampung-rattan" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-kampung-wood text-sm mb-1">Address</h3>
                        <address className="not-italic text-sm text-kampung-ink/65 leading-relaxed">
                          Lorong Tiong Nam 2, off Jalan Raja Laut<br />
                          50350 Kuala Lumpur, Wilayah Persekutuan
                        </address>
                        <a
                          href="https://maps.google.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-kampung-chili font-medium hover:underline mt-2 inline-block"
                        >
                          Open in Google Maps ↗
                        </a>
                      </div>
                    </div>
                  </ScrollFadeIn>

                  <ScrollFadeIn delay={0.1}>
                    <div className="flex gap-4 p-5 rounded-xl bg-white/60 border border-kampung-rattan/15">
                      <div className="w-10 h-10 rounded-full bg-kampung-rattan/15 flex items-center justify-center shrink-0">
                        <Phone size={18} className="text-kampung-rattan" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-kampung-wood text-sm mb-1">Phone</h3>
                        <a href="tel:+60326978888" className="text-sm text-kampung-ink/70 hover:text-kampung-rattan transition-colors">
                          +603 2697 8888
                        </a>
                      </div>
                    </div>
                  </ScrollFadeIn>

                  <ScrollFadeIn delay={0.15}>
                    <div className="flex gap-4 p-5 rounded-xl bg-white/60 border border-kampung-rattan/15">
                      <div className="w-10 h-10 rounded-full bg-kampung-rattan/15 flex items-center justify-center shrink-0">
                        <Mail size={18} className="text-kampung-rattan" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-kampung-wood text-sm mb-1">Email</h3>
                        <a href="mailto:hello@kampunglah.my" className="text-sm text-kampung-ink/70 hover:text-kampung-rattan transition-colors">
                          hello@kampunglah.my
                        </a>
                      </div>
                    </div>
                  </ScrollFadeIn>
                </div>

                {/* Hours table */}
                <ScrollFadeIn delay={0.2}>
                  <div className="rounded-xl bg-white/60 border border-kampung-rattan/15 overflow-hidden">
                    <div className="flex items-center gap-3 px-5 py-4 border-b border-kampung-rattan/10">
                      <Clock size={16} className="text-kampung-rattan" />
                      <h3 className="font-semibold text-kampung-wood text-sm">Opening Hours</h3>
                    </div>
                    <table className="w-full text-sm">
                      <thead className="sr-only">
                        <tr>
                          <th>Day</th>
                          <th>Lunch</th>
                          <th>Dinner</th>
                        </tr>
                      </thead>
                      <tbody>
                        {hours.map((h, i) => (
                          <tr
                            key={h.day}
                            className={`border-b border-kampung-rattan/8 last:border-0 ${h.day === "Monday" ? "text-kampung-ink/40" : ""}`}
                          >
                            <td className="px-5 py-3 font-medium text-kampung-wood">{h.day}</td>
                            <td className="px-5 py-3 text-kampung-ink/65">{h.lunch}</td>
                            <td className="px-5 py-3 text-kampung-ink/65">{h.dinner}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </ScrollFadeIn>

                {/* Catering callout */}
                <ScrollFadeIn delay={0.25}>
                  <div className="rounded-xl bg-kampung-rattan/10 border border-kampung-rattan/20 p-6">
                    <h3 className="font-display text-lg font-semibold text-kampung-wood mb-2">
                      Private Events & Catering
                    </h3>
                    <p className="text-sm text-kampung-ink/65 leading-relaxed">
                      We host weddings, corporate functions, family gatherings, and cultural events.
                      The full house seats up to 80 guests hidang-style. We also offer offsite
                      catering for larger events. Use the form to start the conversation.
                    </p>
                  </div>
                </ScrollFadeIn>
              </div>

              {/* Contact form */}
              <div>
                <ScrollFadeIn direction="right">
                  <div className="bg-white/70 rounded-2xl p-8 border border-kampung-rattan/15 shadow-sm">
                    <h2 className="font-display text-2xl font-semibold text-kampung-wood mb-6">
                      Send us a message
                    </h2>
                    <ContactForm />
                  </div>
                </ScrollFadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Map placeholder */}
        <section className="bg-kampung-cream pb-16 px-6">
          <div className="max-w-7xl mx-auto">
            <ScrollFadeIn>
              <div className="rounded-2xl overflow-hidden h-72 bg-kampung-rattan/8 border border-kampung-rattan/15 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={36} className="text-kampung-rattan/40 mx-auto mb-3" />
                  <p className="text-sm text-kampung-ink/40">
                    Map — embed Google Maps iframe here
                  </p>
                  <p className="text-xs text-kampung-ink/30 mt-1">
                    Lorong Tiong Nam 2, off Jalan Raja Laut, Kuala Lumpur
                  </p>
                </div>
              </div>
            </ScrollFadeIn>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
