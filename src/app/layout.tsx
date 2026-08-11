import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import "./globals.css";

/* Two families, each with a job: Inter carries every word you actually read,
   Instrument Serif is reserved for display moments. Loaded through next/font,
   which self-hosts them — no request to Google at runtime, no layout shift. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  /* The literal job titles appear in the title tag because recruiters and
     applicant tracking systems search for role names, not for taglines. */
  title: {
    default: `${site.name} — Front-End Developer / Full-Stack Developer`,
    template: `%s — ${site.name}`,
  },
  description: site.metaDescription,
  keywords: [
    "Front-End Developer",
    "Full-Stack Developer",
    "React Developer",
    "JavaScript",
    "Flask",
    "Express",
    "Node.js",
    "MongoDB",
    "Ruby on Rails",
    "Boornima S P",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — Front-End Developer / Full-Stack Developer`,
    description: site.metaDescription,
    url: site.url,
    locale: "en_IN",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${site.name} — front-end focused developer, three full-stack apps shipped`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Front-End Developer / Full-Stack Developer`,
    description: site.metaDescription,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

/** Structured data, so a search result can show the role and the links rather
 *  than just a page title. */
function PersonSchema() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.jobTitle,
    email: `mailto:${site.email}`,
    url: site.url,
    description: site.headline,
    address: { "@type": "PostalAddress", addressCountry: "IN" },
    sameAs: [site.github, site.linkedin],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University College of Engineering, Nagercoil",
    },
    knowsAbout: [
      "React",
      "JavaScript",
      "TypeScript",
      "Next.js",
      "Python",
      "Flask",
      "Express",
      "MongoDB",
      "Ruby on Rails",
    ],
  };
  return (
    <script
      type="application/ld+json"
      // Static, author-controlled object — no user input reaches this.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrument.variable}`}
      /* The inline script below adds a `js` class to this element before React
         hydrates, so the server and client markup differ here by design. */
      suppressHydrationWarning
    >
      <head>
        {/* Marks the document as script-capable before first paint. The CSS
            reveal states are scoped to `.js`, so if this never runs the page
            renders fully visible rather than blank. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
        <PersonSchema />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Reveal />
      </body>
    </html>
  );
}
