-- Contacts can come from a CSV / vCard import.
alter table public.contacts drop constraint if exists contacts_source_check;
alter table public.contacts
  add constraint contacts_source_check check (source in ('card_form', 'manual', 'import'));
