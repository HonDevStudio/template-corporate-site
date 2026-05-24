"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { COMPANY } from "@/lib/constants";

const SLIDES = [
  {
    id: 0,
    url: "https://images.unsplash.com/photo-1582167654023-21e3dc0204d1?w=1920&q=85&auto=format&fit=crop",
    label: "ビル・商業施設",
    alt: "名古屋市の都市ビル群",
    position: "object-center",
  },
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1774803681248-dc3cac13f018?w=1920&q=85&auto=format&fit=crop",
    label: "戸建て住宅",
    alt: "日本の伝統的な戸建て住宅",
    position: "object-center",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1773507272758-a539147d2a92?w=1920&q=85&auto=format&fit=crop",
    label: "マンション・集合住宅",
    alt: "日本のマンション",
    position: "object-center",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1563244673-bee4f49ba850?w=1920&q=85&auto=format&fit=crop",
    label: "土地・空き地",
    alt: "日本の土地・空き地",
    position: "object-center",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1773496430492-995903ba0a38?w=1920&q=85&auto=format&fit=crop",
    label: "住宅街",
    alt: "日本の住宅街",
    position: "object-center",
  },
] as const;

const INTERVAL = 6000;

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, INTERVAL);
    return () => clearInterval(timer);
  }, [next, paused]);

  return (
    <section
      id="hero"
      className="relative mt-16 min-h-[calc(100vh-4rem)] flex flex-col overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slideshow */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {/* Ken Burns zoom */}
          <motion.img
            src={SLIDES[current].url}
            alt={SLIDES[current].alt}
            className={`w-full h-full object-cover ${SLIDES[current].position}`}
            initial={{ scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: INTERVAL / 1000 + 1, ease: "linear" }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient overlays — black (not zinc) to avoid navy tint over photos */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent pointer-events-none" />

      {/* Property type label */}
      <div className="absolute top-8 right-6 sm:right-12 lg:right-20 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
            <span className="text-white/60 text-xs tracking-widest uppercase font-medium">
              {SLIDES[current].label}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col justify-end pb-28 px-6 sm:px-12 lg:px-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-14 h-px bg-white/50 mb-8"
          />

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-tight mb-6"
          >
            不動産のすべてを、
            <br />
            <span className="text-white/70">ワンストップで。</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/60 text-base sm:text-lg leading-relaxed max-w-xl whitespace-pre-line"
          >
            {COMPANY.subTagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-8 text-xs tracking-[0.25em] text-white/35 uppercase"
          >
            {COMPANY.nameEn}
          </motion.p>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            onClick={() => setCurrent(i)}
            aria-label={`スライド ${i + 1}`}
            className="group flex items-center"
          >
            <motion.span
              animate={{ width: i === current ? 24 : 6 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={`block h-1 rounded-full transition-colors ${
                i === current ? "bg-white" : "bg-white/30 group-hover:bg-white/50"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
