-- MtaaConnect Option B database schema
-- Run this script in Supabase SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  role text not null check (role in ('employee', 'employer')),
  location text,
  created_at timestamptz not null default now()
);

create table if not exists public.employers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  business_name text not null,
  description text,
  location text not null,
  phone text,
  created_at timestamptz not null default now()
);

create table if not exists public.job_offers (
  id uuid primary key default gen_random_uuid(),
  employer_id uuid not null references public.employers(id) on delete cascade,
  title text not null,
  description text not null,
  category text,
  location text not null,
  salary text,
  employment_type text,
  status text not null default 'open' check (status in ('open', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_offer_id uuid not null references public.job_offers(id) on delete cascade,
  employee_id uuid not null references auth.users(id) on delete cascade,
  cover_message text,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'rejected')),
  created_at timestamptz not null default now(),
  unique (job_offer_id, employee_id)
);

create table if not exists public.chats (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references auth.users(id) on delete cascade,
  employer_id uuid not null references auth.users(id) on delete cascade,
  job_offer_id uuid references public.job_offers(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  chat_id uuid not null references public.chats(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.employers enable row level security;
alter table public.job_offers enable row level security;
alter table public.applications enable row level security;
alter table public.chats enable row level security;
alter table public.messages enable row level security;

create policy "Profiles are publicly readable" on public.profiles for select using (true);
create policy "Users create their own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users update their own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Employers are publicly readable" on public.employers for select using (true);
create policy "Users create their own employer profile" on public.employers for insert with check (auth.uid() = user_id);
create policy "Users update their own employer profile" on public.employers for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users delete their own employer profile" on public.employers for delete using (auth.uid() = user_id);

create policy "Open job offers are publicly readable" on public.job_offers for select using (status = 'open' or exists (select 1 from public.employers e where e.id = employer_id and e.user_id = auth.uid()));
create policy "Employers create their own job offers" on public.job_offers for insert with check (exists (select 1 from public.employers e where e.id = employer_id and e.user_id = auth.uid()));
create policy "Employers update their own job offers" on public.job_offers for update using (exists (select 1 from public.employers e where e.id = employer_id and e.user_id = auth.uid()));
create policy "Employers delete their own job offers" on public.job_offers for delete using (exists (select 1 from public.employers e where e.id = employer_id and e.user_id = auth.uid()));

create policy "Employees read their own applications" on public.applications for select using (auth.uid() = employee_id or exists (select 1 from public.job_offers j join public.employers e on e.id = j.employer_id where j.id = job_offer_id and e.user_id = auth.uid()));
create policy "Employees submit their own applications" on public.applications for insert with check (auth.uid() = employee_id);
create policy "Employees withdraw their own applications" on public.applications for delete using (auth.uid() = employee_id);
create policy "Employers update application status" on public.applications for update using (exists (select 1 from public.job_offers j join public.employers e on e.id = j.employer_id where j.id = job_offer_id and e.user_id = auth.uid()));

create policy "Participants read their chats" on public.chats for select using (auth.uid() = employee_id or auth.uid() = employer_id);
create policy "Participants create chats" on public.chats for insert with check (auth.uid() = employee_id or auth.uid() = employer_id);
create policy "Participants delete their chats" on public.chats for delete using (auth.uid() = employee_id or auth.uid() = employer_id);

create policy "Chat participants read messages" on public.messages for select using (exists (select 1 from public.chats c where c.id = chat_id and (c.employee_id = auth.uid() or c.employer_id = auth.uid())));
create policy "Chat participants send messages" on public.messages for insert with check (auth.uid() = sender_id and exists (select 1 from public.chats c where c.id = chat_id and (c.employee_id = auth.uid() or c.employer_id = auth.uid())));
create policy "Recipients mark messages read" on public.messages for update using (exists (select 1 from public.chats c where c.id = chat_id and (c.employee_id = auth.uid() or c.employer_id = auth.uid())));

alter publication supabase_realtime add table public.messages;
