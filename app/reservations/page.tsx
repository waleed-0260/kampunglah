import type { Metadata } from "next";
import { Navbar } from "@/components/shared/Navbar";
import { MobileNav } from "@/components/shared/MobileNav";
import { Footer } from "@/components/shared/Footer";
import { ScrollFadeIn } from "@/components/shared/ScrollFadeIn";
import { ReservationForm } from "@/components/sections/ReservationForm";
import { Clock, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Reserve your table at Kampunglah @ Raja Laut. Hidang-style Malay dining in a restored timber kampung house in Kuala Lumpur.",
};

const infoItems = [
  {
    icon: Clock,
    title: "Opening Hours",
    lines: [
      "Tue – Fri: 11:30 am – 3 pm & 6 – 10 pm",
      "Sat – Sun: 10:30 am – 3 pm & 6 – 10:30 pm",
      "Monday: Closed",
    ],
  },
  {
    icon: MapPin,
    title: "Find Us",
    lines: [
      "Lorong Tiong Nam 2",
      "off Jalan Raja Laut, 50350 KL",
    ],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+603 2697 8888", "hello@kampunglah.my"],
  },
];

export default function ReservationsPage() {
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
                Come sit with us
              </p>
              <h1 className="font-display text-5xl md:text-6xl font-semibold text-kampung-cream leading-tight mb-6">
                Reserve a Table
              </h1>
              <p className="text-kampung-cream/60 leading-relaxed text-base md:text-lg">
                Fill in the form below and we'll confirm your table within a few
                hours. For large groups or private events, call us directly.
              </p>
            </ScrollFadeIn>
          </div>
        </section>

        {/* Form + info */}
        <section className="py-16 md:py-24 bg-kampung-cream">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-3 lg:gap-12">
              {/* Info sidebar */}
              <aside className="lg:col-span-1">
                <div className="flex flex-col gap-6 sticky top-24">
                  {infoItems.map((item, i) => (
                    <ScrollFadeIn key={item.title} delay={i * 0.08} direction="left">
                      <div className="bg-white/60 rounded-xl p-6 border border-kampung-rattan/15">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-9 h-9 rounded-full bg-kampung-rattan/15 flex items-center justify-center">
                            <item.icon size={16} className="text-kampung-rattan" />
                          </div>
                          <h3 className="font-display text-base font-semibold text-kampung-wood">
                            {item.title}
                          </h3>
                        </div>
                        <ul className="flex flex-col gap-1">
                          {item.lines.map((line) => (
                            <li key={line} className="text-sm text-kampung-ink/65">
                              {line}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </ScrollFadeIn>
                  ))}

                  <ScrollFadeIn delay={0.25} direction="left">
                    <div className="bg-kampung-leaf/8 rounded-xl p-6 border border-kampung-leaf/20">
                      <h3 className="font-display text-base font-semibold text-kampung-wood mb-2">
                        Hidang for groups
                      </h3>
                      <p className="text-sm text-kampung-ink/65 leading-relaxed">
                        Planning a family gathering, corporate lunch, or private
                        event? Our full hidang packages seat up to 80 guests.
                        Call us to discuss.
                      </p>
                    </div>
                  </ScrollFadeIn>
                </div>
              </aside>

              {/* Form */}
              <div className="lg:col-span-2">
                <ScrollFadeIn direction="right">
                  <ReservationForm />
                </ScrollFadeIn>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
