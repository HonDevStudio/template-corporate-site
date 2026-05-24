"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle } from "lucide-react";
import { ChatPanel } from "./ChatPanel";

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-16 right-0 w-80 h-[480px] rounded-2xl shadow-2xl overflow-hidden border border-zinc-200"
          >
            <ChatPanel onClose={() => setIsOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-zinc-950 hover:bg-zinc-800 rounded-full shadow-lg flex items-center justify-center text-white transition-colors relative"
        aria-label="相談チャットを開く"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={isOpen ? "x" : "chat"}
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            transition={{ duration: 0.15 }}
          >
            <MessageCircle size={22} strokeWidth={1.5} />
          </motion.div>
        </AnimatePresence>

        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full text-zinc-950 text-xs font-bold flex items-center justify-center border border-zinc-200">
            !
          </span>
        )}
      </motion.button>
    </div>
  );
}
