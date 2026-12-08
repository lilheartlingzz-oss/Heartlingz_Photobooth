-- Heartlingz Photobooth private cloud gallery
-- Run this in Supabase Dashboard > SQL Editor.
-- The bucket is PRIVATE. Only signed-in owner accounts can upload or read their own files.

create table if not exists public.keepsakes (
  id text not null,
  owner_id uuid not null references auth.users(id) on delete cascade,
  storage_path text not null unique,
  event_name text,
  session_type text not null default 'unspecified',
  payment_method text not null default 'unspecified',
  created_at timestamptz not null default now(),
  primary key (owner_id, id)
);

alter table public.keepsakes enable row level security;

grant select, insert, update, delete on public.keepsakes to authenticated;

 drop policy if exists "Owner reads own keepsakes" on public.keepsakes;
create policy "Owner reads own keepsakes" on public.keepsakes
  for select to authenticated using (owner_id = (select auth.uid()));

drop policy if exists "Owner inserts own keepsakes" on public.keepsakes;
create policy "Owner inserts own keepsakes" on public.keepsakes
  for insert to authenticated with check (owner_id = (select auth.uid()));

drop policy if exists "Owner updates own keepsakes" on public.keepsakes;
create policy "Owner updates own keepsakes" on public.keepsakes
  for update to authenticated using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

drop policy if exists "Owner deletes own keepsakes" on public.keepsakes;
create policy "Owner deletes own keepsakes" on public.keepsakes
  for delete to authenticated using (owner_id = (select auth.uid()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('heartlingz-keepsakes', 'heartlingz-keepsakes', false, 5242880, array['image/jpeg'])
on conflict (id) do update set public = false, file_size_limit = 5242880, allowed_mime_types = array['image/jpeg'];

drop policy if exists "Heartlingz owner uploads own photos" on storage.objects;
create policy "Heartlingz owner uploads own photos" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'heartlingz-keepsakes' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Heartlingz owner reads own photos" on storage.objects;
create policy "Heartlingz owner reads own photos" on storage.objects
  for select to authenticated
  using (bucket_id = 'heartlingz-keepsakes' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Heartlingz owner updates own photos" on storage.objects;
create policy "Heartlingz owner updates own photos" on storage.objects
  for update to authenticated
  using (bucket_id = 'heartlingz-keepsakes' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'heartlingz-keepsakes' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Heartlingz owner deletes own photos" on storage.objects;
create policy "Heartlingz owner deletes own photos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'heartlingz-keepsakes' and (storage.foldername(name))[1] = (select auth.uid())::text);
