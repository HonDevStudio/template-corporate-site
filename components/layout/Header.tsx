"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { COMPANY, FEATURES, NAV_ITEMS } from "@/lib/constants";
import { useScrollSpy } from "@/hooks/useScrollSpy";

const FILTERED_NAV = NAV_ITEMS.filter(
  (item) => item.href !== "/blog" || FEATURES.blog
);
const SECTION_IDS = FILTERED_NAV.map((item) => item.href.replace("#", ""));

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const activeId = useScrollSpy(SECTION_IDS);
  const router = useRouter();

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 60));
    return unsub;
  }, [scrollY]);

  // メニュー開閉時にbodyスクロールを制御
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMenuOpen]);

  const handleNav = (href: string) => {
    setIsMenuOpen(false);
    if (href.startsWith("/")) {
      router.push(href);
      return;
    }
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ===== Header bar ===== */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <motion.div
          className="absolute inset-0 bg-zinc-950"
          style={{ opacity: bgOpacity }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={cn(
                "flex items-center gap-2 font-display font-bold text-2xl hover:opacity-80 transition-colors",
                scrolled || isMenuOpen ? "text-white" : "text-zinc-900"
              )}
            >
              <span className={cn("text-sm", scrolled || isMenuOpen ? "text-zinc-400" : "text-zinc-500")}>▸</span>
              <span>{COMPANY.name}</span>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {FILTERED_NAV.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = activeId === id;
                return (
                  <button
                    key={item.href}
                    onClick={() => handleNav(item.href)}
                    className={cn(
                      "px-3 py-2 text-sm rounded-md transition-colors",
                      scrolled
                        ? isActive
                          ? "text-white bg-white/15"
                          : "text-zinc-400 hover:text-white hover:bg-white/10"
                        : isActive
                          ? "text-zinc-950 bg-zinc-100"
                          : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100"
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                onClick={() => handleNav("#contact")}
                className={cn(
                  "ml-4 px-4 py-2 text-sm rounded-md transition-colors font-medium",
                  scrolled
                    ? "bg-white hover:bg-zinc-100 text-zinc-950"
                    : "bg-zinc-950 hover:bg-zinc-800 text-white"
                )}
              >
                無料相談
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={cn(
                "md:hidden p-2 rounded-md transition-colors",
                scrolled || isMenuOpen
                  ? "text-white hover:bg-white/10"
                  : "text-zinc-900 hover:bg-zinc-100"
              )}
              aria-label={isMenuOpen ? "メニューを閉じる" : "メニューを開く"}
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* ===== Mobile Menu Overlay (z-40, behind header z-50) ===== */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 md:hidden bg-zinc-950"
          >
            {/* 上部のヘッダー分スペース */}
            <div className="h-16" />

            <nav className="flex flex-col px-6 py-4 gap-1">
              {FILTERED_NAV.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNav(item.href)}
                  className="text-white text-left px-4 py-4 text-lg font-medium rounded-xl hover:bg-white/10 transition-colors border-b border-white/10 last:border-0"
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handleNav("#contact")}
                className="mt-6 px-4 py-4 rounded-xl font-semibold text-base text-zinc-950 bg-white"
              >
                無料相談はこちら →
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
