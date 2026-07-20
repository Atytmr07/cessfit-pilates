import type { Metadata, Viewport } from "next";
import { Fraunces, Mulish, Parisienne } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-mulish",
  display: "swap",
});

const parisienne = Parisienne({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-parisienne",
  display: "swap",
});

const SITE_URL = "https://cessfitpilates.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Cessfit | Serdivan Sakarya Pilates, Yoga & Personal Training Stüdyosu",
  description:
    "Serdivan, Sakarya'da birebir Pilates, Yoga ve kişisel antrenman. Cessfit atölyesinde bedeninizi tanıyın, size özel programla güçlenin. Randevu: 0545 767 74 14.",
  keywords: [
    "Serdivan pilates",
    "Sakarya pilates",
    "reformer pilates Sakarya",
    "birebir pilates",
    "Serdivan yoga",
    "kişisel antrenman Sakarya",
    "Cessfit",
    "özel ders pilates Serdivan",
  ],
  authors: [{ name: "Cessfit" }],
  creator: "Cessfit",
  publisher: "Cessfit",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "Cessfit",
    title:
      "Cessfit | Serdivan Sakarya Pilates, Yoga & Personal Training Stüdyosu",
    description:
      "Serdivan, Sakarya'da birebir Pilates, Yoga ve kişisel antrenman. Cessfit atölyesinde bedeninizi tanıyın, size özel programla güçlenin. Randevu: 0545 767 74 14.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Cessfit — Serdivan Sakarya Pilates & Yoga Atölyesi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Cessfit | Serdivan Sakarya Pilates, Yoga & Personal Training Stüdyosu",
    description:
      "Serdivan, Sakarya'da birebir Pilates, Yoga ve kişisel antrenman. Randevu: 0545 767 74 14.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#F3EEE6",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

/** LocalBusiness structured data — helps the studio surface in local search. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": `${SITE_URL}#studio`,
  name: "Cessfit",
  description:
    "Serdivan, Sakarya'da birebir Pilates, Yoga ve kişisel antrenman atölyesi.",
  image: `${SITE_URL}/logo.png`,
  logo: `${SITE_URL}/logo.png`,
  url: SITE_URL,
  telephone: "+905457677414",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Kaya 2 İş Merkezi, Kemalpaşa, 105. Sokak No:3, İç Kapı No:201",
    addressLocality: "Serdivan",
    addressRegion: "Sakarya",
    postalCode: "54050",
    addressCountry: "TR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.7683,
    longitude: 30.3736,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "22:00",
    },
  ],
  sameAs: ["https://www.instagram.com/cessfitpilates"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "42",
    bestRating: "5",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="tr"
      className={`${fraunces.variable} ${mulish.variable} ${parisienne.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {/* Handmade-paper fibre overlay. Sits above everything so the whole
            page reads as one sheet of stock, not per-section patches.
            Whisper-faint by design — the SVG's own alpha is 0.055. */}
        <div
          aria-hidden="true"
          className="paper-texture pointer-events-none fixed inset-0 z-[60] opacity-[0.5]"
        />
      </body>
    </html>
  );
}
