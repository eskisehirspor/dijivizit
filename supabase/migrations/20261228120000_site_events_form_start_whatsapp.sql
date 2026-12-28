-- Focusing the order form is no longer counted as a checkout click, and
-- WhatsApp questions from product and order pages are counted.
alter table public.site_events drop constraint site_events_type_check;
alter table public.site_events add constraint site_events_type_check check (type in ('pageview','view_item','begin_checkout','generate_lead','tool_start','qr_download','tool_offer_click','form_start','whatsapp_click'));
