-- Lanzamiento nov-2026 · Acceso al app por compra en Hotmart (suscripción $29/$290 y bono de 30 días por guía).
-- NO aplicada todavía. Yadi: Supabase → SQL Editor → pegar todo este archivo → Run.
--
-- 1) pending_entitlements: si alguien paga ANTES de crear su cuenta, el webhook guarda aquí el acceso.
--    La tabla ya existe en producción; este bloque solo la crea si falta y agrega la columna access_days
--    (null = suscripción pagada sin vencimiento; 30 = bono de 30 días por comprar una guía).
create table if not exists public.pending_entitlements (
  id                    uuid primary key default gen_random_uuid(),
  email                 text not null unique,
  subscription_status   text,
  subscription_plan     text,
  subscription_provider text,
  purchase_id           text,
  created_at            timestamptz not null default now(),
  claimed_at            timestamptz,
  claimed_user_id       uuid
);
alter table public.pending_entitlements add column if not exists access_days integer
  check (access_days is null or access_days between 1 and 366);

alter table public.pending_entitlements enable row level security;
revoke all on public.pending_entitlements from anon, authenticated;

-- 2) Al registrarse: se crea el perfil y, si hay un acceso pendiente con su correo, se aplica.
--    Igual que la versión actual + vencimiento para el bono (subscription_expires_at = hoy + access_days).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  pend public.pending_entitlements%rowtype;
begin
  select * into pend
    from public.pending_entitlements
    where lower(email) = lower(new.email) and claimed_at is null
    order by created_at desc
    limit 1;

  insert into public.profiles (id, email, full_name, subscription_status, subscription_plan, subscription_provider, subscription_expires_at)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(pend.subscription_status, 'free'),
    pend.subscription_plan,
    pend.subscription_provider,
    case when pend.subscription_status = 'active' and pend.access_days is not null
         then now() + make_interval(days => pend.access_days)
         else null end
  );

  if pend.id is not null then
    update public.pending_entitlements
      set claimed_at = now(), claimed_user_id = new.id
      where id = pend.id;

    -- Solo la suscripción pagada crea fila en memberships (el bono no).
    if pend.subscription_status = 'active'
       and pend.access_days is null
       and coalesce(pend.subscription_plan, 'monthly') in ('founding', 'monthly', 'annual')
       and not exists (select 1 from public.memberships where user_id = new.id) then
      insert into public.memberships (user_id, plan_type, status, hotmart_subscription_id)
      values (new.id, coalesce(pend.subscription_plan, 'monthly'), 'active', pend.purchase_id);
    end if;
  end if;

  return new;
end;
$function$;

-- 3) Para buscar la cuenta por correo sin distinguir mayúsculas (webhook de Hotmart).
create index if not exists profiles_email_lower on public.profiles (lower(email));

-- Comprobación rápida (debe devolver la columna access_days):
-- select column_name from information_schema.columns where table_name = 'pending_entitlements';
