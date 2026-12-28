-- The ad campaign (utm_campaign) a visit came from, so checkout clicks can be
-- credited to an ad without cookies.
alter table public.site_events add column if not exists campaign text
  check (campaign is null or char_length(campaign) <= 60);
