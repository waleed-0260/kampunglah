"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/lib/store";
import { CartSheet } from "@/components/shared/CartSheet";

const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { setMobileNavOpen, cartItems, cartOpen, setCartOpen } = useUIStore();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-30 transition-all duration-500",
          scrolled
            ? "bg-kampung-cream/95 backdrop-blur-md shadow-sm border-b border-kampung-rattan/15"
            : "bg-transparent"
        )}
      >
        <nav
          className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link href="/" aria-label="Kampunglah home">
            <Image
              src="/images/logo.svg"
              alt="Kampunglah @ Raja Laut"
              width={160}
              height={48}
              unoptimized
              className={cn(
                "transition-all duration-500",
                scrolled ? "" : "brightness-0 invert"
              )}
            />
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors duration-300",
                    scrolled
                      ? "text-kampung-ink/70 hover:text-kampung-wood"
                      : "text-white/85 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side: Reserve + Cart + Hamburger */}
          <div className="flex items-center gap-2">
            <Link
              href="/reservations"
              className={cn(
                "hidden md:inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-300",
                scrolled
                  ? "bg-kampung-chili text-white hover:bg-kampung-chili/90"
                  : "bg-white/15 text-white border border-white/30 hover:bg-white/25 backdrop-blur-sm"
              )}
            >
              Reserve
            </Link>

            {/* Cart icon button */}
            <button
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart${totalItems > 0 ? `, ${totalItems} items` : ""}`}
              className={cn(
                "relative p-2.5 rounded-lg transition-colors",
                scrolled
                  ? "text-kampung-wood hover:bg-kampung-rattan/10"
                  : "text-white hover:bg-white/10"
              )}
            >
              <ShoppingCart size={20} />

              {/* Item count badge */}
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    key="badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-kampung-chili text-white text-[10px] font-bold flex items-center justify-center px-1 leading-none"
                    aria-hidden="true"
                  >
                    {totalItems > 99 ? "99+" : totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Hamburger (mobile only) */}
            <button
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
              className={cn(
                "md:hidden p-2 rounded-lg transition-colors",
                scrolled
                  ? "text-kampung-wood hover:bg-kampung-rattan/10"
                  : "text-white hover:bg-white/10"
              )}
            >
              <Menu size={22} />
            </button>
          </div>
        </nav>
      </header>

      {/* Cart sheet rendered here so it's globally available on every page */}
      <CartSheet />
    </>
  );
}
