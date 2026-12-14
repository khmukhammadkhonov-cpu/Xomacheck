-- Xomacheck: приём SMS от банка через «Команды» iPhone.
-- Как применить: Supabase → SQL Editor → New query → вставить весь файл → Run.
-- Запускать можно сколько угодно раз: ничего не сломается и не удалится лишнего.
--
-- Как это работает:
--   1) Автоматизация «Команд» при новой SMS делает POST на /rest/v1/sms_inbox
--      с JSON {"token": "<личный код из приложения>", "body": "<текст SMS>"}.
--   2) Приложение вызывает rpc/sms_pull(p_token) — получает свои SMS и сразу удаляет их с сервера.
--   3) SMS, которые никто не забрал, удаляются сами через 7 дней.

create table if not exists public.sms_inbox (
  id         bigserial primary key,
  token      text        not null,
  body       text        not null,
  created_at timestamptz not null default now()
);

create index if not exists sms_inbox_token_idx on public.sms_inbox (token);

alter table public.sms_inbox enable row level security;

-- Писать может любой (это делает команда на телефоне), но только с нормальным кодом и не слишком длинный текст.
drop policy if exists sms_insert on public.sms_inbox;
create policy sms_insert on public.sms_inbox
  for insert to anon, authenticated
  with check (length(token) between 16 and 64 and length(body) between 1 and 2000);

-- Читать таблицу напрямую нельзя никому: только через функцию sms_pull со своим кодом.
revoke select, update, delete on public.sms_inbox from anon, authenticated;
grant insert on public.sms_inbox to anon, authenticated;
grant usage, select on sequence public.sms_inbox_id_seq to anon, authenticated;

-- Отдаёт SMS этого кода и удаляет их; заодно чистит всё старше 7 дней.
drop function if exists public.sms_pull(text);
create function public.sms_pull(p_token text)
returns table (id bigint, body text, created_at timestamptz)
language sql
security definer
set search_path = public
as $$
  delete from public.sms_inbox s where s.created_at < now() - interval '7 days';
  with d as (
    delete from public.sms_inbox s
    where length(p_token) >= 16 and s.token = p_token
    returning s.id, s.body, s.created_at
  )
  select d.id, d.body, d.created_at from d order by d.id;
$$;

revoke all on function public.sms_pull(text) from public;
grant execute on function public.sms_pull(text) to anon, authenticated;
