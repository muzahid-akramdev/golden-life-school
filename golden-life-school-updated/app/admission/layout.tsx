import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ভর্তি আবেদন',
  description: 'গোল্ডেন লাইফ পাবলিক স্কুলে অনলাইনে ভর্তির আবেদন করুন। প্লে থেকে দশম শ্রেণি পর্যন্ত ভর্তি চলছে।',
  alternates: { canonical: '/admission' },
  openGraph: { title: 'ভর্তি আবেদন | গোল্ডেন লাইফ পাবলিক স্কুল', description: 'গোল্ডেন লাইফ পাবলিক স্কুলে অনলাইনে ভর্তির আবেদন করুন। প্লে থেকে দশম শ্রেণি পর্যন্ত ভর্তি চলছে।', url: '/admission' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
