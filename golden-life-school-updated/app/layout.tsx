import type { Metadata } from 'next'
import './globals.css'

const SITE = 'https://golden-life-school.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'গোল্ডেন লাইফ পাবলিক স্কুল | পাইকরতলী, কাজিপুর, সিরাজগঞ্জ',
    template: '%s | গোল্ডেন লাইফ পাবলিক স্কুল',
  },
  description: 'গোল্ডেন লাইফ পাবলিক স্কুল — পাইকরতলী, কাজিপুর, সিরাজগঞ্জ। প্লে থেকে দশম শ্রেণি পর্যন্ত মানসম্মত শিক্ষা। ভর্তি, নোটিশ ও পরীক্ষার ফলাফল অনলাইনে দেখুন।',
  keywords: ['গোল্ডেন লাইফ পাবলিক স্কুল','Golden Life Public School','কাজিপুর স্কুল','সিরাজগঞ্জ স্কুল','পাইকরতলী','ভর্তি','পরীক্ষার ফলাফল','kazipur school','sirajganj school'],
  authors: [{ name: 'গোল্ডেন লাইফ পাবলিক স্কুল' }],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'গোল্ডেন লাইফ পাবলিক স্কুল',
    description: 'পাইকরতলী, কাজিপুর, সিরাজগঞ্জ — প্লে থেকে দশম শ্রেণি পর্যন্ত মানসম্মত শিক্ষা।',
    url: SITE,
    siteName: 'গোল্ডেন লাইফ পাবলিক স্কুল',
    locale: 'bn_BD',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'গোল্ডেন লাইফ পাবলিক স্কুল',
    description: 'পাইকরতলী, কাজিপুর, সিরাজগঞ্জ — প্লে থেকে দশম শ্রেণি পর্যন্ত মানসম্মত শিক্ষা।',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'School',
  name: 'গোল্ডেন লাইফ পাবলিক স্কুল',
  alternateName: 'Golden Life Public School',
  url: SITE,
  foundingDate: '2015',
  email: 'g.l.k.g.a.p.h.s@gmail.com',
  telephone: ['+8801733696477', '+8801761484223'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'পাইকরতলী',
    addressLocality: 'কাজিপুর',
    addressRegion: 'সিরাজগঞ্জ',
    addressCountry: 'BD',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
