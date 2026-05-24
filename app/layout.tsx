import type { Metadata } from "next";
import { Cormorant_Garamond, Space_Mono, Noto_Serif_JP } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space",
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-noto",
});

export const metadata: Metadata = {
  title: "YOUR AI — あなたの哲学で、AIを動かす",
  description: "自分の価値観・哲学を先に設計し、AIがその哲学に基づいて意思決定を支援するWebサービス。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${cormorant.variable} ${spaceMono.variable} ${notoSerifJP.variable}`}>
      <body>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
