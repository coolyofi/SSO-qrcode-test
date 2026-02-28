import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "统一认证测试中心",
  description: "WebKit 渲染能力验证 · Jamf ADE 环境",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

