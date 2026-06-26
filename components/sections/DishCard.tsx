"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { DishItem } from "@/types";

interface DishCardProps {
  dish: DishItem;
  index?: number;
}

export function DishCard({ dish, index = 0 }: DishCardProps) {
  return (
    <motion.article
      className="flex flex-col rounded-2xl overflow-hidden bg-white/60 border border-kampung-rattan/15 shadow-sm hover:shadow-md transition-shadow duration-300 group"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-48px" }}
      transition={{
        duration: 0.85,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-kampung-cream">
        <Image
          src={dish.imageSrc}
          alt={dish.imageAlt}
          fill
          unoptimized
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-6 flex-1">
        <div>
          <h3 className="font-display text-xl font-semibold text-kampung-wood leading-snug">
            {dish.name}
          </h3>
          {dish.malay && (
            <p className="font-accent text-kampung-rattan text-base mt-0.5">
              {dish.malay}
            </p>
          )}
        </div>
        <p className="text-kampung-ink/65 text-sm leading-relaxed flex-1">
          {dish.description}
        </p>
      </div>
    </motion.article>
  );
}
