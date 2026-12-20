-- =============================================
-- গোল্ডেন লাইফ পাবলিক স্কুল — নিরাপত্তা সংশোধন (২০২৬-১২-২০)
-- Supabase Dashboard > SQL Editor > পুরোটা পেস্ট করে Run করুন।
-- ধাপ ১: শুধু নতুন ফাংশন তৈরি। এটি পুরনো কোডের সঙ্গে চলবে, কিছু ভাঙবে না।
-- এরপর নতুন কোড deploy করে ধাপ ২ চালাতে হবে।
-- =============================================

-- ── সাহায্যকারী ফাংশন ─────────────────────────
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce(auth.jwt() ->> 'email', '') in ('g.l.k.g.a.p.h.s@gmail.com','gl.school.200@gmail.com')
$$;

create or replace function public.is_teacher()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.teachers t where t.user_id = auth.uid())
$$;

create or replace function public.is_approved_student()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.student_signup_requests r
    where r.email = (auth.jwt() ->> 'email') and r.status = 'approved'
  )
$$;

-- ── সীমিত ফাংশন: শুধু একজনের ফলাফল ──────────
create or replace function public.get_result(p_roll integer, p_class text, p_exam text, p_year text)
returns setof public.gl_students
language sql stable security definer set search_path = public as $$
  select * from public.gl_students
  where roll = p_roll and class_num = p_class and exam_type = p_exam and exam_year = p_year
  limit 1
$$;
revoke all on function public.get_result(integer, text, text, text) from public;
grant execute on function public.get_result(integer, text, text, text) to anon, authenticated;

-- ── সীমিত ফাংশন: নিজের প্রোফাইল ─────────────
create or replace function public.get_my_student_profile()
returns setof public.students
language sql stable security definer set search_path = public as $$
  select s.* from public.students s
  join public.student_signup_requests r
    on lower(s.roll) = lower(r.roll) and s.session = r.session
  where r.email = (auth.jwt() ->> 'email') and r.status = 'approved'
  limit 1
$$;
revoke all on function public.get_my_student_profile() from public;
grant execute on function public.get_my_student_profile() to authenticated;

