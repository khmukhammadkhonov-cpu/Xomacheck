-- Xomacheck: курсы ЦБ Узбекистана через свой Supabase.
-- Нужно, только если браузер не может получить курсы с cbu.uz напрямую (сайт ЦБ может запрещать такие запросы).
-- Как применить: Supabase → SQL Editor → New query → вставить весь файл → Run. Можно запускать повторно.
-- Курсы кэшируются на 1 час, чтобы не дёргать сайт ЦБ при каждом открытии приложения.

create extension if not exists http with schema extensions;

create table if not exists public.cbu_cache (
  id   int primary key default 1 check (id = 1),
  data jsonb not null,
  at   timestamptz not null default now()
);
alter table public.cbu_cache enable row level security;  -- напрямую таблицу никто не читает

drop function if exists public.cbu_rates();
create function public.cbu_rates()
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  c record;
  r record;
begin
  select data, at into c from public.cbu_cache where id = 1;
  if found and c.at > now() - interval '1 hour' then
    return c.data;
  end if;
  begin
    select * into r from extensions.http_get('https://cbu.uz/uz/arkhiv-kursov-valyut/json/');
    if r.status = 200 then
      insert into public.cbu_cache (id, data, at) values (1, r.content::jsonb, now())
      on conflict (id) do update set data = excluded.data, at = excluded.at;
      return r.content::jsonb;
    end if;
  exception when others then
    null;  -- сайт ЦБ не ответил — отдадим то, что есть в кэше
  end;
  return c.data;
end
$$;

revoke all on function public.cbu_rates() from public;
grant execute on function public.cbu_rates() to anon, authenticated;
