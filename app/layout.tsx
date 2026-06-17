import type { Metadata } from "next";
import { EB_Garamond, Inter, Manrope } from "next/font/google";
import { ScrollToTop } from "@/components/ScrollToTop";
import { DevToolbar } from "@/components/DevToolbar";
import { ASSESSMENT_TAGLINE, PAGE_TITLE, SITE_NAME } from "@/lib/brand";
import "./globals.css";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: PAGE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: `${SITE_NAME} · ${ASSESSMENT_TAGLINE}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${ebGaramond.variable} ${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0..1,0&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ScrollToTop />
        {children}
        {process.env.NODE_ENV === "development" && <DevToolbar />}
      </body>
    </html>
  );
}
