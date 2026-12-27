import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { TopNavbar } from "@/components/retro/TopNavbar";
import { RetroFooter } from "@/components/retro/RetroFooter";
import { VisitorExperience } from "@/components/retro/VisitorExperience";

const allo = localFont({
  src: [
    { path: "./fonts/Allo-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/Allo-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/Allo-Bold.otf", weight: "700", style: "normal" },
    { path: "./fonts/Allo-Black.otf", weight: "900", style: "normal" },
  ],
  variable: "--font-allo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Solomon George | Mobile Dev",
  description:
    "A growing portfolio of mobile apps, web experiments, interface details, and build notes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${allo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#2347F5] text-[#111111] selection:bg-[#FFC400] selection:text-black">
        <VisitorExperience>
          <TopNavbar />
          <div className="flex-1">{children}</div>
          <RetroFooter />
        </VisitorExperience>
      </body>
    </html>
  );
}
