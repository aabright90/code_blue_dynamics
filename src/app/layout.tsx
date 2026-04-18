import type { Metadata } from "next";
import "./globals.css";

const SITE = new URL("https://codebluedynamics.com");

const OG_TITLE = "Code Blue Dynamics | Emergency Code Surgery";
const OG_DESCRIPTION =
  "Emergency services for flatlining pre & post-production apps. Specializing in React Native, React, Node.js, and cloud infrastructure rescue. I stop the bleeding and stabilize your codebase.";

export const metadata: Metadata = {
  metadataBase: SITE,
  title: {
    default: OG_TITLE,
    template: "%s | Code Blue Dynamics",
  },
  description: OG_DESCRIPTION,
  keywords:
    "React Native rescue, Node.js stabilization, legacy code refactoring, app triage, software emergency, React Native expert, codebase resuscitation, Firebase rescue",
  authors: [{ name: "Austen", url: SITE.toString() }],
  creator: "Code Blue Dynamics",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    type: "website",
    url: SITE,
    siteName: "Code Blue Dynamics",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Code Blue Dynamics — emergency code surgery for React Native and Node.js",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const professionalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Code Blue Dynamics",
  description:
    "Specialized software agency providing emergency code surgery and architectural stabilization for React Native and Node.js applications.",
  founder: {
    "@type": "Person",
    name: "Austen",
  },
  priceRange: "$$$",
  url: `${SITE.origin}/`,
  logo: `${SITE.origin}/icon.png`,
  image: `${SITE.origin}/og-image.jpg`,
  areaServed: {
    "@type": "Place",
    name: "Worldwide",
  },
  serviceType: [
    "React Native development",
    "React web development",
    "Node.js backend stabilization",
    "Ruby on Rails support",
    "Cloud infrastructure (AWS, Firebase, Supabase)",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-zinc-950 text-zinc-100 overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(professionalServiceJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
