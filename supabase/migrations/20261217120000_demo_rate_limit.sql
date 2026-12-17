-- Rate-limit counters for the /hvac/demo chat. Stores only a hashed bucket key and a count; rows expire within a day.
-- No message text, phone number or raw IP is ever stored.
create table if not exists public.demo_usage (
  bucket text primary key,
  hits integer not null default 0,
  expires_at timestamptz not null
);
alter table public.demo_usage enable row level security; -- no policies: unreadable from the browser

-- Counts one message. Returns whether the visitor bucket and the daily bucket are still under their limits.
create or replace function public.demo_hit(p_visitor text, p_day text, p_visitor_limit int, p_day_limit int)
returns jsonb
language plpgsql
set search_path = public
as $$
declare v int; d int;
begin
  delete from demo_usage where expires_at < now();
  insert into demo_usage as u (bucket, hits, expires_at) values (p_visitor, 1, now() + interval '10 minutes')
    on conflict (bucket) do update set hits = u.hits + 1 returning hits into v;
  insert into demo_usage as u (bucket, hits, expires_at) values (p_day, 1, now() + interval '1 day')
    on conflict (bucket) do update set hits = u.hits + 1 returning hits into d;
  return jsonb_build_object('visitor_ok', v <= p_visitor_limit, 'day_ok', d <= p_day_limit);
end $$;

revoke all on function public.demo_hit(text, text, int, int) from public, anon, authenticated;
grant execute on function public.demo_hit(text, text, int, int) to service_role;
