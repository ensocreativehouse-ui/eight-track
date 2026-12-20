-- Optional Phone <-> Mac Sync table for Eight Track v3
-- Run in your Supabase project SQL editor if you choose to enable sync.

create table if not exists public.eight_track_songs (
  id text primary key,
  user_id uuid not null default auth.uid(),
  title text not null,
  favourite boolean not null default false,
  updated_at timestamptz not null default now(),
  payload jsonb not null
);

alter table public.eight_track_songs enable row level security;

create policy "Users manage their own Eight Track songs"
  on public.eight_track_songs
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
