// ── শিক্ষার্থী / কম্বাইন্ড মেধা তালিকার হেল্পার ─────────────────────────────
// students টেবিলে শ্রেণি বাংলা লেবেলে থাকে ('ষষ্ঠ শ্রেণি'), আর ফলাফলের
// gl_students টেবিলে class_num থাকে ('6')। দুটোর মধ্যে ম্যাপিং এখানে।
import { SCHOOL } from './data'
import { calcResult } from './grades'

export const CLASS_NUMS = ['play', 'nursery', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']

// SCHOOL.classes একই ক্রমে সাজানো: প্লে, নার্সারি, প্রথম শ্রেণি, ..., দশম শ্রেণি
export const classNumToLabel = (classNum: string): string =>
  SCHOOL.classes[CLASS_NUMS.indexOf(String(classNum))] || String(classNum)

export const labelToClassNum = (label: string): string =>
  CLASS_NUMS[SCHOOL.classes.indexOf(label)] || ''

export const classLabelIndex = (label: string): number => {
  const i = SCHOOL.classes.indexOf(label)
  return i === -1 ? 99 : i
}

// পরের শ্রেণি; দশম শ্রেণির পর আর নেই (null)
export const nextClassLabel = (label: string): string | null => {
  const i = SCHOOL.classes.indexOf(label)
  if (i === -1 || i >= SCHOOL.classes.length - 1) return null
  return SCHOOL.classes[i + 1]
}

// বাংলা সংখ্যা → ইংরেজি সংখ্যা ('২০২৬' → '2026')
export const bnToEn = (v: any): string =>
  String(v ?? '').replace(/[০-৯]/g, d => String('০১২৩৪৫৬৭৮৯'.indexOf(d)))

export const rollNum = (v: any): number => {
  const n = parseInt(bnToEn(v), 10)
  return isNaN(n) ? 9999 : n
}

// পরীক্ষার ক্রম ও অগ্রাধিকার (সর্বশেষ পরীক্ষা সবার আগে)
export const EXAM_ORDER = ['প্রথম সাময়িক পরীক্ষা', 'নির্বাচনি পরীক্ষা', 'বার্ষিক পরীক্ষা']
export const EXAM_PRIORITY = ['বার্ষিক পরীক্ষা', 'নির্বাচনি পরীক্ষা', 'প্রথম সাময়িক পরীক্ষা']

export type MeritRow = {
  roll: number
  name: string
  first: number | null       // প্রথম সাময়িক মোট
  selection: number | null   // নির্বাচনি মোট
  annual: number | null      // বার্ষিক মোট
  combined: number           // যেসব পরীক্ষার ডেটা আছে সেগুলোর যোগফল
}

// একই শ্রেণি+সালের সব পরীক্ষার ফলাফল রোল অনুযায়ী মিলিয়ে কম্বাইন্ড মেধা তালিকা।
// সাজানো: কম্বাইন্ড মোট বেশি আগে; সমান হলে বার্ষিক > নির্বাচনি > প্রথম সাময়িক,
// তারপর ছোট রোল আগে। নাম নেওয়া হয় সর্বশেষ পরীক্ষার সারি থেকে।
export function combinedMerit(rows: any[]): MeritRow[] {
  const byRoll = new Map<number, MeritRow & { namePriority: number }>()
  for (const r of rows || []) {
    const roll = Number(r.roll)
    if (!roll || isNaN(roll)) continue
    const total = calcResult(r).totalMarks
    let m = byRoll.get(roll)
    if (!m) {
      m = { roll, name: r.name || '', first: null, selection: null, annual: null, combined: 0, namePriority: 99 }
      byRoll.set(roll, m)
    }
    if (r.exam_type === 'প্রথম সাময়িক পরীক্ষা') m.first = total
    else if (r.exam_type === 'নির্বাচনি পরীক্ষা') m.selection = total
    else if (r.exam_type === 'বার্ষিক পরীক্ষা') m.annual = total
    else continue
    const p = EXAM_PRIORITY.indexOf(r.exam_type)
    if (p !== -1 && p < m.namePriority) { m.name = r.name || m.name; m.namePriority = p }
  }
  const list = Array.from(byRoll.values()).map(m => ({
    roll: m.roll,
    name: m.name,
    first: m.first,
    selection: m.selection,
    annual: m.annual,
    combined: (m.first || 0) + (m.selection || 0) + (m.annual || 0),
  }))
  list.sort((a, b) =>
    b.combined - a.combined ||
    (b.annual ?? -1) - (a.annual ?? -1) ||
    (b.selection ?? -1) - (a.selection ?? -1) ||
    (b.first ?? -1) - (a.first ?? -1) ||
    a.roll - b.roll
  )
  return list
}

// কোন কোন পরীক্ষার ডেটা আছে
export function examsPresent(rows: any[]): string[] {
  const present = new Set((rows || []).map(r => r.exam_type))
  return EXAM_ORDER.filter(e => present.has(e))
}
