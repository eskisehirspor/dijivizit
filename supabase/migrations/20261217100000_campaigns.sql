-- Dijivizit 2.0, step 3: campaigns (events, exhibitions, print runs).
--
-- A campaign groups cards and QR sources. Cards already attribute profile
-- views (analytics_events.card_id) and contacts (contacts.card_id), so a
-- campaign report is an aggregate over its cards — no parallel tracking.
-- cards.kind says what the source physically is: an NFC card (its chip and
-- the QR printed on it open the same link, so the two cannot be told apart)
-- or a QR-only source (a brochure, a stand, an ad).

create table public.campaigns (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles (id) on delete cascade,
  org_id uuid references public.organizations (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 2 and 80),
  location text check (location is null or char_length(location) <= 120),
  starts_on date,
  ends_on date,
  created_at timestamptz not null default now(),
  constraint campaigns_one_owner check ((owner_id is null) <> (org_id is null)),
  constraint campaigns_dates check (ends_on is null or starts_on is null or ends_on >= starts_on)
);

create index campaigns_owner_idx on public.campaigns (owner_id, created_at desc) where owner_id is not null;
create index campaigns_org_idx on public.campaigns (org_id, created_at desc) where org_id is not null;

alter table public.campaigns enable row level security;
revoke all on public.campaigns from public, anon;
grant select, insert, update, delete on public.campaigns to authenticated;

create policy "campaigns: read own or team" on public.campaigns
  for select to authenticated using (
    owner_id = (select auth.uid())
    or (org_id is not null and public.is_org_member(org_id))
  );
create policy "campaigns: write own or as team admin" on public.campaigns
  for all to authenticated
  using (owner_id = (select auth.uid()) or (org_id is not null and public.is_org_admin(org_id)))
  with check (owner_id = (select auth.uid()) or (org_id is not null and public.is_org_admin(org_id)));

-- Creating campaigns is a Pro feature (team campaigns: the creating admin must be Pro).
create or replace function public.campaigns_guard()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_pro((select auth.uid())) then
    raise exception 'pro_required' using errcode = 'check_violation';
  end if;
  if new.owner_id is not null
     and (select count(*) from public.campaigns c where c.owner_id = new.owner_id) >= 100 then
    raise exception 'campaign limit reached' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger campaigns_guard
  before insert on public.campaigns
  for each row execute function public.campaigns_guard();

revoke all on function public.campaigns_guard() from public, anon, authenticated;

alter table public.cards
  add column kind text not null default 'nfc' check (kind in ('nfc', 'qr')),
  add column campaign_id uuid references public.campaigns (id) on delete set null;

create index cards_campaign_idx on public.cards (campaign_id) where campaign_id is not null;

-- A card can only join a campaign of the same owner (or the same team).
create or replace function public.cards_campaign_guard()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.campaign_id is not null and not exists (
    select 1 from public.campaigns c
    where c.id = new.campaign_id
      and ((new.owner_id is not null and c.owner_id = new.owner_id)
        or (new.org_id is not null and c.org_id = new.org_id))
  ) then
    raise exception 'campaign mismatch' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger cards_campaign_guard
  before insert or update of campaign_id on public.cards
  for each row execute function public.cards_campaign_guard();

revoke all on function public.cards_campaign_guard() from public, anon, authenticated;

-- QR sources are cheap to create: personal limit 10 -> 50 for Pro.
create or replace function public.cards_guard()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_limit integer := 10;
begin
  if tg_op = 'INSERT' then
    new.slug := public.generate_public_id(11);
    while exists (select 1 from public.profiles p where p.public_id = new.slug)
       or exists (select 1 from public.cards c where c.slug = new.slug) loop
      new.slug := public.generate_public_id(11);
    end loop;
    if new.owner_id is not null and public.is_pro(new.owner_id) then
      v_limit := 50;
    end if;
    if new.owner_id is not null
       and (select count(*) from public.cards c where c.owner_id = new.owner_id) >= v_limit then
      raise exception 'card limit reached' using errcode = 'P0001';
    end if;
    if new.org_id is not null
       and (select count(*) from public.cards c where c.org_id = new.org_id) >= 500 then
      raise exception 'card limit reached' using errcode = 'P0001';
    end if;
  elsif new.slug <> old.slug or new.owner_id is distinct from old.owner_id
        or new.org_id is distinct from old.org_id then
    raise exception 'card identity is immutable' using errcode = 'P0001';
  end if;
  if new.org_id is not null and new.assigned_to is not null and not exists (
    select 1 from public.organization_members m
    where m.org_id = new.org_id and m.user_id = new.assigned_to
  ) then
    raise exception 'assignee is not a member' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

revoke all on function public.cards_guard() from public, anon, authenticated;
