"use client";

import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/shared/SocialIcons";
import { ScrollFadeIn } from "@/components/shared/ScrollFadeIn";
import { SectionHeading } from "@/components/shared/SectionHeading";

const hours = [
  { day: "Tuesday – Friday", time: "11:30 am – 3:00 pm · 6:00 pm – 10:00 pm" },
  { day: "Saturday – Sunday", time: "10:30 am – 3:00 pm · 6:00 pm – 10:30 pm" },
  { day: "Monday", time: "Closed" },
];

export function VisitUs() {
  return (
    <section
      className="py-24 md:py-32 bg-kampung-leaf/8 texture-mat"
      aria-labelledby="visit-heading"
    >
      <div className="max-w-7xl mx-auto px-6">
        <ScrollFadeIn>
          <SectionHeading
            label="Come find us"
            heading="Visit Kampunglah"
            subheading="We're off Jalan Raja Laut in Chow Kit — look for the timber gate and the smell of rempah."
          />
        </ScrollFadeIn>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Address */}
          <ScrollFadeIn delay={0.05} className="bg-white/70 rounded-2xl p-8 border border-kampung-rattan/15">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-kampung-rattan/15 flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-kampung-rattan" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-kampung-wood mb-3">
                  Address
                </h3>
                <address className="not-italic text-kampung-ink/70 text-sm leading-relaxed">
                  Lorong Tiong Nam 2<br />
                  off Jalan Raja Laut<br />
                  50350 Kuala Lumpur<br />
                  Wilayah Persekutuan
                </address>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-4 text-xs text-kampung-chili font-medium hover:underline"
                >
                  Open in Google Maps ↗
                </a>
              </div>
            </div>
          </ScrollFadeIn>

          {/* Hours */}
          <ScrollFadeIn delay={0.1} className="bg-white/70 rounded-2xl p-8 border border-kampung-rattan/15">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-kampung-rattan/15 flex items-center justify-center shrink-0">
                <Clock size={18} className="text-kampung-rattan" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-kampung-wood mb-3">
                  Opening Hours
                </h3>
                <ul className="flex flex-col gap-2">
                  {hours.map((h) => (
                    <li key={h.day} className="text-sm">
                      <span className="font-medium text-kampung-wood">{h.day}</span>
                      <br />
                      <span className={h.day === "Monday" ? "text-kampung-chili/80" : "text-kampung-ink/65"}>
                        {h.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollFadeIn>

          {/* Contact */}
          <ScrollFadeIn delay={0.15} className="bg-white/70 rounded-2xl p-8 border border-kampung-rattan/15">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-kampung-rattan/15 flex items-center justify-center shrink-0">
                <Phone size={18} className="text-kampung-rattan" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-kampung-wood mb-3">
                  Get in Touch
                </h3>
                <p className="text-sm text-kampung-ink/70 mb-4">
                  For reservations, private events, and catering enquiries:
                </p>
                <a
                  href="tel:+60326978888"
                  className="block font-medium text-kampung-wood hover:text-kampung-rattan transition-colors text-sm mb-2"
                >
                  +603 2697 8888
                </a>
                <a
                  href="mailto:hello@kampunglah.my"
                  className="block text-kampung-wood/70 hover:text-kampung-rattan transition-colors text-sm mb-5"
                >
                  hello@kampunglah.my
                </a>
                <div className="flex gap-3">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-kampung-ink/50 hover:text-kampung-rattan transition-colors">
                    <InstagramIcon size={18} />
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-kampung-ink/50 hover:text-kampung-rattan transition-colors">
                    <FacebookIcon size={18} />
                  </a>
                </div>
              </div>
            </div>
          </ScrollFadeIn>
        </div>

        {/* Map placeholder */}
        <ScrollFadeIn delay={0.2}>
          <div className="mt-10 rounded-2xl overflow-hidden h-64 bg-kampung-rattan/10 border border-kampung-rattan/15 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={32} className="text-kampung-rattan/40 mx-auto mb-2" />
              <p className="text-sm text-kampung-ink/40">
                Map placeholder — embed Google Maps iframe here
              </p>
            </div>
          </div>
        </ScrollFadeIn>

        {/* Reservation CTA */}
        <ScrollFadeIn delay={0.1}>
          <div className="mt-12 text-center">
            <Link
              href="/reservations"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-kampung-chili text-white font-medium hover:bg-kampung-chili/90 transition-colors"
            >
              Reserve a Table
            </Link>
            <p className="mt-3 text-sm text-kampung-ink/45">
              Walkins welcome subject to availability
            </p>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
}
