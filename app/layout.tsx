import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const notoSerifJP = Noto_Serif_JP({
  variable: "--font-noto-serif-jp",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Link Test株式会社 | 不動産コンサルティング",
  description:
    "不動産の売買・賃貸・仲介・管理から土地活用のコンサルティングまで。Link Test株式会社が丁寧にサポートします。",
  openGraph: {
    title: "Link Test株式会社 | 不動産コンサルティング",
    description:
      "不動産の売買・賃貸・仲介・管理から土地活用のコンサルティングまで。Link Test株式会社が丁寧にサポートします。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSansJP.variable} ${notoSerifJP.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <Toaster position="bottom-center" richColors />
      </body>
    </html>
  );
}
