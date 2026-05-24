import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans, Syne } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: '--font-serif'
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: '--font-sans'
})

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: '--font-display'
})

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://isodentyt.com')

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ISODENT YT | Dental Laboratory — Tirana, Albania',
    template: '%s | ISODENT YT',
  },
  description:
    'ISODENT YT is a premium dental laboratory in Tirana, Albania. Specializing in implant prosthetics, zirconia & disilicate crowns, metal ceramic, waxup, and provisional restorations.',
  keywords: [
    'dental laboratory', 'dental lab Albania', 'dental lab Tirana',
    'implant prosthetics', 'zirconia crowns', 'disilicate veneers',
    'metal ceramic', 'provisional crowns', 'waxup dental',
    'laborator dentar', 'laborator dentar Tiranë', 'ISODENT YT',
  ],
  authors: [{ name: 'ISODENT YT' }],
  creator: 'ISODENT YT',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'ISODENT YT',
    title: 'ISODENT YT | Dental Laboratory — Tirana, Albania',
    description:
      'Premium dental laboratory in Tirana, Albania. Implants, zirconia, disilicate, metal ceramic, waxup, and provisional restorations crafted with precision.',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 600,
        alt: 'ISODENT YT Dental Laboratory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ISODENT YT | Dental Laboratory — Tirana, Albania',
    description:
      'Premium dental laboratory in Tirana, Albania. Implants, zirconia, disilicate, metal ceramic, waxup, and provisional restorations.',
    images: ['/logo.png'],
  },
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  alternates: {
    canonical: siteUrl,
  },
  other: {
    'geo.region': 'AL-11',
    'geo.placename': 'Tirana, Albania',
    'geo.position': '41.3333638738496;19.790572753541703',
    'ICBM': '41.3333638738496, 19.790572753541703',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  name: 'ISODENT YT',
  description:
    'Premium dental laboratory in Tirana, Albania specializing in implant prosthetics, zirconia and disilicate restorations, metal ceramic, waxup, and provisional crowns.',
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: `${siteUrl}/logo.png`,
  telephone: '+355695555055',
  email: 'isodent.yt@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Former Airfield Park',
    addressLocality: 'Tirana',
    addressCountry: 'AL',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 41.3333638738496,
    longitude: 19.790572753541703,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:00',
    },
  ],
  sameAs: [
    'https://facebook.com/p/Isodent-YT-61553458702450/',
    'https://instagram.com/isodent.yt',
    'https://tiktok.com/@isodent.yt.group',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} ${syne.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}