-- Monday e-mail listing contacts nobody has followed up with; users can turn it off.
alter table public.profiles add column if not exists weekly_digest boolean not null default true;
grant update (weekly_digest) on public.profiles to authenticated;
