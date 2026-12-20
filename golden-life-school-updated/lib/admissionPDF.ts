// কাগজের ভর্তি ফরমের (Admission_Form_GLPS.docx) আদলে A4 প্রিন্ট/PDF
// রং: নেভি #12306B, সোনালি #B8892B, হালকা নীল #EAF0FA, ক্রিম #FBF8F0

export type AdmissionData = {
  student_name_bn?: string
  student_name_en?: string
  birth_registration?: string
  father_name_bn?: string
  father_name_en?: string
  father_id?: string
  mother_name_bn?: string
  mother_name_en?: string
  mother_id?: string
  class_applying?: string
  roll_number?: string
  dob?: string
  religion?: string
  nationality?: string
  address_permanent?: string
  address_current?: string
  phone_father?: string
  phone_mother?: string
  father_occupation?: string
  mother_occupation?: string
  annual_income?: string
  land_area?: string
  transport?: string
  previous_school?: string
  guardian_name?: string
}

const esc = (v?: string) =>
  (v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const toBn = (v: string | number) =>
  String(v).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[Number(d)])

const fmtDate = (iso?: string) => {
  if (!iso) return ''
  const d = new Date(iso)
  if (isNaN(d.getTime())) return esc(iso)
  return toBn(`${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`)
}

export function buildAdmissionHTML(data: AdmissionData) {
  const today = fmtDate(new Date().toISOString())
  const tick = (t: string) => (data.transport === t ? '<span class="tick">✓</span>' : '☐')
  const f = (label: string, value?: string, cls = '') =>
    `<div class="field ${cls}"><span class="lb">${label}</span><span class="val">${esc(value)}</span></div>`

  return `<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="UTF-8">
<title>ভর্তির আবেদন ফরম — ${esc(data.student_name_bn)}</title>
<link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@700;800&display=swap" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  @page { size: A4; margin: 0; }
  html, body { background: #e8e8e8; }
  body { font-family: 'Hind Siliguri', sans-serif; color: #1F1F1F; }
  .page {
    width: 210mm; height: 296mm; margin: 0 auto; background: #fff;
    padding: 5mm 8mm;
  }
  .frame {
    height: 100%; border: 2.2px solid #12306B; outline: 1px solid #12306B;
    outline-offset: 3px; padding: 3.5mm 5.5mm 3mm; display: flex; flex-direction: column;
  }
  /* ── শিরোনাম ── */
  .head { display: flex; gap: 4mm; align-items: flex-start; }
  .logo { width: 17mm; height: 17mm; flex-shrink: 0; }
  .head-mid { flex: 1; text-align: center; }
  .school-name {
    font-family: 'Noto Serif Bengali', serif; font-size: 23px; font-weight: 800;
    color: #12306B; line-height: 1.15;
  }
  .gold-rule { border: none; border-top: 1.2px solid #B8892B; margin: 2mm 6mm 1.5mm; }
  .addr { font-size: 12.5px; color: #12306B; font-weight: 600; }
  .addr .diamond { color: #B8892B; }
  .sub { font-size: 11px; margin-top: 0.6mm; }
  .photo {
    width: 21mm; height: 20mm; flex-shrink: 0; background: #FBF8F0;
    border: 1.2px solid #B8892B; outline: 0.6px solid #B8892B; outline-offset: 2px;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    color: #12306B; text-align: center;
  }
  .photo b { font-size: 15px; }
  .photo span { font-size: 10.5px; }
  .double-rule { border-top: 3px solid #12306B; border-bottom: 1px solid #B8892B; height: 1.6mm; margin: 2.4mm 0 0; }
  .form-title {
    align-self: center; background: #12306B; color: #fff; font-size: 16px; font-weight: 700;
    padding: 1.1mm 14mm; margin: -2.8mm 0 1.8mm; position: relative;
    box-shadow: inset 0 0 0 1px #12306B, inset 0 0 0 2.5px #B8892B;
  }
  /* ── বিভাগ ── */
  .sec {
    background: #EAF0FA; border-left: 4px solid #B8892B; color: #12306B;
    font-size: 13.5px; font-weight: 700; padding: 0.6mm 3mm; margin: 1.2mm 0 0.9mm;
  }
  .sec:first-of-type { margin-top: 0; }
  /* ── ঘর ── */
  .row { display: flex; gap: 5mm; }
  .field { display: flex; align-items: flex-end; gap: 2mm; margin-bottom: 0.5mm; flex: 1; min-width: 0; }
  .lb { color: #12306B; font-size: 11.5px; font-weight: 500; white-space: nowrap; line-height: 1.25; }
  .val {
    flex: 1; min-width: 12mm; border-bottom: 1px dotted #7a7a7a; font-size: 12px;
    line-height: 1.2; padding: 0 1mm 0.4mm; min-height: 3.6mm; word-break: break-word;
  }
  .w-wide { flex: 1.6; } .w-narrow { flex: 0.75; }
  .check { font-size: 12.5px; color: #12306B; white-space: nowrap; }
  .tick { display:inline-block; width:3.6mm; height:3.6mm; line-height:3.6mm; text-align:center; border:1px solid #12306B; color:#B8892B; font-weight:700; font-size:11px; vertical-align:-0.6mm; }
  /* ── অঙ্গীকার ── */
  .pledge { font-size: 11px; line-height: 1.32; }
  .pledge .name-line { display: inline-block; min-width: 45mm; border-bottom: 1px dotted #7a7a7a; padding: 0 2mm; font-weight: 600; }
  .rules { display: grid; grid-template-columns: 1fr 1fr; column-gap: 6mm; margin-top: 1.6mm; }
  .rules div, .rules-single div { font-size: 11px; line-height: 1.28; margin-bottom: 0.45mm; }
  .rules b, .rules-single b { color: #B8892B; font-weight: 700; }
  .sig-row { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 1.4mm; }
  .sig { text-align: center; min-width: 48mm; }
  .sig .line { border-bottom: 1px dotted #7a7a7a; height: 3mm; }
  .sig .cap { color: #12306B; font-weight: 700; font-size: 12.5px; margin-top: 1mm; }
  .date { font-size: 12.5px; color: #12306B; }
  .date .val { display: inline-block; min-width: 32mm; }
  /* ── সংযুক্তি + অধ্যক্ষ ── */
  .bottom { display: flex; gap: 5mm; margin-top: 1.5mm; align-items: flex-start; }
  .attach { flex: 1.45; }
  .attach .sec { margin-top: 0; }
  .attach div { font-size: 11px; margin-bottom: 0.7mm; }
  .attach b { color: #B8892B; }
  .attach-grid { display: grid; grid-template-columns: 1fr 1fr; column-gap: 4mm; }
  .principal {
    flex: 0.85; background: #FBF8F0; border: 1px solid #B8892B; text-align: center;
    padding: 1.8mm 3mm 1.6mm;
  }
  .principal .sig-space { height: 3mm; border-bottom: 1px dotted #b8a888; margin-bottom: 2mm; }
  .principal .pname { color: #12306B; font-weight: 700; font-size: 13.5px; }
  .principal .pqual { font-size: 11.5px; }
  .principal .ptitle { color: #B8892B; font-weight: 700; font-size: 12px; margin-top: 0.5mm; }
  .print-btn {
    display: block; margin: 6mm auto; background: #12306B; color: #fff; border: none;
    padding: 10px 28px; border-radius: 8px; cursor: pointer; font-size: 15px;
    font-family: 'Hind Siliguri', sans-serif;
  }
  @media print {
    html, body { background: #fff; }
    .print-btn { display: none !important; }
    * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }
</style>
</head>
<body>
<div class="page"><div class="frame">

  <div class="head">
    <svg class="logo" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" fill="#12306B"/>
      <circle cx="50" cy="50" r="43" fill="none" stroke="#B8892B" stroke-width="1.5"/>
      <rect x="28" y="38" width="21" height="32" rx="2" fill="#ffffff" opacity="0.92"/>
      <rect x="51" y="38" width="21" height="32" rx="2" fill="#EAF0FA"/>
      <line x1="50" y1="38" x2="50" y2="70" stroke="#12306B"/>
      <line x1="33" y1="47" x2="46" y2="47" stroke="#12306B" opacity="0.6"/>
      <line x1="33" y1="53" x2="46" y2="53" stroke="#12306B" opacity="0.6"/>
      <line x1="33" y1="59" x2="46" y2="59" stroke="#12306B" opacity="0.6"/>
      <line x1="54" y1="47" x2="67" y2="47" stroke="#12306B" opacity="0.6"/>
      <line x1="54" y1="53" x2="67" y2="53" stroke="#12306B" opacity="0.6"/>
      <line x1="54" y1="59" x2="67" y2="59" stroke="#12306B" opacity="0.6"/>
      <ellipse cx="50" cy="31" rx="5" ry="7" fill="#B8892B"/>
      <ellipse cx="50" cy="33" rx="3" ry="4" fill="#FBF8F0"/>
      <text x="50" y="88" text-anchor="middle" fill="#FBF8F0" font-size="9" font-family="serif" font-weight="700" letter-spacing="2">GL</text>
    </svg>
    <div class="head-mid">
      <div class="school-name">গোল্ডেন লাইফ পাবলিক স্কুল</div>
      <hr class="gold-rule">
      <div class="addr">পাইকরতলী, কাজিপুর, সিরাজগঞ্জ <span class="diamond">◆</span> স্থাপিত: ২০১৫ ইং</div>
      <div class="sub">গণপ্রজাতন্ত্রী বাংলাদেশ সরকার কর্তৃক অনুমোদিত বিদ্যালয় (কোড: ৪৫০৭৯৫)</div>
      <div class="sub">পরিচালক: ডাঃ মোঃ আমিনুল ইসলাম, এম.বি.এস (ব্যবস্থাপনা), ডি.এইচ.এম.এস, ঢাকা</div>
    </div>
    <div class="photo"><b>ছবি</b><span>পাসপোর্ট সাইজ</span></div>
  </div>

  <div class="double-rule"></div>
  <div class="form-title">ভর্তির আবেদন ফরম</div>

  <div class="sec">শিক্ষার্থীর তথ্য</div>
  <div class="row">${f('ছাত্র/ছাত্রীর নাম (বাংলায়)', data.student_name_bn, 'w-wide')}${f('নিবন্ধন নম্বর', data.birth_registration)}</div>
  <div class="row">${f('ছাত্র/ছাত্রীর নাম (ইংরেজিতে)', data.student_name_en)}</div>
  <div class="row">${f('পিতা/অভিভাবকের নাম (বাংলায়)', data.father_name_bn, 'w-wide')}${f('আইডি নম্বর', data.father_id)}</div>
  <div class="row">${f('মাতার নাম (বাংলায়)', data.mother_name_bn, 'w-wide')}${f('আইডি নম্বর', data.mother_id)}</div>
  <div class="row">${f('পিতার নাম (ইংরেজিতে)', data.father_name_en)}${f('মাতার নাম (ইংরেজিতে)', data.mother_name_en)}</div>
  <div class="row">${f('স্থায়ী ঠিকানা:', data.address_permanent)}</div>
  <div class="row">${f('বর্তমান ঠিকানা:', data.address_current)}</div>
  <div class="row">${f('জন্ম তারিখ', fmtDate(data.dob))}${f('ধর্ম', data.religion, 'w-narrow')}${f('জাতীয়তা', data.nationality || 'বাংলাদেশী', 'w-narrow')}</div>
  <div class="row">${f('পিতা/মাতার পেশা', [data.father_occupation, data.mother_occupation].filter(Boolean).join(' / '))}${f('বার্ষিক আয়', data.annual_income, 'w-narrow')}${f('জমির পরিমাণ', data.land_area, 'w-narrow')}</div>
  <div class="row">
    ${f('যে শ্রেণিতে ভর্তি ইচ্ছুক', data.class_applying)}
    <div class="field"><span class="lb">যাতায়াতের মাধ্যম</span><span class="check">${tick('হেঁটে')} হেঁটে&nbsp;&nbsp;&nbsp;${tick('গাড়িতে')} গাড়িতে</span></div>
  </div>
  <div class="row">${f('পূর্বে অধ্যয়নকৃত শিক্ষাপ্রতিষ্ঠানের নাম', data.previous_school, 'w-wide')}${f('রোল নম্বর', data.roll_number, 'w-narrow')}</div>
  <div class="row">${f('পিতার মোবাইল নম্বর', data.phone_father)}${f('মাতার মোবাইল নম্বর', data.phone_mother)}</div>

  <div class="sec">শিক্ষার্থীর অঙ্গীকার</div>
  <p class="pledge">আমি অঙ্গীকার করছি যে, অত্র প্রতিষ্ঠানের নিয়ম-কানুন জেনে এবং তা পালন করার প্রতিশ্রুতি দিয়ে অত্র প্রতিষ্ঠানে ভর্তির আবেদন করছি।</p>
  <div class="rules">
    <div><b>১।</b> প্রত্যহ সময়ের পূর্বে বিদ্যালয়ে আগমন করা।</div>
    <div><b>২।</b> বিদ্যালয়ের নির্দিষ্ট পোশাক পরিধান করা।</div>
    <div><b>৩।</b> প্রতি মাসের সকল পাওনাদি নির্দিষ্ট সময়ের মধ্যেই পরিশোধ করা।</div>
    <div><b>৪।</b> সহপাঠক্রমিক কার্যাবলি ও জাতীয় দিবসের কর্মসূচিতে অংশগ্রহণ করা।</div>
    <div><b>৫।</b> বিনা অনুমতিতে মোবাইল-ফোন বহন থেকে বিরত থাকা।</div>
    <div><b>৬।</b> বিনা কারণে অনুপস্থিত না থাকা এবং সার্বিক শৃঙ্খলা বজায় রাখা।</div>
  </div>
  <div class="sig-row">
    <div class="date">তারিখ: <span class="val">${today}</span></div>
    <div class="sig"><div class="line"></div><div class="cap">ছাত্র/ছাত্রীর স্বাক্ষর</div></div>
  </div>

  <div class="sec">পিতা/মাতা/অভিভাবকের অঙ্গীকার</div>
  <p class="pledge">আমি মোঃ/মোছাঃ <span class="name-line">${esc(data.guardian_name)}</span> অঙ্গীকার করছি যে, অত্র প্রতিষ্ঠানের সকল নিয়ম-কানুন মানতে বাধ্য থাকব।</p>
  <div class="rules" style="margin-top:1.2mm">
    <div><b>১।</b> আমার সন্তানকে যথাসময়ে স্কুলে পাঠানোর জন্য সচেষ্ট থাকব।</div>
    <div><b>২।</b> সন্তানকে বিদ্যালয়ের পোশাক ও পরিচয়পত্র পরিধান করিয়ে বিদ্যালয়ে প্রেরণ করতে বাধ্য থাকব।</div>
    <div><b>৩।</b> প্রতি মাসের ৫ তারিখের মধ্যে মাসিক বেতন-ভাতা প্রদানে বাধ্য থাকব।</div>
  </div>
  <div class="sig-row">
    <div class="date">তারিখ: <span class="val">${today}</span></div>
    <div class="sig"><div class="line"></div><div class="cap">অভিভাবকের স্বাক্ষর</div></div>
  </div>

  <div class="bottom">
    <div class="attach">
      <div class="sec">সংযুক্তি</div>
      <div class="attach-grid">
        <div>☐ <b>১।</b> পাসপোর্ট সাইজ রঙিন ছবি ৩ কপি</div>
        <div>☐ <b>২।</b> জন্ম নিবন্ধন সনদপত্র ১ কপি</div>
        <div>☐ <b>৩।</b> প্রশংসা পত্র/প্রত্যয়ন পত্র ১ কপি</div>
        <div>☐ <b>৪।</b> পিতা-মাতার আইডি ফটোকপি ১ কপি</div>
      </div>
    </div>
    <div class="principal">
      <div class="sig-space"></div>
      <div class="pname">ডাঃ মোঃ আমিনুল ইসলাম</div>
      <div class="pqual">এম.বি.এস (ব্যবস্থাপনা), ডি.এইচ.এম.এস, ঢাকা</div>
      <div class="ptitle">অধ্যক্ষ, গোল্ডেন লাইফ পাবলিক স্কুল</div>
    </div>
  </div>

</div></div>
<button class="print-btn" onclick="window.print()">🖨️ প্রিন্ট / PDF ডাউনলোড (A4)</button>
</body>
</html>`
}

export function generateAdmissionPDF(data: AdmissionData) {
  const win = window.open('', '_blank')
  if (!win) return
  win.document.write(buildAdmissionHTML(data))
  win.document.close()
}
