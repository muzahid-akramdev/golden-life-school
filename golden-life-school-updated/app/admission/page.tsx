'use client'
import { useState } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { supabase } from '@/lib/supabase'
import { CheckCircle, Send, Download } from 'lucide-react'
import { generateAdmissionPDF } from '@/lib/admissionPDF'
import { SCHOOL, admissionYearBn } from '@/lib/data'
import emailjs from 'emailjs-com'

const classes = ['প্লে', 'নার্সারি', 'প্রথম শ্রেণি', 'দ্বিতীয় শ্রেণি', 'তৃতীয় শ্রেণি', 'চতুর্থ শ্রেণি', 'পঞ্চম শ্রেণি', 'ষষ্ঠ শ্রেণি', 'সপ্তম শ্রেণি', 'অষ্টম শ্রেণি', 'নবম শ্রেণি', 'দশম শ্রেণি']

const studentRules = [
  'প্রত্যহ সময়ের পূর্বে বিদ্যালয়ে আগমন করা।',
  'বিদ্যালয়ের নির্দিষ্ট পোশাক পরিধান করা।',
  'প্রতি মাসের সকল পাওনাদি নির্দিষ্ট সময়ের মধ্যেই পরিশোধ করা।',
  'সহপাঠক্রমিক কার্যাবলি ও জাতীয় দিবসের কর্মসূচিতে অংশগ্রহণ করা।',
  'বিনা অনুমতিতে মোবাইল-ফোন বহন থেকে বিরত থাকা।',
  'বিনা কারণে অনুপস্থিত না থাকা এবং সার্বিক শৃঙ্খলা বজায় রাখা।',
]

const guardianRules = [
  'আমার সন্তানকে যথাসময়ে স্কুলে পাঠানোর জন্য সচেষ্ট থাকব।',
  'সন্তানকে বিদ্যালয়ের পোশাক ও পরিচয়পত্র পরিধান করিয়ে বিদ্যালয়ে প্রেরণ করতে বাধ্য থাকব।',
  'প্রতি মাসের ৫ তারিখের মধ্যে মাসিক বেতন-ভাতা প্রদানে বাধ্য থাকব।',
]

const attachments = [
  'পাসপোর্ট সাইজ রঙিন ছবি ৩ কপি',
  'জন্ম নিবন্ধন সনদপত্র ১ কপি',
  'প্রশংসা পত্র / প্রত্যয়ন পত্র ১ কপি',
  'পিতা-মাতার আইডি কার্ডের ফটোকপি ১ কপি',
]

export default function AdmissionPage() {
  const [form, setForm] = useState({
    student_name_bn: '', student_name_en: '', birth_registration: '',
    father_name_bn: '', father_name_en: '', father_id: '',
    mother_name_bn: '', mother_name_en: '', mother_id: '',
    class_applying: '',
    roll_number: '',
    perm_village: '', perm_post: '', perm_upazila: '', perm_district: '',
    curr_village: '', curr_post: '', curr_upazila: '', curr_district: '',
    dob: '', religion: '', nationality: 'বাংলাদেশী',
    father_occupation: '', mother_occupation: '',
    annual_income: '', land_area: '',
    transport: '',
    previous_school: '',
    phone_father: '', phone_mother: '',
    guardian_name: '',
  })
  const [sameAddress, setSameAddress] = useState(false)
  const [studentAgree, setStudentAgree] = useState(false)
  const [guardianAgree, setGuardianAgree] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submittedData, setSubmittedData] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))
  const field = "w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary-400 bangla"
  const label = "block text-sm font-medium text-neutral-700 mb-1 bangla"
  const legend = "font-display text-lg font-bold text-primary-800 mb-4 pb-2 border-b border-neutral-200 w-full bangla"

  const addressText = (v: string, p: string, u: string, d: string) =>
    [`গ্রাম: ${v}`, p && `ডাকঘর: ${p}`, u && `উপজেলা: ${u}`, d && `জেলা: ${d}`].filter(Boolean).join(', ')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const payload = {
      student_name_bn: form.student_name_bn,
      student_name_en: form.student_name_en,
      birth_registration: form.birth_registration,
      father_name_bn: form.father_name_bn,
      father_name_en: form.father_name_en,
      father_id: form.father_id,
      mother_name_bn: form.mother_name_bn,
      mother_name_en: form.mother_name_en,
      mother_id: form.mother_id,
      class_applying: form.class_applying,
      roll_number: form.roll_number,
      address_permanent: addressText(form.perm_village, form.perm_post, form.perm_upazila, form.perm_district),
      address_current: sameAddress
        ? addressText(form.perm_village, form.perm_post, form.perm_upazila, form.perm_district)
        : addressText(form.curr_village, form.curr_post, form.curr_upazila, form.curr_district),
      dob: form.dob || null,
      religion: form.religion,
      nationality: form.nationality,
      father_occupation: form.father_occupation,
      mother_occupation: form.mother_occupation,
      annual_income: form.annual_income,
      land_area: form.land_area,
      transport: form.transport,
      previous_school: form.previous_school,
      phone_father: form.phone_father,
      phone_mother: form.phone_mother,
      guardian_name: form.guardian_name,
      status: 'pending',
    }
    try {
      const { error: err } = await supabase.from('admissions').insert([payload])
      if (err) throw err
      // স্কুলের মেইলে নতুন আবেদনের খবর পাঠানো (ব্যর্থ হলেও আবেদন জমা থাকবে)
      try {
        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
        if (serviceId && templateId && publicKey) {
          await emailjs.send(serviceId, templateId, {
            from_name: payload.student_name_bn,
            from_phone: payload.phone_father,
            from_email: SCHOOL.contact.email,
            to_email: SCHOOL.contact.email,
            message: [
              'নতুন ভর্তি আবেদন জমা হয়েছে।',
              `শিক্ষার্থী: ${payload.student_name_bn} (${payload.student_name_en})`,
              `শ্রেণি: ${payload.class_applying}`,
              `পিতা: ${payload.father_name_bn} | মোবাইল: ${payload.phone_father}`,
              `মাতা: ${payload.mother_name_bn} | মোবাইল: ${payload.phone_mother || '-'}`,
              `ঠিকানা: ${payload.address_current}`,
              'বিস্তারিত অ্যাডমিন প্যানেলের ভর্তি আবেদন অংশে দেখুন।',
            ].join('\n'),
          }, publicKey)
        }
      } catch { /* মেইল না গেলেও আবেদন সফল */ }
      setSubmittedData(payload)
      setSubmitted(true)
    } catch (err: any) {
      setError('সমস্যা হয়েছে। পরে চেষ্টা করুন অথবা সরাসরি স্কুলে যোগাযোগ করুন।')
    }
    setLoading(false)
  }

  if (submitted) return (
    <>
      <Header />
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center max-w-md">
          <CheckCircle size={56} className="text-green-500 mx-auto mb-4" />
          <h2 className="font-display text-2xl font-bold text-neutral-800 mb-3 bangla">আবেদন সম্পন্ন!</h2>
          <p className="text-neutral-600 bangla leading-relaxed mb-6">
            আপনার ভর্তির আবেদন সফলভাবে জমা হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।
            স্কুলে আসার সময় সংযুক্ত কাগজপত্র সঙ্গে আনবেন।
          </p>
          <button
            onClick={() => generateAdmissionPDF(submittedData || form as any)}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-medium bangla mx-auto transition-colors mb-4"
          >
            <Download size={16} /> আবেদন ফর্ম ডাউনলোড করুন
          </button>
          <p className="text-sm text-neutral-500 bangla">
            যোগাযোগ: {SCHOOL.contact.phone[0]}
          </p>
        </div>
      </div>
      <Footer />
    </>
  )

  const addressFields = (prefix: 'perm' | 'curr', disabled: boolean) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className={label}>গ্রাম <span className="text-red-500">*</span></label>
        <input disabled={disabled} className={field} value={form[`${prefix}_village`]} onChange={e => set(`${prefix}_village`, e.target.value)} />
      </div>
      <div>
        <label className={label}>ডাকঘর</label>
        <input disabled={disabled} className={field} value={form[`${prefix}_post`]} onChange={e => set(`${prefix}_post`, e.target.value)} />
      </div>
      <div>
        <label className={label}>উপজেলা</label>
        <input disabled={disabled} className={field} value={form[`${prefix}_upazila`]} onChange={e => set(`${prefix}_upazila`, e.target.value)} />
      </div>
      <div>
        <label className={label}>জেলা</label>
        <input disabled={disabled} className={field} value={form[`${prefix}_district`]} onChange={e => set(`${prefix}_district`, e.target.value)} />
      </div>
    </div>
  )

  return (
    <>
      <Header />
      <main className="bg-neutral-50 min-h-screen">
        {/* Page header — কাগজের ফর্মের শিরোনামের আদলে */}
        <div className="bg-gradient-to-br from-primary-800 to-primary-900 text-white py-12">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <h1 className="font-display text-3xl font-bold mb-2 bangla">গোল্ডেন লাইফ পাবলিক স্কুল</h1>
            <p className="text-primary-200 bangla">পাইকরতলী, কাজিপুর, সিরাজগঞ্জ ◆ স্থাপিত: ২০১৫ ইং</p>
            <p className="text-primary-200 bangla text-sm mt-1">গণপ্রজাতন্ত্রী বাংলাদেশ সরকার কর্তৃক অনুমোদিত বিদ্যালয় (কোড: ৪৫০৭৯৫)</p>
            <p className="text-primary-200 bangla text-sm mt-1">পরিচালক: ডাঃ মোঃ আমিনুল ইসলাম, এম.বি.এস (ব্যবস্থাপনা), ডি.এইচ.এম.এস, ঢাকা</p>
            <p className="inline-block bg-gold-500 text-white font-semibold px-5 py-1.5 rounded-full mt-4 bangla">ভর্তির আবেদন ফরম — {admissionYearBn()}</p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-neutral-200 p-8 space-y-8">

                {/* শিক্ষার্থীর তথ্য */}
                <fieldset>
                  <legend className={legend}>শিক্ষার্থীর তথ্য</legend>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={label}>ছাত্র/ছাত্রীর নাম (বাংলায়) <span className="text-red-500">*</span></label>
                      <input className={field} value={form.student_name_bn} onChange={e => set('student_name_bn', e.target.value)} placeholder="বাংলায় পুরো নাম" />
                    </div>
                    <div>
                      <label className={label}>জন্ম নিবন্ধন নম্বর</label>
                      <input className={field} value={form.birth_registration} onChange={e => set('birth_registration', e.target.value)} placeholder="জন্ম নিবন্ধন সনদের নম্বর" />
                    </div>
                    <div className="md:col-span-2">
                      <label className={label}>ছাত্র/ছাত্রীর নাম (ইংরেজিতে) <span className="text-red-500">*</span></label>
                      <input className={field} value={form.student_name_en} onChange={e => set('student_name_en', e.target.value)} placeholder="Full name in English" />
                    </div>
                    <div>
                      <label className={label}>পিতা/অভিভাবকের নাম (বাংলায়) <span className="text-red-500">*</span></label>
                      <input className={field} value={form.father_name_bn} onChange={e => set('father_name_bn', e.target.value)} />
                    </div>
                    <div>
                      <label className={label}>পিতার আইডি নম্বর</label>
                      <input className={field} value={form.father_id} onChange={e => set('father_id', e.target.value)} />
                    </div>
                    <div>
                      <label className={label}>মাতার নাম (বাংলায়) <span className="text-red-500">*</span></label>
                      <input className={field} value={form.mother_name_bn} onChange={e => set('mother_name_bn', e.target.value)} />
                    </div>
                    <div>
                      <label className={label}>মাতার আইডি নম্বর</label>
                      <input className={field} value={form.mother_id} onChange={e => set('mother_id', e.target.value)} />
                    </div>
                    <div>
                      <label className={label}>পিতার নাম (ইংরেজিতে)</label>
                      <input className={field} value={form.father_name_en} onChange={e => set('father_name_en', e.target.value)} />
                    </div>
                    <div>
                      <label className={label}>মাতার নাম (ইংরেজিতে)</label>
                      <input className={field} value={form.mother_name_en} onChange={e => set('mother_name_en', e.target.value)} />
                    </div>
                  </div>

                  <p className="font-medium text-neutral-800 bangla mt-6 mb-3">স্থায়ী ঠিকানা</p>
                  {addressFields('perm', false)}

                  <div className="flex items-center justify-between mt-6 mb-3">
                    <p className="font-medium text-neutral-800 bangla">বর্তমান ঠিকানা</p>
                    <label className="flex items-center gap-2 text-sm text-neutral-600 bangla cursor-pointer">
                      <input type="checkbox" checked={sameAddress} onChange={e => setSameAddress(e.target.checked)} className="w-4 h-4 accent-primary-600" />
                      স্থায়ী ঠিকানার মতোই
                    </label>
                  </div>
                  {!sameAddress && addressFields('curr', false)}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div>
                      <label className={label}>জন্ম তারিখ <span className="text-red-500">*</span></label>
                      <input type="date" className={field} value={form.dob} onChange={e => set('dob', e.target.value)} />
                    </div>
                    <div>
                      <label className={label}>ধর্ম <span className="text-red-500">*</span></label>
                      <select className={field} value={form.religion} onChange={e => set('religion', e.target.value)}>
                        <option value="">নির্বাচন করুন</option>
                        {['ইসলাম','হিন্দু','খ্রিস্টান','বৌদ্ধ','অন্যান্য'].map(r => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={label}>জাতীয়তা <span className="text-red-500">*</span></label>
                      <input className={field} value={form.nationality} onChange={e => set('nationality', e.target.value)} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className={label}>পিতার পেশা</label>
                      <input className={field} value={form.father_occupation} onChange={e => set('father_occupation', e.target.value)} />
                    </div>
                    <div>
                      <label className={label}>মাতার পেশা</label>
                      <input className={field} value={form.mother_occupation} onChange={e => set('mother_occupation', e.target.value)} />
                    </div>
                    <div>
                      <label className={label}>বার্ষিক আয়</label>
                      <input className={field} value={form.annual_income} onChange={e => set('annual_income', e.target.value)} placeholder="যেমন: ২,০০,০০০ টাকা" />
                    </div>
                    <div>
                      <label className={label}>জমির পরিমাণ</label>
                      <input className={field} value={form.land_area} onChange={e => set('land_area', e.target.value)} placeholder="যেমন: ৫০ শতাংশ" />
                    </div>
                    <div>
                      <label className={label}>যে শ্রেণিতে ভর্তি ইচ্ছুক <span className="text-red-500">*</span></label>
                      <select className={field} value={form.class_applying} onChange={e => set('class_applying', e.target.value)}>
                        <option value="">শ্রেণি নির্বাচন করুন</option>
                        {classes.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={label}>যাতায়াতের মাধ্যম <span className="text-red-500">*</span></label>
                      <div className="flex gap-6 pt-2.5">
                        {['হেঁটে', 'গাড়িতে'].map(t => (
                          <label key={t} className="flex items-center gap-2 text-sm text-neutral-700 bangla cursor-pointer">
                            <input type="radio" name="transport" checked={form.transport === t} onChange={() => set('transport', t)} className="w-4 h-4 accent-primary-600" />
                            {t}
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className={label}>পূর্বে অধ্যয়নকৃত শিক্ষাপ্রতিষ্ঠানের নাম</label>
                      <input className={field} value={form.previous_school} onChange={e => set('previous_school', e.target.value)} placeholder="না থাকলে খালি রাখুন" />
                    </div>
                    <div>
                      <label className={label}>পূর্বের রোল নম্বর</label>
                      <input className={field} value={form.roll_number} onChange={e => set('roll_number', e.target.value)} />
                    </div>
                    <div>
                      <label className={label}>পিতার মোবাইল নম্বর <span className="text-red-500">*</span></label>
                      <input type="tel" className={field} value={form.phone_father} onChange={e => set('phone_father', e.target.value)} placeholder="01XXXXXXXXX" />
                    </div>
                    <div>
                      <label className={label}>মাতার মোবাইল নম্বর</label>
                      <input type="tel" className={field} value={form.phone_mother} onChange={e => set('phone_mother', e.target.value)} placeholder="01XXXXXXXXX" />
                    </div>
                  </div>
                </fieldset>

                {/* শিক্ষার্থীর অঙ্গীকার */}
                <fieldset>
                  <legend className={legend}>শিক্ষার্থীর অঙ্গীকার</legend>
                  <p className="text-neutral-700 bangla text-sm leading-relaxed mb-3">
                    আমি অঙ্গীকার করছি যে, অত্র প্রতিষ্ঠানের নিয়ম-কানুন জেনে এবং তা পালন করার প্রতিশ্রুতি দিয়ে অত্র প্রতিষ্ঠানে ভর্তির আবেদন করছি।
                  </p>
                  <ol className="space-y-1.5 text-sm text-neutral-700 bangla list-none">
                    {studentRules.map((r, i) => (
                      <li key={r}><span className="font-semibold text-primary-700">{['১','২','৩','৪','৫','৬'][i]}।</span> {r}</li>
                    ))}
                  </ol>
                  <label className="flex items-start gap-2 mt-4 text-sm text-neutral-800 bangla cursor-pointer">
                    <input type="checkbox" checked={studentAgree} onChange={e => setStudentAgree(e.target.checked)} className="w-4 h-4 mt-0.5 accent-primary-600" />
                    শিক্ষার্থী হিসেবে উপরের অঙ্গীকারে সম্মত আছি। <span className="text-red-500">*</span>
                  </label>
                </fieldset>

                {/* অভিভাবকের অঙ্গীকার */}
                <fieldset>
                  <legend className={legend}>পিতা/মাতা/অভিভাবকের অঙ্গীকার</legend>
                  <div className="mb-3">
                    <label className={label}>অভিভাবকের নাম (মোঃ/মোছাঃ) <span className="text-red-500">*</span></label>
                    <input className={field} value={form.guardian_name} onChange={e => set('guardian_name', e.target.value)} placeholder="অঙ্গীকারকারীর পুরো নাম" />
                  </div>
                  <p className="text-neutral-700 bangla text-sm leading-relaxed mb-3">
                    আমি নিম্নলিখিত বিষয়ে অঙ্গীকার করছি যে, আমি অত্র প্রতিষ্ঠানের সকল নিয়ম-কানুন মানতে বাধ্য থাকব।
                  </p>
                  <ol className="space-y-1.5 text-sm text-neutral-700 bangla list-none">
                    {guardianRules.map((r, i) => (
                      <li key={r}><span className="font-semibold text-primary-700">{['১','২','৩'][i]}।</span> {r}</li>
                    ))}
                  </ol>
                  <label className="flex items-start gap-2 mt-4 text-sm text-neutral-800 bangla cursor-pointer">
                    <input type="checkbox" checked={guardianAgree} onChange={e => setGuardianAgree(e.target.checked)} className="w-4 h-4 mt-0.5 accent-primary-600" />
                    অভিভাবক হিসেবে উপরের অঙ্গীকারে সম্মত আছি। <span className="text-red-500">*</span>
                  </label>
                </fieldset>

                {error && <p className="text-red-500 text-sm bangla bg-red-50 rounded-lg px-4 py-3">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white py-3.5 rounded-xl font-semibold transition-colors bangla"
                >
                  {loading ? 'জমা হচ্ছে...' : (<><Send size={18} /> আবেদন জমা দিন</>)}
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <div className="bg-primary-50 rounded-2xl p-6 border border-primary-200">
                <h3 className="font-bold text-primary-800 mb-3 bangla">সংযুক্তি</h3>
                <p className="text-sm text-neutral-600 bangla mb-3">স্কুলে আসার সময় নিচের কাগজপত্র সঙ্গে আনতে হবে:</p>
                <ul className="space-y-2 text-sm text-neutral-700 bangla">
                  {attachments.map(d => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="text-primary-600 mt-0.5">☐</span>{d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-neutral-200">
                <h3 className="font-bold text-neutral-800 mb-3 bangla">যোগাযোগ</h3>
                <p className="text-sm text-neutral-600 bangla">যেকোনো তথ্যের জন্য সরাসরি স্কুলে যোগাযোগ করুন।</p>
                <div className="mt-3 space-y-1">
                  {SCHOOL.contact.phone.map(p => (
                    <a key={p} href={`tel:${p}`} className="block text-primary-600 font-medium text-sm">{p}</a>
                  ))}
                  <a href={`mailto:${SCHOOL.contact.email}`} className="block text-primary-600 text-sm break-all">{SCHOOL.contact.email}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
