import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'একাডেমিক',
  description: 'প্লে থেকে দশম শ্রেণি পর্যন্ত পাঠ্যক্রম, বিষয় ও মূল্যায়ন পদ্ধতি — গোল্ডেন লাইফ পাবলিক স্কুল।',
  alternates: { canonical: '/academics' },
  openGraph: { title: 'একাডেমিক | গোল্ডেন লাইফ পাবলিক স্কুল', description: 'প্লে থেকে দশম শ্রেণি পর্যন্ত পাঠ্যক্রম, বিষয় ও মূল্যায়ন পদ্ধতি — গোল্ডেন লাইফ পাবলিক স্কুল।', url: '/academics' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
