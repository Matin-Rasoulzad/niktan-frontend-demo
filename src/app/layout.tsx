import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeScript } from "@/components/theme/ThemeScript";
import "./globals.css";

const iranYekan = localFont({
  src: "../../public/fonts/IRANYekanXVF.woff",
  variable: "--font-iran-yekan",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "تمرین امروز | نیکتن",
  description: "برنامه تمرینی روزانه با طراحی فارسی، راست به چپ و موبایل‌محور.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6F8F7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={iranYekan.variable}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
