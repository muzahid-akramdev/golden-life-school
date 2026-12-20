import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'সংবাদ ও ব্লগ',
  description: 'গোল্ডেন লাইফ পাবলিক স্কুলের সর্বশেষ সংবাদ, অনুষ্ঠান ও শিক্ষামূলক লেখা।',
  alternates: { canonical: '/blog' },
  openGraph: { title: 'সংবাদ ও ব্লগ | গোল্ডেন লাইফ পাবলিক স্কুল', description: 'গোল্ডেন লাইফ পাবলিক স্কুলের সর্বশেষ সংবাদ, অনুষ্ঠান ও শিক্ষামূলক লেখা।', url: '/blog' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
