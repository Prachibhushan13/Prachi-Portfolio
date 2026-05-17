import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prachi Bhushan | AI Engineer Portfolio",
  description:
    "A futuristic cyberpunk RPG portfolio for Prachi Bhushan, Computer Science undergraduate, AI engineer, full stack developer, and automation builder.",
  keywords: ["Prachi Bhushan", "AI Engineer", "Full Stack Developer", "GenAI", "Portfolio"],
  openGraph: {
    title: "Prachi Bhushan | AI Engineer Portfolio",
    description: "Explore Prachi Bhushan's projects, skills, missions, and achievements through a playable cyberpunk developer interface.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
