import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Vote #8 — Retain Ephraim Nii Tan Sackey | NDC National Executive Committee Member",
  description:
    "Official NDC campaign webpage for Ephraim Nii Tan Sackey — The Beacon of Hope, #8 on the ballot sheet for National Executive Committee Member. Stronger Leadership. Greater Unity. A Brighter Future.",
  openGraph: {
    title: "Vote #8 — Retain Ephraim Nii Tan Sackey | NDC",
    description:
      "Vote #8 on the ballot sheet for Ephraim Nii Tan Sackey for National Executive Committee Member.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-hidden bg-[#031b11] text-white font-sans selection:bg-[#f5c518]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
