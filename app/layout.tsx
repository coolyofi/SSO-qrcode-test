import type { Metadata } from "next";
import "./globals.css";
import { Auth0Provider } from "@auth0/nextjs-auth0/client";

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
      <body>
        <Auth0Provider>{children}</Auth0Provider>
      </body>
    </html>
  );
}

