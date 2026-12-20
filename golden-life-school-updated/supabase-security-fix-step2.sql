-- =============================================
-- গোল্ডেন লাইফ পাবলিক স্কুল — নিরাপত্তা সংশোধন, ধাপ ২ (২০২৬-১২-২০)
-- শর্ত: ধাপ ১ চালানো এবং নতুন কোড deploy হওয়ার পরেই এটি চালাবেন।
-- Supabase Dashboard > SQL Editor > পুরোটা পেস্ট করে Run করুন।
-- =============================================

-- ── পুরনো সব পলিসি সরিয়ে নতুন পলিসি ──────────
do $$
declare p record;
begin
  for p in
    select policyname, tablename from pg_policies
    where schemaname = 'public'
      and tablename in ('students','results','gl_students','notices','gallery','blogs',
                        'admissions','contacts','teachers','community_posts',
                        'community_reactions','community_comments','student_signup_requests')
  loop
    execute format('drop policy if exists %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

alter table public.students enable row level security;
alter table public.results enable row level security;
alter table public.gl_students enable row level security;
alter table public.notices enable row level security;
alter table public.gallery enable row level security;
alter table public.blogs enable row level security;
alter table public.admissions enable row level security;
alter table public.contacts enable row level security;
alter table public.teachers enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_reactions enable row level security;
alter table public.community_comments enable row level security;
alter table public.student_signup_requests enable row level security;

-- শিক্ষার্থী ও ফলাফল: বাইরে থেকে পড়া যাবে না
create policy "admin all students" on public.students for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy "teacher read students" on public.students for select to authenticated
  using (public.is_teacher());

create policy "admin all results" on public.results for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy "teacher read results" on public.results for select to authenticated
  using (public.is_teacher());
create policy "teacher insert results" on public.results for insert to authenticated
  with check (public.is_teacher());
create policy "teacher update results" on public.results for update to authenticated
  using (public.is_teacher()) with check (public.is_teacher());

create policy "admin all gl_students" on public.gl_students for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- প্রকাশ্য কনটেন্ট: সবাই পড়তে পারবে, শুধু অ্যাডমিন বদলাতে পারবে
create policy "public read notices" on public.notices for select using (true);
create policy "admin manage notices" on public.notices for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "public read gallery" on public.gallery for select using (true);
create policy "admin manage gallery" on public.gallery for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "public read blogs" on public.blogs for select using (is_published = true);
create policy "admin manage blogs" on public.blogs for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ভর্তি ও যোগাযোগ: সবাই জমা দিতে পারবে, শুধু অ্যাডমিন পড়তে পারবে
create policy "public insert admissions" on public.admissions for insert
  with check (status = 'pending');
create policy "admin manage admissions" on public.admissions for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "public insert contacts" on public.contacts for insert with check (true);
create policy "admin manage contacts" on public.contacts for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- শিক্ষক: শুধু নিজের তথ্য, অ্যাডমিন সব
create policy "admin manage teachers" on public.teachers for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy "teacher read own" on public.teachers for select to authenticated
  using (user_id = auth.uid());

-- কমিউনিটি: সবাই পড়তে পারবে, অনুমোদিত শিক্ষার্থী লিখতে পারবে, মুছতে পারবে শুধু অ্যাডমিন
create policy "public read community" on public.community_posts for select using (true);
create policy "student insert community" on public.community_posts for insert to authenticated
  with check (public.is_approved_student());
create policy "admin manage community" on public.community_posts for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "public read reactions" on public.community_reactions for select using (true);
create policy "student insert reactions" on public.community_reactions for insert to authenticated
  with check (public.is_approved_student());
create policy "admin manage reactions" on public.community_reactions for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "public read comments" on public.community_comments for select using (true);
create policy "student insert comments" on public.community_comments for insert to authenticated
  with check (public.is_approved_student());
create policy "admin manage comments" on public.community_comments for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- রেজিস্ট্রেশন অনুরোধ: জমা দেওয়া যাবে, নিজেরটা দেখা যাবে, অ্যাডমিন সব দেখবে
create policy "public insert signup" on public.student_signup_requests for insert
  with check (status = 'pending');
create policy "own read signup" on public.student_signup_requests for select to authenticated
  using (email = (auth.jwt() ->> 'email'));
create policy "admin manage signup" on public.student_signup_requests for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ── পুরনো plaintext পাসওয়ার্ড মুছে ফেলা ───────
-- (শিক্ষার্থীদের নতুন করে রেজিস্ট্রেশন/পাসওয়ার্ড সেট করতে হবে)
alter table public.student_signup_requests drop column if exists password_hash;
