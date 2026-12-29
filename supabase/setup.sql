-- Chess Shelf: one private row per account. Safe to run more than once.
create table if not exists public.shelves (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  doc jsonb not null,
  rev bigint not null default 1,
  updated_at timestamptz not null default now(),
  constraint shelves_size check (octet_length(doc::text) < 20000000)
);

alter table public.shelves enable row level security;

revoke all on public.shelves from anon, authenticated;
grant select, delete on public.shelves to authenticated;
grant insert (doc), update (doc) on public.shelves to authenticated;

drop policy if exists "own shelf: read" on public.shelves;
drop policy if exists "own shelf: add" on public.shelves;
drop policy if exists "own shelf: change" on public.shelves;
drop policy if exists "own shelf: remove" on public.shelves;
create policy "own shelf: read" on public.shelves for select to authenticated using ((select auth.uid()) = user_id);
create policy "own shelf: add" on public.shelves for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own shelf: change" on public.shelves for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own shelf: remove" on public.shelves for delete to authenticated using ((select auth.uid()) = user_id);

-- every save gets the next number, so two devices can't overwrite each other unnoticed
create or replace function public.shelves_bump() returns trigger language plpgsql set search_path = '' as $$
begin
  new.rev := old.rev + 1;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists shelves_bump on public.shelves;
create trigger shelves_bump before update on public.shelves for each row execute function public.shelves_bump();

-- lets a signed-in person delete their own account, and their shelf with it
create or replace function public.delete_my_account() returns void language sql security definer set search_path = '' as $$
  delete from auth.users where id = (select auth.uid());
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
