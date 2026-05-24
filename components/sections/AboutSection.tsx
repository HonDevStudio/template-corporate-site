"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { COMPANY, ABOUT_STATS } from "@/lib/constants";

export function AboutSection() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left: Text */}
          <div>
            <FadeIn direction="left">
              <div className="section-divider" />
              <h2 className="section-title">当社について</h2>
              <p className="section-subtitle mb-10">About Us</p>
            </FadeIn>

            <FadeIn direction="left" delay={0.1}>
              <p className="text-zinc-600 leading-loose mb-6 text-base">
                {COMPANY.name}は、不動産に関わるすべてのご相談に対応する
                コンサルティング会社です。{COMPANY.established}の創業以来、
                お客様一人ひとりの状況に寄り添い、最適なソリューションを
                ご提案してまいりました。
              </p>
              <p className="text-zinc-600 leading-loose text-base">
                売買・賃貸・仲介・管理から、土地活用の企画・提案、
                住宅会社や建設会社向けのコンサルティングまで、
                幅広い分野で専門的なサービスを提供しています。
              </p>
            </FadeIn>

            <FadeIn direction="left" delay={0.2}>
              <div className="mt-10 p-6 bg-zinc-950 rounded-2xl text-white">
                <p className="text-xs tracking-widest uppercase text-zinc-500 mb-3 font-medium">
                  Mission
                </p>
                <p className="text-white/80 leading-relaxed text-sm">
                  不動産は人生における最大の意思決定のひとつです。
                  私たちは専門知識と誠実な対応で、お客様の大切な決断を
                  全力でサポートします。
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Right: Stats + Vision */}
          <div className="lg:pt-16">
            {/* Stats */}
            <div className="divide-y divide-zinc-100 border-t border-zinc-100 mb-8">
              {ABOUT_STATS.map((stat, i) => (
                <FadeIn key={stat.label} delay={0.1 * i} direction="right">
                  <div className="flex items-baseline gap-6 py-6">
                    <span className="font-display font-bold text-3xl sm:text-4xl text-zinc-950 leading-none whitespace-nowrap flex-shrink-0 min-w-[9rem]">
                      {stat.value}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-zinc-700 mb-0.5">{stat.label}</p>
                      <p className="text-xs text-zinc-400">{stat.note}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.35} direction="right">
              <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-100">
                <p className="text-xs tracking-widest uppercase text-zinc-400 mb-3 font-medium">
                  Vision
                </p>
                <p className="text-zinc-600 text-sm leading-relaxed">
                  地域に根ざした信頼できる不動産パートナーとして、
                  お客様の資産価値の最大化と豊かな暮らしの実現に
                  貢献し続けます。
                </p>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
