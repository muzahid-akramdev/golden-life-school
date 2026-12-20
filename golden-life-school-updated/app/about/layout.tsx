import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'আমাদের সম্পর্কে',
  description: 'গোল্ডেন লাইফ পাবলিক স্কুলের ইতিহাস, লক্ষ্য ও পরিচালনা পর্ষদ সম্পর্কে জানুন। পাইকরতলী, কাজিপুর, সিরাজগঞ্জ।',
  alternates: { canonical: '/about' },
  openGraph: { title: 'আমাদের সম্পর্কে | গোল্ডেন লাইফ পাবলিক স্কুল', description: 'গোল্ডেন লাইফ পাবলিক স্কুলের ইতিহাস, লক্ষ্য ও পরিচালনা পর্ষদ সম্পর্কে জানুন। পাইকরতলী, কাজিপুর, সিরাজগঞ্জ।', url: '/about' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
