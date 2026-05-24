"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FadeIn } from "@/components/ui/FadeIn";
import { FAQ_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container-wide">
        <FadeIn>
          <div className="text-center mb-16">
            <div className="section-divider mx-auto" />
            <h2 className="section-title">よくある質問</h2>
            <p className="section-subtitle">FAQ</p>
          </div>
        </FadeIn>

        <div className="max-w-3xl mx-auto">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <FadeIn key={i} delay={0.04 * i}>
                <div className={cn(
                  "border-b border-zinc-100 last:border-b-0 transition-colors",
                  isOpen ? "bg-zinc-50/60" : ""
                )}>
                  <button
                    onClick={() => toggle(i)}
                    className="w-full flex items-start justify-between gap-6 px-2 py-6 text-left group"
                  >
                    <div className="flex items-start gap-5 flex-1 min-w-0">
                      <span className="font-display text-zinc-200 text-2xl font-bold leading-none flex-shrink-0 tabular-nums pt-0.5 select-none">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className={cn(
                        "text-sm leading-relaxed transition-colors pt-1",
                        isOpen ? "text-zinc-950 font-semibold" : "text-zinc-700 font-medium group-hover:text-zinc-950"
                      )}>
                        {item.question}
                      </span>
                    </div>

                    <span className={cn(
                      "flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 mt-0.5",
                      isOpen
                        ? "bg-zinc-950 border-zinc-950 rotate-45"
                        : "bg-white border-zinc-200 group-hover:border-zinc-400"
                    )}>
                      <Plus
                        size={14}
                        className={cn(
                          "transition-colors duration-300",
                          isOpen ? "text-white" : "text-zinc-500"
                        )}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-2 pb-6 pl-12">
                          <p className="text-zinc-500 text-sm leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
