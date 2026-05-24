"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { MessageSquare } from "lucide-react";

export function FloatingCTA() {
  const heroRef = useRef<HTMLElement | null>(null);
  const isHeroInView = useInView(heroRef, { margin: "-100px" });

  useEffect(() => {
    heroRef.current = document.getElementById("hero");
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {!isHeroInView && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 left-6 z-40"
        >
          <button
            onClick={scrollToContact}
            className="flex items-center gap-2 px-4 py-3 bg-zinc-950 hover:bg-zinc-800 text-white text-sm font-semibold rounded-full shadow-lg transition-colors"
          >
            <MessageSquare size={16} strokeWidth={1.5} />
            <span>無料相談</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
