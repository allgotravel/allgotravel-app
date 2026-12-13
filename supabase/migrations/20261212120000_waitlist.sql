-- Lista de espera de AllGo Travel App (dic-2026). NO aplicada todavía.
-- Yadi: Supabase → SQL Editor → pegar todo este archivo → Run.
-- La página /es/membresia guarda aquí el correo de quien se apunta (con su consentimiento).
-- Nadie desde el navegador puede leerla ni escribirla: solo el servidor (service_role).

create table if not exists public.waitlist (
  id           bigint generated always as identity primary key,
  email        text not null,
  name         text,
  source       text,                       -- de dónde llegó: ali, app, ig, web...
  locale       text,
  consent_at   timestamptz not null default now(),
  created_at   timestamptz not null default now(),
  ml_synced    boolean not null default false
);

create unique index if not exists waitlist_email_key on public.waitlist (lower(email));

alter table public.waitlist enable row level security;
revoke all on public.waitlist from anon, authenticated;
-- Sin políticas: anon y authenticated no pueden leer ni escribir; service_role sí (bypassa RLS).

-- Cuántas personas hay en la lista (solo el número; sirve para el contador "1.000 en la lista").
create or replace function public.waitlist_count()
returns bigint
language sql
security definer
set search_path = public
as $$ select count(*) from public.waitlist $$;
revoke all on function public.waitlist_count() from public;
grant execute on function public.waitlist_count() to service_role;
