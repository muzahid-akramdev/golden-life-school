import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'নোটিশ',
  description: 'গোল্ডেন লাইফ পাবলিক স্কুলের সর্বশেষ নোটিশ ও ঘোষণা।',
  alternates: { canonical: '/notice' },
  openGraph: { title: 'নোটিশ | গোল্ডেন লাইফ পাবলিক স্কুল', description: 'গোল্ডেন লাইফ পাবলিক স্কুলের সর্বশেষ নোটিশ ও ঘোষণা।', url: '/notice' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
