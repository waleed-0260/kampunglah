import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Clock } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/shared/SocialIcons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-kampung-wood text-kampung-cream">
      {/* Timber-grain top border */}
      <div className="h-1 bg-kampung-rattan opacity-60" />

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-16">
        {/* Brand */}
        <div className="flex flex-col gap-6">
          <Link href="/" aria-label="Kampunglah home">
            <Image
              src="/images/logo.svg"
              alt="Kampunglah @ Raja Laut"
              width={180}
              height={54}
              unoptimized
              className="brightness-0 invert opacity-90"
            />
          </Link>
          <p className="text-kampung-cream/70 text-sm leading-relaxed max-w-xs">
            A restored Malay timber kampung house in the heart of Kuala Lumpur.
            Hidang-style communal dining, Negeri Sembilan & East Coast heritage.
          </p>
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-kampung-cream/60 hover:text-kampung-rattan transition-colors"
            >
              <InstagramIcon size={20} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-kampung-cream/60 hover:text-kampung-rattan transition-colors"
            >
              <FacebookIcon size={20} />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-display text-lg font-medium text-kampung-cream mb-5">
            Navigate
          </h3>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-kampung-cream/70 hover:text-kampung-rattan transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Visit info */}
        <div>
          <h3 className="font-display text-lg font-medium text-kampung-cream mb-5">
            Find Us
          </h3>
          <ul className="flex flex-col gap-4 text-sm text-kampung-cream/70">
            <li className="flex gap-3">
              <MapPin size={16} className="shrink-0 mt-0.5 text-kampung-rattan" />
              <span>
                Lorong Tiong Nam 2,<br />
                off Jalan Raja Laut,<br />
                50350 Kuala Lumpur
              </span>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="shrink-0 mt-0.5 text-kampung-rattan" />
              <a
                href="tel:+60326978888"
                className="hover:text-kampung-rattan transition-colors"
              >
                +603 2697 8888
              </a>
            </li>
            <li className="flex gap-3">
              <Clock size={16} className="shrink-0 mt-0.5 text-kampung-rattan" />
              <span>
                Tue – Sun<br />
                11:30 am – 3:00 pm<br />
                6:00 pm – 10:00 pm<br />
                <span className="text-kampung-cream/50">Closed Monday</span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-kampung-cream/10 py-6 px-6 text-center text-xs text-kampung-cream/40">
        &copy; {new Date().getFullYear()} Kampunglah @ Raja Laut. All rights reserved.
      </div>
    </footer>
  );
}
