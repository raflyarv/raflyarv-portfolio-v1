import type { Metadata } from "next";
import { Inter, Martian_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { TabsProvider } from "./hooks/TabsContext";
import StarfieldCanvas from "./components/StarfieldCanvas";
import MotionProvider from "./components/MotionProvider";

const martianMono = Martian_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-martian-mono",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Muhammad T Rafly (RaflyARV) — Fullstack Developer & DevOps Engineer",
  description:
    "Personal portfolio of Muhammad T Rafly (RaflyARV) — Fullstack Developer & DevOps Engineer at CIMB Niaga (CIPTA Program), React Native explorer, space & sci-fi reader.",
  openGraph: {
    title: "Muhammad T Rafly (RaflyARV) — Fullstack Developer & DevOps Engineer",
    description:
      "Fullstack Developer on a DevOps journey at CIMB Niaga (CIPTA), reviving React Native mobile development, with a love for space, books, and sci-fi.",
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
      lang="en"
      className={`scroll-smooth ${martianMono.variable} ${inter.variable}`}
    >
      <body className="font-mono antialiased m-0 p-0 w-full min-h-screen relative">
        <StarfieldCanvas />
        <div className="relative z-10">
          <MotionProvider>
            <TabsProvider defaultIndex={1}>{children}</TabsProvider>
          </MotionProvider>
        </div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
