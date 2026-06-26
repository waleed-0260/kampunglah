"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Navbar } from "@/components/shared/Navbar";
import { MobileNav } from "@/components/shared/MobileNav";
import { Footer } from "@/components/shared/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollFadeIn } from "@/components/shared/ScrollFadeIn";
import { menuItems, menuCategoryLabels } from "@/lib/data";
import { useUIStore } from "@/lib/store";
import type { MenuCategory } from "@/types";

const categories = Object.keys(menuCategoryLabels) as MenuCategory[];

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.06,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

export default function MenuPage() {
  const { cartItems, addToCart, updateQuantity } = useUIStore();

  const getQty = (id: string) =>
    cartItems.find((c) => c.id === id)?.quantity ?? 0;

  return (
    <>
      <Navbar />
      <MobileNav />
      <main className="pt-16">
        {/* Header */}
        <section className="py-20 md:py-28 bg-kampung-wood texture-mat text-center">
          <div className="max-w-3xl mx-auto px-6">
            <ScrollFadeIn>
              <p className="font-accent text-kampung-rattan text-xl mb-3">
                Eat together
              </p>
              <h1 className="font-display text-5xl md:text-6xl font-semibold text-kampung-cream leading-tight mb-6">
                The Menu
              </h1>
              <p className="text-kampung-cream/65 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
                Everything here is made to share. Order generously — the hidang
                table is meant to be full.
              </p>
            </ScrollFadeIn>
          </div>
        </section>

        {/* Menu Tabs */}
        <section className="py-16 md:py-24 bg-kampung-cream" aria-label="Menu categories">
          <div className="max-w-5xl mx-auto px-6">
            <Tabs defaultValue="mains">
              {/* Tab list — horizontally scrollable on mobile */}
              <div className="overflow-x-auto pb-1">
                <TabsList className="h-auto p-1 gap-1 flex-nowrap min-w-max bg-white/60 border border-kampung-rattan/15 rounded-xl">
                  {categories.map((cat) => (
                    <TabsTrigger
                      key={cat}
                      value={cat}
                      className="px-5 py-2.5 text-sm font-medium whitespace-nowrap rounded-lg text-kampung-ink/60 data-active:bg-kampung-wood data-active:text-kampung-cream transition-all"
                    >
                      {menuCategoryLabels[cat]}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {/* Tab content */}
              {categories.map((cat) => {
                const items = menuItems.filter((m) => m.category === cat);
                return (
                  <TabsContent key={cat} value={cat} className="mt-10 focus:outline-none">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={cat}
                        className="grid grid-cols-1 gap-4 md:grid-cols-2"
                        initial="hidden"
                        animate="visible"
                      >
                        {items.map((item, i) => {
                          const qty = getQty(item.id);
                          return (
                            <motion.article
                              key={item.id}
                              custom={i}
                              variants={itemVariants}
                              className="flex items-start gap-4 p-5 rounded-xl bg-white/70 border border-kampung-rattan/12 hover:border-kampung-rattan/25 transition-colors"
                            >
                              {/* Text */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start gap-2 mb-1.5 flex-wrap">
                                  <h3 className="font-display text-base font-semibold text-kampung-wood leading-snug">
                                    {item.name}
                                  </h3>
                                  {item.isSignature && (
                                    <Badge className="shrink-0 text-[10px] px-2 py-0.5 bg-kampung-rattan/15 text-kampung-rattan border-0 rounded-full">
                                      Signature
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-kampung-ink/55 text-xs leading-relaxed line-clamp-2">
                                  {item.description}
                                </p>
                              </div>

                              {/* Price + add-to-cart */}
                              <div className="shrink-0 flex flex-col items-end gap-3">
                                <span className="font-display text-base font-semibold text-kampung-wood tabular-nums">
                                  RM {item.price}
                                </span>

                                <AnimatePresence mode="wait" initial={false}>
                                  {qty === 0 ? (
                                    /* Add button */
                                    <motion.button
                                      key="add"
                                      onClick={() =>
                                        addToCart({
                                          id: item.id,
                                          name: item.name,
                                          price: item.price,
                                        })
                                      }
                                      aria-label={`Add ${item.name} to order`}
                                      initial={{ opacity: 0, scale: 0.85 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      exit={{ opacity: 0, scale: 0.85 }}
                                      transition={{ duration: 0.18 }}
                                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-kampung-wood text-kampung-cream text-xs font-medium hover:bg-kampung-rattan transition-colors"
                                    >
                                      <Plus size={13} strokeWidth={2.5} />
                                      Add
                                    </motion.button>
                                  ) : (
                                    /* Quantity stepper */
                                    <motion.div
                                      key="stepper"
                                      initial={{ opacity: 0, scale: 0.85 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      exit={{ opacity: 0, scale: 0.85 }}
                                      transition={{ duration: 0.18 }}
                                      className="flex items-center gap-1.5"
                                    >
                                      <button
                                        onClick={() => updateQuantity(item.id, -1)}
                                        aria-label={`Remove one ${item.name}`}
                                        className="w-7 h-7 rounded-full border border-kampung-rattan/35 flex items-center justify-center text-kampung-wood hover:bg-kampung-rattan/15 transition-colors"
                                      >
                                        <Minus size={12} strokeWidth={2.5} />
                                      </button>
                                      <span className="w-5 text-center font-semibold text-kampung-wood text-sm tabular-nums">
                                        {qty}
                                      </span>
                                      <button
                                        onClick={() =>
                                          addToCart({
                                            id: item.id,
                                            name: item.name,
                                            price: item.price,
                                          })
                                        }
                                        aria-label={`Add one more ${item.name}`}
                                        className="w-7 h-7 rounded-full bg-kampung-wood flex items-center justify-center text-kampung-cream hover:bg-kampung-rattan transition-colors"
                                      >
                                        <Plus size={12} strokeWidth={2.5} />
                                      </button>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            </motion.article>
                          );
                        })}
                      </motion.div>
                    </AnimatePresence>
                  </TabsContent>
                );
              })}
            </Tabs>

            {/* Note */}
            <ScrollFadeIn delay={0.1}>
              <p className="mt-12 text-center text-sm text-kampung-ink/45 max-w-lg mx-auto">
                Prices are per dish. For hidang-style communal dining, we
                recommend 3–4 dishes per table of 4. Speak to us about set
                hidang packages for larger groups.
              </p>
            </ScrollFadeIn>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
