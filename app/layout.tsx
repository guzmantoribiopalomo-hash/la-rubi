import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";

import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";

import "@/styles/globals.scss";

import CookieProvider from "@/components/cookies/cookie-provider/CookieProvider";
import CookieBanner from "@/components/cookies/cookie-banner/CookieBanner";
import CookieSettings from "@/components/cookies/cookie-settings/CookieSettings";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Churrería La Rubí",
  description:
    "Cinco generaciones elaborando churros artesanos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${montserrat.variable} ${playfair.variable}`}
      >
        <CookieProvider>
          <Header />
          {children}
          <Footer />
          <CookieBanner />
          <CookieSettings />
        </CookieProvider>
      </body>
    </html>
  );
}