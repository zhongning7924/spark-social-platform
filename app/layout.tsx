import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Spark - 点燃兴趣，连接灵魂",
  description: "每一个兴趣都是火花，每一次连接都是燃烧。发现志同道合的朋友，分享精彩生活。",
  keywords: ["社交", "兴趣", "圈子", "分享", "连接"],
  authors: [{ name: "Spark Team" }],
  openGraph: {
    title: "Spark - 点燃兴趣，连接灵魂",
    description: "每一个兴趣都是火花，每一次连接都是燃烧",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
