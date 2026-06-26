"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingCart, CheckCircle } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useUIStore } from "@/lib/store";

type Bezier = [number, number, number, number];
const ease: Bezier = [0.22, 1, 0.36, 1];

export function CartSheet() {
  const { cartOpen, setCartOpen, cartItems, updateQuantity, removeFromCart, clearCart } =
    useUIStore();
  const [ordered, setOrdered] = useState(false);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleOrder = () => {
    setOrdered(true);
    setTimeout(() => {
      setOrdered(false);
      clearCart();
      setCartOpen(false);
    }, 2800);
  };

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent
        side="right"
        className="flex flex-col w-full sm:max-w-md bg-kampung-cream border-l border-kampung-rattan/20 p-0"
        showCloseButton={false}
      >
        {/* Header */}
        <SheetHeader className="px-6 py-5 border-b border-kampung-rattan/15 shrink-0">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-display text-xl font-semibold text-kampung-wood flex items-center gap-2.5">
              <ShoppingCart size={20} className="text-kampung-rattan" />
              Your Order
              {totalItems > 0 && (
                <span className="ml-1 text-sm font-normal text-kampung-ink/50">
                  ({totalItems} {totalItems === 1 ? "item" : "items"})
                </span>
              )}
            </SheetTitle>
            <button
              onClick={() => setCartOpen(false)}
              aria-label="Close cart"
              className="p-2 rounded-lg text-kampung-ink/40 hover:text-kampung-wood hover:bg-kampung-rattan/10 transition-colors"
            >
              ✕
            </button>
          </div>
        </SheetHeader>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <AnimatePresence mode="wait">
            {ordered ? (
              /* Success state */
              <motion.div
                key="success"
                className="flex flex-col items-center justify-center gap-5 h-full min-h-64 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.45, delay: 0.15, type: "spring", stiffness: 220 }}
                >
                  <CheckCircle size={60} className="text-kampung-leaf" strokeWidth={1.5} />
                </motion.div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-kampung-wood mb-2">
                    Order received!
                  </h3>
                  <p className="text-kampung-ink/60 text-sm leading-relaxed max-w-xs">
                    Your selections have been noted. Our team will prepare your
                    hidang spread when you arrive.
                  </p>
                </div>
              </motion.div>
            ) : cartItems.length === 0 ? (
              /* Empty state */
              <motion.div
                key="empty"
                className="flex flex-col items-center justify-center gap-4 h-full min-h-64 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <ShoppingCart
                  size={48}
                  strokeWidth={1.25}
                  className="text-kampung-rattan/30"
                />
                <div>
                  <p className="font-display text-lg text-kampung-wood/60 font-medium">
                    Your order is empty
                  </p>
                  <p className="text-sm text-kampung-ink/40 mt-1">
                    Head to the menu and add some dishes.
                  </p>
                </div>
              </motion.div>
            ) : (
              /* Cart items */
              <motion.ul
                key="items"
                className="flex flex-col gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 24, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.35, ease }}
                      className="flex items-center gap-3 bg-white/70 rounded-xl p-4 border border-kampung-rattan/12"
                    >
                      {/* Item info */}
                      <div className="flex-1 min-w-0">
                        <p className="font-display text-sm font-semibold text-kampung-wood leading-snug">
                          {item.name}
                        </p>
                        <p className="text-xs text-kampung-rattan font-medium mt-0.5">
                          RM {item.price} each
                        </p>
                      </div>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="w-7 h-7 rounded-full border border-kampung-rattan/30 flex items-center justify-center text-kampung-wood hover:bg-kampung-rattan/10 transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-6 text-center font-semibold text-kampung-wood text-sm tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Add one more ${item.name}`}
                          className="w-7 h-7 rounded-full border border-kampung-rattan/30 flex items-center justify-center text-kampung-wood hover:bg-kampung-rattan/10 transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      {/* Line total + remove */}
                      <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                        <span className="font-semibold text-kampung-wood text-sm tabular-nums">
                          RM {item.price * item.quantity}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-kampung-ink/25 hover:text-kampung-chili transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* Footer — only when items exist */}
        <AnimatePresence>
          {cartItems.length > 0 && !ordered && (
            <motion.div
              key="footer"
              className="shrink-0 border-t border-kampung-rattan/15 px-6 py-5 flex flex-col gap-4 bg-white/40"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3, ease }}
            >
              {/* Subtotal */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-kampung-ink/60">Subtotal</span>
                <span className="font-display text-xl font-semibold text-kampung-wood">
                  RM {total}
                </span>
              </div>

              <p className="text-xs text-kampung-ink/40">
                Prices are per dish. Taxes and service charge will be added at
                the table.
              </p>

              {/* CTA */}
              <button
                onClick={handleOrder}
                className="w-full py-3.5 rounded-xl bg-kampung-chili text-white font-medium text-sm hover:bg-kampung-chili/90 transition-colors"
              >
                Confirm Selection — RM {total}
              </button>

              <button
                onClick={clearCart}
                className="w-full py-2 text-xs text-kampung-ink/40 hover:text-kampung-chili transition-colors"
              >
                Clear order
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </SheetContent>
    </Sheet>
  );
}
