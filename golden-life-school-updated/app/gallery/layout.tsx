import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'গ্যালারি',
  description: 'গোল্ডেন লাইফ পাবলিক স্কুলের অনুষ্ঠান ও ক্যাম্পাস জীবনের ছবি।',
  alternates: { canonical: '/gallery' },
  openGraph: { title: 'গ্যালারি | গোল্ডেন লাইফ পাবলিক স্কুল', description: 'গোল্ডেন লাইফ পাবলিক স্কুলের অনুষ্ঠান ও ক্যাম্পাস জীবনের ছবি।', url: '/gallery' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
