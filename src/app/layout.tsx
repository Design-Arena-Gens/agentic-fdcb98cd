import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cybersecurity AI Model Briefing 2024",
  description:
    "Stay up to date with the latest generative AI copilots for security operations, including Microsoft Security Copilot, Google Sec-PaLM 2, CrowdStrike Charlotte AI, SentinelOne Purple AI, Palo Alto Networks Security AI Auto-Pilot, and Recorded Future AI.",
  metadataBase: new URL("https://agentic-fdcb98cd.vercel.app"),
  openGraph: {
    title: "Cybersecurity AI Model Briefing 2024",
    description:
      "Compare the newest AI copilots for threat detection, response, and intelligence across Microsoft, Google, CrowdStrike, SentinelOne, Palo Alto Networks, and Recorded Future.",
    url: "https://agentic-fdcb98cd.vercel.app",
    siteName: "Cybersecurity AI Model Briefing",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cybersecurity AI Model Briefing 2024",
    description:
      "Key capabilities and release timelines for the latest AI copilots in security operations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
