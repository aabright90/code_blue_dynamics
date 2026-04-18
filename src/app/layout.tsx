import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Code Blue Dynamics — Emergency Code Surgery & Multi-Stack Rescue",
  description:
    "Emergency services for pre- and post-production apps. High-velocity JS/TS triage plus AI-augmented rescue across legacy backends — React, React Native, Node, PHP, .NET, Java, and more.",
  keywords: [
    "React Native",
    "React",
    "Node.js",
    "TypeScript",
    "legacy rescue",
    "PHP",
    "Laravel",
    ".NET",
    "Java",
    "software consultant",
    "code surgery",
  ],
  openGraph: {
    title: "Code Blue Dynamics",
    description: "Emergency code surgery — JS/TS strike team, multi-stack trauma center.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-zinc-950 text-zinc-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
