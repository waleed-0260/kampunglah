"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { MobileNav } from "@/components/shared/MobileNav";
import { Footer } from "@/components/shared/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollFadeIn } from "@/components/shared/ScrollFadeIn";
import { galleryItems } from "@/lib/data";
import type { GalleryItem } from "@/types";

type Filter = "all" | "interior" | "exterior" | "food";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "interior", label: "Interior" },
  { value: "exterior", label: "Exterior" },
  { value: "food", label: "Food" },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((g) => g.category === filter);

  const currentIndex = lightbox
    ? filtered.findIndex((g) => g.id === lightbox.id)
    : -1;

  const goNext = () => {
    if (currentIndex < filtered.length - 1)
      setLightbox(filtered[currentIndex + 1]);
  };
  const goPrev = () => {
    if (currentIndex > 0) setLightbox(filtered[currentIndex - 1]);
  };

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
                See inside
              </p>
              <h1 className="font-display text-5xl md:text-6xl font-semibold text-kampung-cream leading-tight mb-6">
                Gallery
              </h1>
              <p className="text-kampung-cream/60 text-base leading-relaxed">
                The house, the table, and what's on it.
              </p>
            </ScrollFadeIn>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-16 md:py-24 bg-kampung-cream" aria-label="Photo gallery">
          <div className="max-w-7xl mx-auto px-6">
            {/* Filter tabs */}
            <ScrollFadeIn>
              <div className="flex gap-2 flex-wrap justify-center mb-12" role="group" aria-label="Filter gallery">
                {filters.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setFilter(f.value)}
                    aria-pressed={filter === f.value}
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      filter === f.value
                        ? "bg-kampung-wood text-kampung-cream shadow-sm"
                        : "bg-white/70 text-kampung-ink/60 border border-kampung-rattan/20 hover:border-kampung-rattan/40"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </ScrollFadeIn>

            {/* Masonry grid */}
            <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
              <AnimatePresence>
                {filtered.map((item, i) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    className="break-inside-avoid mb-3"
                  >
                    <button
                      onClick={() => setLightbox(item)}
                      className="block w-full text-left group relative rounded-xl overflow-hidden bg-kampung-rattan/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-kampung-rattan"
                      aria-label={`View photo: ${item.alt}`}
                    >
                      <div
                        className="relative w-full"
                        style={{ paddingBottom: `${(item.height / item.width) * 100}%` }}
                      >
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          unoptimized
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        />
                      </div>
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-kampung-ink/0 group-hover:bg-kampung-ink/30 transition-colors duration-300 flex items-end">
                        <p className="text-white text-xs px-3 pb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-snug">
                          {item.alt}
                        </p>
                      </div>
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="lightbox"
            className="fixed inset-0 z-50 flex items-center justify-center bg-kampung-ink/90 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full max-h-[85vh] rounded-xl overflow-hidden"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={lightbox.width}
                height={lightbox.height}
                unoptimized
                className="w-full h-auto max-h-[85vh] object-contain"
                sizes="90vw"
              />
              {/* Caption */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-kampung-ink/80 p-4">
                <p className="text-white text-sm">{lightbox.alt}</p>
              </div>
            </motion.div>

            {/* Controls */}
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <X size={20} />
            </button>
            {currentIndex > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); goPrev(); }}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
            )}
            {currentIndex < filtered.length - 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); goNext(); }}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
