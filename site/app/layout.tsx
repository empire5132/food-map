import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "私人美食地圖",
  description: "從自己的收藏中找下一餐。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>
        <header className="shell"><a href="/">私人美食地圖</a><a href="/settings">設定</a></header>
        <main className="shell">{children}</main>
      </body>
    </html>
  );
}
