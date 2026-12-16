-- Dijivizit 2.0, step 1: relationship CRM on the existing contacts.
--
-- 1. contacts get a pipeline stage, an optional deal value and two
--    timestamps (stage_changed_at, last_interaction_at).
-- 2. contact_interactions is the contact's timeline. Rows are written by
--    triggers when something is really recorded (contact created, form
--    submitted, note, follow-up, stage change). The owner may add only the
--    three "opened" kinds from the app (WhatsApp, phone, email): those say a
--    link was opened, never that a message was delivered.
-- 3. message_templates hold the owner's WhatsApp/follow-up texts.
-- 4. Hygiene from the 2.0 audit: trigger functions lose the default EXECUTE
--    grant (they cannot run outside a trigger anyway).

-- 1. Pipeline ---------------------------------------------------------------
alter table public.contacts
  add column stage text not null default 'new'
    check (stage in ('new', 'contacted', 'qualified', 'meeting', 'proposal', 'won', 'lost')),
  add column deal_value numeric(12, 2)
    check (deal_value is null or (deal_value >= 0 and deal_value < 10000000000)),
  add column stage_changed_at timestamptz,
  add column last_interaction_at timestamptz;

create index contacts_profile_stage_idx on public.contacts (profile_id, stage);

-- 2. Timeline ---------------------------------------------------------------
create table public.contact_interactions (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.contacts (id) on delete cascade,
  profile_id uuid not null references public.profiles (id) on delete cascade,
  kind text not null check (kind in (
    'created', 'form_submitted', 'note_added', 'follow_up_scheduled', 'follow_up_done',
    'stage_changed', 'whatsapp_opened', 'phone_opened', 'email_opened', 'voice_note'
  )),
  detail jsonb not null default '{}'::jsonb check (pg_column_size(detail) <= 2000),
  created_at timestamptz not null default now()
);

comment on table public.contact_interactions is
  'Timeline of a contact. Only recorded facts: *_opened means the owner opened a link, not that a message was delivered.';

create index contact_interactions_contact_idx
  on public.contact_interactions (contact_id, created_at desc);
create index contact_interactions_profile_idx
  on public.contact_interactions (profile_id, created_at desc);

alter table public.contact_interactions enable row level security;
revoke all on public.contact_interactions from public, anon;
grant select, insert on public.contact_interactions to authenticated;

create policy "contact_interactions: owner read"
  on public.contact_interactions for select to authenticated
  using (profile_id = (select auth.uid()));

create policy "contact_interactions: owner adds opened links"
  on public.contact_interactions for insert to authenticated
  with check (
    profile_id = (select auth.uid())
    and kind in ('whatsapp_opened', 'phone_opened', 'email_opened')
    and exists (
      select 1 from public.contacts c
      where c.id = contact_id and c.profile_id = (select auth.uid())
    )
  );

create policy "contact_interactions: team admins read"
  on public.contact_interactions for select to authenticated
  using (exists (
    select 1 from public.contacts c
    where c.id = contact_id and c.org_id is not null and public.is_org_admin(c.org_id)
  ));

-- Every recorded interaction moves the contact's last_interaction_at.
create or replace function public.contact_interactions_touch()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.kind <> 'created' then
    update public.contacts set last_interaction_at = new.created_at where id = new.contact_id;
  end if;
  return new;
end;
$$;

create trigger contact_interactions_touch
  after insert on public.contact_interactions
  for each row execute function public.contact_interactions_touch();

create or replace function public.contacts_log_insert()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_card_label text;
begin
  if new.card_id is not null then
    select c.label into v_card_label from public.cards c where c.id = new.card_id;
  end if;
  insert into public.contact_interactions (contact_id, profile_id, kind, detail, created_at)
  values (
    new.id, new.profile_id,
    case when new.source = 'card_form' then 'form_submitted' else 'created' end,
    jsonb_strip_nulls(jsonb_build_object('source', new.source, 'card', v_card_label)),
    new.created_at
  );
  return new;
end;
$$;

create trigger contacts_log_insert
  after insert on public.contacts
  for each row execute function public.contacts_log_insert();

create or replace function public.contacts_stage_stamp()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.stage is distinct from old.stage then
    new.stage_changed_at := now();
  end if;
  return new;
end;
$$;

create trigger contacts_stage_stamp
  before update of stage on public.contacts
  for each row execute function public.contacts_stage_stamp();

create or replace function public.contacts_log_stage()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.contact_interactions (contact_id, profile_id, kind, detail)
  values (new.id, new.profile_id, 'stage_changed',
          jsonb_build_object('from', old.stage, 'to', new.stage));
  return new;
end;
$$;

create trigger contacts_log_stage
  after update of stage on public.contacts
  for each row when (new.stage is distinct from old.stage)
  execute function public.contacts_log_stage();

create or replace function public.contact_notes_log()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.contact_interactions (contact_id, profile_id, kind, detail, created_at)
  values (new.contact_id, new.profile_id, 'note_added',
          jsonb_build_object('preview', left(new.body, 140)), new.created_at);
  return new;
end;
$$;

create trigger contact_notes_log
  after insert on public.contact_notes
  for each row execute function public.contact_notes_log();

create or replace function public.follow_ups_log()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    insert into public.contact_interactions (contact_id, profile_id, kind, detail, created_at)
    values (new.contact_id, new.profile_id, 'follow_up_scheduled',
            jsonb_strip_nulls(jsonb_build_object('due_on', new.due_on, 'note', new.note)),
            new.created_at);
  elsif new.done_at is not null and old.done_at is null then
    insert into public.contact_interactions (contact_id, profile_id, kind, detail)
    values (new.contact_id, new.profile_id, 'follow_up_done',
            jsonb_strip_nulls(jsonb_build_object('due_on', new.due_on, 'note', new.note)));
  end if;
  return new;
end;
$$;

create trigger follow_ups_log
  after insert or update of done_at on public.follow_ups
  for each row execute function public.follow_ups_log();

-- Backfill the timeline for rows that already exist.
insert into public.contact_interactions (contact_id, profile_id, kind, detail, created_at)
select c.id, c.profile_id,
       case when c.source = 'card_form' then 'form_submitted' else 'created' end,
       jsonb_build_object('source', c.source), c.created_at
from public.contacts c;

insert into public.contact_interactions (contact_id, profile_id, kind, detail, created_at)
select n.contact_id, n.profile_id, 'note_added',
       jsonb_build_object('preview', left(n.body, 140)), n.created_at
from public.contact_notes n;

insert into public.contact_interactions (contact_id, profile_id, kind, detail, created_at)
select f.contact_id, f.profile_id, 'follow_up_scheduled',
       jsonb_strip_nulls(jsonb_build_object('due_on', f.due_on, 'note', f.note)), f.created_at
from public.follow_ups f;

-- 3. Message templates ------------------------------------------------------
create table public.message_templates (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 60),
  body text not null check (char_length(btrim(body)) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index message_templates_profile_idx on public.message_templates (profile_id, created_at);

alter table public.message_templates enable row level security;
revoke all on public.message_templates from public, anon;
grant select, insert, update, delete on public.message_templates to authenticated;

create policy "message_templates: owner all"
  on public.message_templates for all to authenticated
  using (profile_id = (select auth.uid()))
  with check (profile_id = (select auth.uid()));

create or replace function public.message_templates_limit()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.message_templates t where t.profile_id = new.profile_id) >= 20 then
    raise exception 'message_templates_limit' using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

create trigger message_templates_limit
  before insert on public.message_templates
  for each row execute function public.message_templates_limit();

-- 4. Trigger functions are not RPCs -----------------------------------------
do $$
declare
  f text;
begin
  foreach f in array array[
    'contact_interactions_touch()', 'contacts_log_insert()', 'contacts_stage_stamp()',
    'contacts_log_stage()', 'contact_notes_log()', 'follow_ups_log()', 'message_templates_limit()',
    'add_org_owner()', 'cards_guard()', 'enforce_org_limit()', 'protect_last_owner()',
    'unassign_cards_on_leave()'
  ] loop
    execute format('revoke execute on function public.%s from public, anon, authenticated', f);
  end loop;
end;
$$;
