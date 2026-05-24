import { MessageCircle } from "lucide-react";
import { COMPANY, FEATURES, NAV_ITEMS, SOCIAL_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-zinc-500 text-sm">▸</span>
              <span className="font-display font-bold text-white text-lg">
                {COMPANY.name}
              </span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed">
              {COMPANY.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">
              サイトマップ
            </h3>
            <nav className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-zinc-500 hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">連絡先</h3>
            <div className="flex flex-col gap-2 text-sm text-zinc-500">
              <p>{COMPANY.address}</p>
              <p>TEL: {COMPANY.tel}</p>
              <p>Email: {COMPANY.email}</p>
            </div>
            {(FEATURES.line || FEATURES.instagram) && (
              <div className="flex gap-3 mt-5">
                {FEATURES.line && (
                  <a
                    href={SOCIAL_LINKS.line}
                    aria-label="LINEで相談する"
                    className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-green-600 flex items-center justify-center transition-colors"
                  >
                    <MessageCircle size={18} className="text-white" />
                  </a>
                )}
                {FEATURES.instagram && (
                  <a
                    href={SOCIAL_LINKS.instagram}
                    aria-label="Instagramを見る"
                    className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-pink-600 flex items-center justify-center transition-colors"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p className="text-xs text-zinc-700">{COMPANY.established}設立</p>
        </div>
      </div>
    </footer>
  );
}
