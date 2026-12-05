import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import Script from "next/script";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import ScrollFx from "@/components/providers/ScrollFx";
import FirebaseAnalytics from "@/components/analytics/FirebaseAnalytics";
import OsFlag from "@/components/providers/OsFlag";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

// Link-preview copy (WhatsApp, X, LinkedIn). Search results use `title` and `description` below.
const SHARE_TITLE = "Broll — Videos clipped & edited before you do";
const SHARE_DESCRIPTION =
  "Drop in raw footage or a link. Broll's AI agent cuts, captions and colour grades it into videos that are ready to post.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Broll AI | Agentic AI Video Editor (Official Site)",
    template: "%s — Broll AI",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "AI video editor",
    "AI video editing software",
    "agentic video editing",
    "autonomous video editing",
    "AI video editing software",
    "automatic video editing",
    "AI captions",
    "AI color grading",
    "export XML to Premiere Pro",
    "video editing without timelines",
    "AI video search",
    "semantic video search",
    "AI clip finder",
    "search inside videos",
    "AI b-roll",
  ],
  category: "technology",
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
  },
  // Search Console / Bing Webmaster ownership. Set the env vars in Vercel —
  // undefined values are simply omitted from the head.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : {},
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#08090f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning // OsFlag adds data-os before React starts
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="font-sans">
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1701744898277137');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src="https://www.facebook.com/tr?id=1701744898277137&ev=PageView&noscript=1"
          />
        </noscript>
        <OsFlag />
        <Suspense fallback={null}>
          <FirebaseAnalytics />
        </Suspense>
        <SmoothScroll>{children}</SmoothScroll>
        <ScrollFx />
      </body>
    </html>
  );
}
