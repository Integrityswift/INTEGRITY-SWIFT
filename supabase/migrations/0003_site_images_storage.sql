-- 0003_site_images_storage.sql
-- Mirror of the live migration applied via the Supabase connector
-- (name: site_images_storage_bucket, 30 December 2026).
--
-- Admin picture uploads for projects/articles: a public Storage bucket
-- whose files are served via public URLs (so the website can render
-- project/article images directly). Only signed-in admins (the
-- `authenticated` role — public signup is disabled) may read-list,
-- upload, replace or delete objects. Public visitors never write here.

insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do nothing;

drop policy if exists "site-images admin read" on storage.objects;
create policy "site-images admin read" on storage.objects
  for select to authenticated
  using (bucket_id = 'site-images');

drop policy if exists "site-images admin insert" on storage.objects;
create policy "site-images admin insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'site-images');

drop policy if exists "site-images admin update" on storage.objects;
create policy "site-images admin update" on storage.objects
  for update to authenticated
  using (bucket_id = 'site-images')
  with check (bucket_id = 'site-images');

drop policy if exists "site-images admin delete" on storage.objects;
create policy "site-images admin delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'site-images');
