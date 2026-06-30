import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeScript } from "@/components/theme/ThemeScript";
import "./globals.css";

const peyda = localFont({
  src: "../../public/fonts/PeydaWebVF_subset.woff2",
  variable: "--font-peyda",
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
    <html lang="fa" dir="rtl" className={peyda.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
