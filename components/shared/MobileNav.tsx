"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useUIStore } from "@/lib/store";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservations", label: "Reservations" },
  { href: "/contact", label: "Contact" },
];

type Bezier = [number, number, number, number];
const easeSettle: Bezier = [0.22, 1, 0.36, 1];
const easeReturn: Bezier = [0.36, 0, 0.66, 0];

const containerVariants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { duration: 0.45, ease: easeSettle },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.35, ease: easeReturn },
  },
};

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: easeSettle },
  },
};

export function MobileNav() {
  const { mobileNavOpen, setMobileNavOpen } = useUIStore();

  const close = () => setMobileNavOpen(false);

  return (
    <AnimatePresence>
      {mobileNavOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-40 bg-kampung-ink/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-y-0 right-0 z-50 w-[min(80vw,320px)] bg-kampung-cream flex flex-col shadow-2xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-kampung-rattan/20">
              <span className="font-display text-kampung-wood text-lg font-semibold">
                Kampunglah
              </span>
              <button
                onClick={close}
                aria-label="Close menu"
                className="p-2 rounded-lg text-kampung-wood/60 hover:text-kampung-wood hover:bg-kampung-rattan/10 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Links */}
            <motion.nav
              className="flex-1 px-6 py-8"
              variants={listVariants}
              initial="hidden"
              animate="visible"
              aria-label="Mobile navigation"
            >
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <motion.li key={link.href} variants={itemVariants}>
                    <Link
                      href={link.href}
                      onClick={close}
                      className="block py-3 px-2 font-display text-2xl font-medium text-kampung-wood hover:text-kampung-rattan transition-colors rounded-lg hover:bg-kampung-rattan/8"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>

            {/* Footer */}
            <div className="px-6 py-6 border-t border-kampung-rattan/20">
              <Link
                href="/reservations"
                onClick={close}
                className="block w-full text-center py-3 px-6 rounded-lg bg-kampung-chili text-white font-medium text-sm transition-opacity hover:opacity-90"
              >
                Reserve a Table
              </Link>
              <p className="mt-4 text-xs text-kampung-ink/40 text-center">
                Tue – Sun · 11:30am & 6:00pm
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
