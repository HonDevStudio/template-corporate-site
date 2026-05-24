"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { COMPANY, DIRECTOR_SKILLS } from "@/lib/constants";

export function TeamSection() {
  return (
    <section id="team" className="section-padding bg-zinc-50">
      <div className="container-wide">
        <FadeIn>
          <div className="text-center mb-16">
            <div className="section-divider mx-auto" />
            <h2 className="section-title">代表紹介</h2>
            <p className="section-subtitle">Our Team</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-3xl overflow-hidden border border-zinc-100 shadow-sm">
              {/* Top accent bar */}
              <div className="h-1 bg-zinc-950" />

              <div className="p-8 sm:p-10 flex flex-col sm:flex-row gap-8 sm:gap-12">
                {/* Avatar column */}
                <div className="flex-shrink-0 flex flex-col items-center gap-4">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-zinc-950 flex items-center justify-center shadow-lg">
                    <span className="font-display font-bold text-white text-2xl sm:text-3xl tracking-wider">
                      {COMPANY.director.initials}
                    </span>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-zinc-400 tracking-widest uppercase">
                      {COMPANY.established}設立
                    </p>
                  </div>
                </div>

                {/* Info column */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs tracking-widest uppercase text-zinc-400 font-medium mb-1">
                    {COMPANY.director.title}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 mb-5 leading-snug">
                    {COMPANY.director.name}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-loose mb-7">
                    {COMPANY.director.bio}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {DIRECTOR_SKILLS.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 bg-zinc-50 border border-zinc-200 text-zinc-600 text-xs rounded-lg font-medium tracking-wide"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
