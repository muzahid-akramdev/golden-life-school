import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'যোগাযোগ',
  description: 'গোল্ডেন লাইফ পাবলিক স্কুল, পাইকরতলী, কাজিপুর, সিরাজগঞ্জ। ফোন: ০১৭৩৩-৬৯৬৪৭৭, ০১৭৬১-৪৮৪২২৩।',
  alternates: { canonical: '/contact' },
  openGraph: { title: 'যোগাযোগ | গোল্ডেন লাইফ পাবলিক স্কুল', description: 'গোল্ডেন লাইফ পাবলিক স্কুল, পাইকরতলী, কাজিপুর, সিরাজগঞ্জ। ফোন: ০১৭৩৩-৬৯৬৪৭৭, ০১৭৬১-৪৮৪২২৩।', url: '/contact' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
