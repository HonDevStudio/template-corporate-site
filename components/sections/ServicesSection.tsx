"use client";

import { Building2, KeyRound, BarChart3, Map, Hammer } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SERVICES } from "@/lib/constants";
import type { InquiryType } from "@/types/contact";

const ICON_MAP = { Building2, KeyRound, BarChart3, Map, Hammer };

const SERVICE_INQUIRY_MAP: Record<string, InquiryType> = {
  brokerage:    "売却相談",
  rental:       "賃貸管理",
  consulting:   "コンサルティング",
  land:         "土地活用",
  construction: "コンサルティング",
};

export function ServicesSection() {
  const scrollToContact = (serviceId: string) => {
    const inquiryType = SERVICE_INQUIRY_MAP[serviceId];
    if (inquiryType) {
      window.dispatchEvent(new CustomEvent("set-inquiry-type", { detail: inquiryType }));
    }
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="section-padding bg-zinc-50">
      <div className="container-wide">
        <FadeIn>
          <div className="text-center mb-16">
            <div className="section-divider mx-auto" />
            <h2 className="section-title">事業内容</h2>
            <p className="section-subtitle">Our Services</p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon as keyof typeof ICON_MAP];
            return (
              <FadeIn key={service.id} delay={0.08 * i}>
                <div className="group relative h-full bg-white rounded-2xl p-7 border border-zinc-100 hover:border-transparent hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
                  {/* Animated top accent */}
                  <span className="absolute top-0 left-0 right-0 h-0.5 bg-zinc-950 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />

                  {/* Number + Icon row */}
                  <div className="flex items-start justify-between mb-6">
                    <span className="font-display font-bold text-zinc-100 text-5xl leading-none select-none tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-zinc-50 group-hover:bg-zinc-950 flex items-center justify-center transition-colors duration-300 border border-zinc-100 group-hover:border-zinc-950">
                      <Icon size={18} className="text-zinc-500 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-zinc-950 text-lg mb-3 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed flex-1">
                    {service.description}
                  </p>

                  <button
                    onClick={() => scrollToContact(service.id)}
                    className="mt-6 pt-5 border-t border-zinc-100 text-sm text-zinc-400 hover:text-zinc-950 font-medium flex items-center gap-1.5 transition-colors group/btn w-full text-left"
                  >
                    <span>相談する</span>
                    <span className="transition-transform group-hover/btn:translate-x-1">→</span>
                  </button>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
