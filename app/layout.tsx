import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prachi Bhushan | Backend, Distributed Systems & GenAI Portfolio",
  description:
    "A futuristic cyberpunk RPG portfolio for Prachi Bhushan, Computer Science undergraduate building backend services, REST APIs, distributed systems, and GenAI applications.",
  keywords: ["Prachi Bhushan", "Backend Engineer", "Distributed Systems", "GenAI", "Software Development Intern", "Portfolio"],
  openGraph: {
    title: "Prachi Bhushan | Backend, Distributed Systems & GenAI Portfolio",
    description: "Explore Prachi Bhushan's projects, skills, work experience, and achievements through a playable cyberpunk developer interface.",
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
