import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'পরীক্ষার ফলাফল',
  description: 'রোল, শ্রেণি ও পরীক্ষা দিয়ে গোল্ডেন লাইফ পাবলিক স্কুলের পরীক্ষার ফলাফল অনলাইনে দেখুন।',
  alternates: { canonical: '/result' },
  openGraph: { title: 'পরীক্ষার ফলাফল | গোল্ডেন লাইফ পাবলিক স্কুল', description: 'রোল, শ্রেণি ও পরীক্ষা দিয়ে গোল্ডেন লাইফ পাবলিক স্কুলের পরীক্ষার ফলাফল অনলাইনে দেখুন।', url: '/result' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
