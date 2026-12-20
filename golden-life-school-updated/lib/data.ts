export const SCHOOL = {
  name: 'গোল্ডেন লাইফ পাবলিক স্কুল',
  nameEn: 'Golden Life Public School',
  tagline: 'জ্ঞানের আলোয় আলোকিত জীবন গড়ার প্রতিশ্রুতি',
  taglineEn: 'Illuminating Lives Through the Light of Knowledge',
  established: '২০১৫',
  location: 'পাইকরতলী, কাজিপুর, সিরাজগঞ্জ',
  code: '৪৫০৭৯৫',
  principal: 'ডাঃ মোঃ আমিনুল ইসলাম',
  principalQual: 'এম.বি.এস (ব্যবস্থাপনা), ডি.এইচ.এম.এস, ঢাকা',
  contact: {
    phone: ['01733696477', '01761484223'],
    email: 'g.l.k.g.a.p.h.s@gmail.com',
    address: 'পাইকরতলী, কাজিপুর, সিরাজগঞ্জ',
  },
  socials: {
    facebook: 'https://www.facebook.com/profile.php?id=100093972210530',
  },
  classes: [
    'প্লে', 'নার্সারি',
    'প্রথম শ্রেণি', 'দ্বিতীয় শ্রেণি', 'তৃতীয় শ্রেণি', 'চতুর্থ শ্রেণি', 'পঞ্চম শ্রেণি',
    'ষষ্ঠ শ্রেণি', 'সপ্তম শ্রেণি', 'অষ্টম শ্রেণি',
    'নবম শ্রেণি', 'দশম শ্রেণি'
  ],
  sections: ['বিজ্ঞান', 'মানবিক', 'ব্যবসায় শিক্ষা'],
  exams: ['প্রথম সাময়িক পরীক্ষা', 'নির্বাচনি পরীক্ষা', 'বার্ষিক পরীক্ষা'],
}

export const GRADING = [
  { gpa: '5.00', grade: 'A+', range: '80-100', point: 'সর্বোচ্চ' },
  { gpa: '4.00', grade: 'A', range: '70-79', point: 'অতি ভালো' },
  { gpa: '3.50', grade: 'A-', range: '60-69', point: 'ভালো' },
  { gpa: '3.00', grade: 'B', range: '50-59', point: 'সন্তোষজনক' },
  { gpa: '2.00', grade: 'C', range: '40-49', point: 'গ্রহণযোগ্য' },
  { gpa: '1.00', grade: 'D', range: '33-39', point: 'পাস' },
  { gpa: '0.00', grade: 'F', range: '0-32', point: 'অকৃতকার্য' },
]

export const NAV_LINKS = [
  { href: '/', label: 'হোম' },
  { href: '/about', label: 'আমাদের সম্পর্কে' },
  { href: '/academics', label: 'একাডেমিক' },
  { href: '/admission', label: 'ভর্তি' },
  { href: '/notice', label: 'নোটিশ' },
  { href: '/result', label: 'ফলাফল' },
  { href: '/gallery', label: 'গ্যালারি' },
  { href: '/blog', label: 'সংবাদ' },
  { href: '/contact', label: 'যোগাযোগ' },
]

// ── সাল (নিজে নিজে ঠিক হবে, প্রতি বছর বদলাতে হবে না) ──
export const toBn = (n: number | string) =>
  String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[Number(d)])

// ভর্তি সাধারণত আগের বছরের শেষ দিকে শুরু হয়:
// অক্টোবর–ডিসেম্বরে পরের বছরের ভর্তি, বাকি সময় চলতি বছরের।
export const admissionYear = () => {
  const now = new Date()
  return now.getMonth() >= 9 ? now.getFullYear() + 1 : now.getFullYear()
}
export const admissionYearBn = () => toBn(admissionYear())
export const currentYearBn = () => toBn(new Date().getFullYear())
