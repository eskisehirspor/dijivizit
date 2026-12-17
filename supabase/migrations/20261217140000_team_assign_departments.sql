-- Faz 2: departments for team members and assigning a team lead to a member.

alter table public.organization_members
  add column if not exists department text
  check (department is null or char_length(btrim(department)) between 1 and 60);

drop function if exists public.get_org_members(uuid);
create function public.get_org_members(p_org uuid)
returns table (
  user_id uuid, role text, joined_at timestamptz, full_name text, title text,
  email text, public_id text, is_published boolean, department text
)
language sql stable security definer set search_path = '' as $$
  select m.user_id, m.role, m.joined_at, p.full_name, p.title, u.email::text,
         p.public_id, p.is_published, m.department
  from public.organization_members m
  join public.profiles p on p.id = m.user_id
  join auth.users u on u.id = m.user_id
  where m.org_id = p_org and public.is_org_member(p_org)
  order by case m.role when 'owner' then 0 when 'admin' then 1 else 2 end, p.full_name;
$$;
revoke execute on function public.get_org_members(uuid) from public, anon;
grant execute on function public.get_org_members(uuid) to authenticated;

create or replace function public.set_member_department(p_org uuid, p_user uuid, p_department text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_org_admin(p_org) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  update public.organization_members
     set department = nullif(btrim(p_department), '')
   where org_id = p_org and user_id = p_user;
end;
$$;
revoke execute on function public.set_member_department(uuid, uuid, text) from public, anon;
grant execute on function public.set_member_department(uuid, uuid, text) to authenticated;

alter table public.contact_interactions drop constraint if exists contact_interactions_kind_check;
alter table public.contact_interactions add constraint contact_interactions_kind_check check (kind in (
  'created', 'form_submitted', 'note_added', 'follow_up_scheduled', 'follow_up_done',
  'stage_changed', 'whatsapp_opened', 'phone_opened', 'email_opened', 'voice_note', 'assigned'
));

-- Moves a team contact (with its notes, follow-ups and history) to another member.
create or replace function public.assign_team_contact(p_contact uuid, p_to uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_org uuid;
  v_from uuid;
  v_from_name text;
  v_to_name text;
begin
  select org_id, profile_id into v_org, v_from from public.contacts where id = p_contact;
  if v_org is null or not public.is_org_admin(v_org) then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  if not exists (select 1 from public.organization_members where org_id = v_org and user_id = p_to) then
    raise exception 'not_member' using errcode = 'check_violation';
  end if;
  if v_from = p_to then return; end if;
  if not public.is_pro(p_to)
     and (select count(*) from public.contacts c where c.profile_id = p_to) >= 25 then
    raise exception 'contacts_limit' using errcode = 'check_violation';
  end if;

  select full_name into v_from_name from public.profiles where id = v_from;
  select full_name into v_to_name from public.profiles where id = p_to;

  update public.contacts set profile_id = p_to where id = p_contact;
  update public.contact_notes set profile_id = p_to where contact_id = p_contact;
  update public.follow_ups set profile_id = p_to where contact_id = p_contact;
  update public.contact_interactions set profile_id = p_to where contact_id = p_contact;
  insert into public.contact_interactions (contact_id, profile_id, kind, detail)
  values (p_contact, p_to, 'assigned',
          jsonb_strip_nulls(jsonb_build_object('from', v_from_name, 'to', v_to_name)));
end;
$$;
revoke execute on function public.assign_team_contact(uuid, uuid) from public, anon;
grant execute on function public.assign_team_contact(uuid, uuid) to authenticated;
