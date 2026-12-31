-- Velours Digital Letter Atelier — Supabase PostgreSQL & Storage Schema

create extension if not exists "pgcrypto";

-- 1. Letters table
create table if not exists public.letters (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete set null,
  recipient_name text not null default '',
  sender_name text not null default '',
  subject text not null default '',
  greeting text not null default '',
  message jsonb not null,
  date_label text,
  closing text,
  signature text,
  personal_quote text,
  hidden_note text,
  template_id text not null default 'classic-vintage',
  design jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Letter Media table
create table if not exists public.letter_media (
  id uuid primary key default gen_random_uuid(),
  letter_id uuid not null references public.letters(id) on delete cascade,
  storage_path text not null,
  media_type text not null check (media_type in ('image', 'video', 'audio', 'voice')),
  mime_type text not null,
  filename text not null,
  file_size bigint not null,
  duration_sec numeric,
  caption text,
  title text,
  artist text,
  presentation_style text not null default 'polaroid',
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_letter_media_letter_id on public.letter_media(letter_id);

-- 3. Letter Shares table
create table if not exists public.letter_shares (
  id uuid primary key default gen_random_uuid(),
  letter_id uuid not null references public.letters(id) on delete cascade,
  share_token text not null unique,
  is_active boolean not null default true,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_letter_shares_token on public.letter_shares(share_token);

-- Enable Row Level Security
alter table public.letters enable row level security;
alter table public.letter_media enable row level security;
alter table public.letter_shares enable row level security;

-- Public read access ONLY for active, non-expired shared letters
create policy "Public can read shared letters"
  on public.letters for select
  using (
    exists (
      select 1 from public.letter_shares s
      where s.letter_id = letters.id
        and s.is_active = true
        and (s.expires_at is null or s.expires_at > now())
    )
  );

create policy "Anyone can insert letters in Phase 1"
  on public.letters for insert
  with check (true);

create policy "Public can read shared letter media"
  on public.letter_media for select
  using (
    exists (
      select 1 from public.letter_shares s
      where s.letter_id = letter_media.letter_id
        and s.is_active = true
        and (s.expires_at is null or s.expires_at > now())
    )
  );

create policy "Anyone can insert letter media in Phase 1"
  on public.letter_media for insert
  with check (true);

create policy "Public can read active shares"
  on public.letter_shares for select
  using (is_active = true and (expires_at is null or expires_at > now()));

create policy "Anyone can create shares in Phase 1"
  on public.letter_shares for insert
  with check (true);

-- Storage Buckets
insert into storage.buckets (id, name, public)
values
  ('letter-images', 'letter-images', true),
  ('letter-videos', 'letter-videos', true),
  ('letter-audio', 'letter-audio', true),
  ('letter-voice', 'letter-voice', true)
on conflict (id) do nothing;

-- Storage RLS Policies for letter media buckets
create policy "Public can read letter media objects"
  on storage.objects for select
  using (bucket_id in ('letter-images', 'letter-videos', 'letter-audio', 'letter-voice'));

create policy "Anyone can upload letter media objects in Phase 1"
  on storage.objects for insert
  with check (bucket_id in ('letter-images', 'letter-videos', 'letter-audio', 'letter-voice'));

-- 4. Bouquets table
create table if not exists public.bouquets (
  id uuid primary key default gen_random_uuid(),
  letter_id uuid references public.letters(id) on delete set null,
  letter_share_token text,
  share_token text not null unique,
  name text not null default 'A Little Something',
  config jsonb not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_bouquets_share_token on public.bouquets(share_token);

alter table public.bouquets enable row level security;

create policy "Public can read active bouquets"
  on public.bouquets for select
  using (is_active = true);

create policy "Anyone can create bouquets in Phase 1"
  on public.bouquets for insert
  with check (true);

-- Refresh PostgREST schema cache
notify pgrst, 'reload schema';
