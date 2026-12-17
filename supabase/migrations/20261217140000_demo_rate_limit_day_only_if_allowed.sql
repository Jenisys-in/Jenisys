-- A visitor who is over their own limit no longer counts toward the shared daily cap,
-- so one visitor cannot use up the day's budget for everyone.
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
  if v > p_visitor_limit then
    return jsonb_build_object('visitor_ok', false, 'day_ok', true);
  end if;
  insert into demo_usage as u (bucket, hits, expires_at) values (p_day, 1, now() + interval '1 day')
    on conflict (bucket) do update set hits = u.hits + 1 returning hits into d;
  return jsonb_build_object('visitor_ok', true, 'day_ok', d <= p_day_limit);
end $$;

revoke all on function public.demo_hit(text, text, int, int) from public, anon, authenticated;
grant execute on function public.demo_hit(text, text, int, int) to service_role;
