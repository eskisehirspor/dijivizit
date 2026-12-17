-- "Ekibimiz": a team can show its published members on each member's public profile.
alter table public.organizations add column if not exists show_team boolean not null default false;

create or replace function public.get_public_team(p_public_id text)
returns jsonb language sql stable security definer set search_path = '' as $$
  with me as (
    select p.id from public.profiles p where p.public_id = p_public_id and p.is_published
  ), org as (
    select o.id, o.name
    from public.organizations o
    join public.organization_members m on m.org_id = o.id
    where o.show_team and m.user_id = (select id from me)
    order by o.created_at
    limit 1
  )
  select case when (select id from org) is null then null else jsonb_build_object(
    'name', (select name from org),
    'members', coalesce((
      select jsonb_agg(jsonb_build_object(
        'fullName', t.full_name, 'title', t.title, 'publicId', t.public_id,
        'avatarPath', t.avatar_path, 'department', t.department
      ) order by t.department nulls last, t.full_name)
      from (
        select p.full_name, p.title, p.public_id, p.avatar_path, m.department
        from public.organization_members m
        join public.profiles p on p.id = m.user_id
        where m.org_id = (select id from org) and p.is_published and p.id <> (select id from me)
          and p.full_name is not null
        order by m.department nulls last, p.full_name
        limit 48
      ) t
    ), '[]'::jsonb)
  ) end;
$$;
revoke execute on function public.get_public_team(text) from public;
grant execute on function public.get_public_team(text) to anon, authenticated;
