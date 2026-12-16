-- Dijivizit 2.0, step 2: a free plan.
--
-- Anyone can sign up without an invitation and gets a free digital profile
-- (profile, link, QR, up to 25 contacts). An invitation code — sent after a
-- card or a "kartsız dijital kartvizit" purchase — makes the account Pro for
-- one year. Pro unlocks the pipeline (stages, deal value), own message
-- templates and unlimited contacts. Limits are enforced here, not only in the UI.

-- 1. Plan columns -----------------------------------------------------------
alter table public.profiles
  add column plan text not null default 'free' check (plan in ('free', 'pro')),
  add column pro_until timestamptz;

comment on column public.profiles.plan is
  'free | pro. Users cannot update it (no column grant); set by signup with an invitation, purchases or the operator.';

-- Everyone who signed up so far came with an invitation (a purchase).
update public.profiles set plan = 'pro', pro_until = created_at + interval '1 year';

create or replace function public.is_pro(p_profile uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce((
    select p.plan = 'pro' and (p.pro_until is null or p.pro_until > now())
    from public.profiles p where p.id = p_profile
  ), false);
$$;
revoke all on function public.is_pro(uuid) from public, anon;
grant execute on function public.is_pro(uuid) to authenticated, service_role;

-- 2. Signup: the invitation becomes optional --------------------------------
-- An empty code (email) or no matching invitation (Google) now means a free
-- account. A code that was typed but does not match is still refused, so a
-- buyer who mistypes it is told instead of silently landing on the free plan.
create or replace function public.redeem_invitation_for_signup(
  p_user_id uuid,
  p_email text,
  p_invitation_code text,
  p_provider text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  normalized_email text;
  normalized_code text;
  computed_hash text;
  selected_id uuid;
  provider text;
begin
  normalized_email := lower(trim(coalesce(p_email, '')));
  provider := lower(coalesce(nullif(trim(p_provider), ''), 'email'));

  if normalized_email = '' then
    raise exception 'invitation_required' using errcode = 'P0001';
  end if;

  if provider = 'google' then
    select c.id into selected_id
      from public.invitation_codes c
     where c.email is not null
       and c.email = normalized_email
       and c.use_count < c.max_uses
       and c.revoked_at is null
       and (c.expires_at is null or c.expires_at > pg_catalog.now())
     order by c.created_at asc
     for update skip locked
     limit 1;
    if selected_id is null then
      return; -- free account
    end if;
  else
    normalized_code := upper(trim(coalesce(p_invitation_code, '')));
    if normalized_code = '' then
      return; -- free account
    end if;

    computed_hash := encode(
      extensions.digest(convert_to(normalized_code, 'UTF8'), 'sha256'),
      'hex'
    );

    select c.id into selected_id
      from public.invitation_codes c
     where c.code_hash = computed_hash
       and c.use_count < c.max_uses
       and c.revoked_at is null
       and (c.expires_at is null or c.expires_at > pg_catalog.now())
       and (c.email is null or c.email = normalized_email)
     for update
     limit 1;

    if selected_id is null then
      raise exception 'invitation_required' using errcode = 'P0001';
    end if;
  end if;

  update public.invitation_codes
     set use_count = use_count + 1
   where id = selected_id
     and use_count < max_uses
     and revoked_at is null;

  if not found then
    raise exception 'invitation_required' using errcode = 'P0001';
  end if;

  insert into public.invitation_redemptions (code_id, user_id)
  values (selected_id, p_user_id);
end;
$$;

-- The profile row is created after the redemption (handle_new_user fires
-- later); an invited signup starts on Pro for a year.
create or replace function public.profiles_initial_plan()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if exists (select 1 from public.invitation_redemptions r where r.user_id = new.id) then
    new.plan := 'pro';
    new.pro_until := now() + interval '1 year';
  end if;
  return new;
end;
$$;

create trigger profiles_initial_plan
  before insert on public.profiles
  for each row execute function public.profiles_initial_plan();

-- A purchase by an existing account extends Pro by a year (service role only).
create or replace function public.grant_pro_by_email(p_email text, p_days integer default 365)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid;
begin
  select u.id into v_id from auth.users u where lower(u.email) = lower(btrim(p_email)) limit 1;
  if v_id is null then
    return false;
  end if;
  update public.profiles
     set plan = 'pro',
         pro_until = greatest(coalesce(pro_until, now()), now()) + make_interval(days => p_days)
   where id = v_id;
  return found;
end;
$$;
revoke all on function public.grant_pro_by_email(text, integer) from public, anon, authenticated;
grant execute on function public.grant_pro_by_email(text, integer) to service_role;

-- 3. Free limits --------------------------------------------------------------
create or replace function public.contacts_free_limit()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_pro(new.profile_id)
     and (select count(*) from public.contacts c where c.profile_id = new.profile_id) >= 25 then
    raise exception 'contacts_limit' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger contacts_free_limit
  before insert on public.contacts
  for each row execute function public.contacts_free_limit();

create or replace function public.contacts_pro_fields()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (new.stage is distinct from old.stage or new.deal_value is distinct from old.deal_value)
     and not public.is_pro(new.profile_id) then
    raise exception 'pro_required' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger contacts_pro_fields
  before update of stage, deal_value on public.contacts
  for each row execute function public.contacts_pro_fields();

create or replace function public.message_templates_pro()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_pro(new.profile_id) then
    raise exception 'pro_required' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger message_templates_pro
  before insert on public.message_templates
  for each row execute function public.message_templates_pro();

-- The public form answers "not accepted" instead of failing when a free
-- owner's 25 contacts are full.
create or replace function public.submit_card_contact(
  p_public_id text, p_full_name text, p_phone text, p_email text, p_company text, p_message text
)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  v_profile_id uuid;
  v_card_id uuid;
  v_org_id uuid;
  v_recent integer;
  v_name text := nullif(btrim(coalesce(p_full_name, '')), '');
  v_phone text := nullif(btrim(coalesce(p_phone, '')), '');
  v_email text := nullif(lower(btrim(coalesce(p_email, ''))), '');
begin
  if v_name is null or char_length(v_name) < 2 or char_length(v_name) > 120 then
    return false;
  end if;
  if v_phone is null and v_email is null then
    return false;
  end if;

  select r.profile_id, r.card_id, r.org_id into v_profile_id, v_card_id, v_org_id
  from public.resolve_card(p_public_id) r;

  if v_profile_id is null then
    return false;
  end if;

  select count(*) into v_recent
  from public.contacts c
  where c.profile_id = v_profile_id
    and c.source = 'card_form'
    and c.created_at > now() - interval '1 hour';

  if v_recent >= 30 then
    return false;
  end if;

  if not public.is_pro(v_profile_id)
     and (select count(*) from public.contacts c where c.profile_id = v_profile_id) >= 25 then
    return false;
  end if;

  insert into public.contacts (
    profile_id, full_name, phone, email, company, message, source, consent_at, card_id, org_id
  ) values (
    v_profile_id,
    v_name,
    left(v_phone, 40),
    left(v_email, 254),
    left(nullif(btrim(coalesce(p_company, '')), ''), 120),
    left(nullif(btrim(coalesce(p_message, '')), ''), 1000),
    'card_form',
    now(),
    v_card_id,
    v_org_id
  );

  return true;
end;
$$;

revoke all on function public.profiles_initial_plan() from public, anon, authenticated;
revoke all on function public.contacts_free_limit() from public, anon, authenticated;
revoke all on function public.contacts_pro_fields() from public, anon, authenticated;
revoke all on function public.message_templates_pro() from public, anon, authenticated;
