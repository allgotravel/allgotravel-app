-- Lanzamiento nov-2026 · Precio de fundadora de AllGo Travel App ($19/mes o $197/año).
-- NO aplicada todavía. Correr DESPUÉS de 20261125120000_pending_entitlements_bonus.sql.
-- Yadi: Supabase → SQL Editor → pegar todo este archivo → Run.
--
-- Regla: primeras 50 personas que paguen O hasta el 31-ene-2027 11:59 p. m. (Nueva York), lo que pase primero.
-- Quien entra con ese precio lo conserva mientras siga suscrita (Hotmart le sigue cobrando su oferta).
-- El webhook de Hotmart marca is_founder = true cuando la compra viene de una oferta de fundadora
-- (códigos en HOTMART_FOUNDER_OFFER_CODES, o precio $19 / $197).

-- 1) Columnas nuevas.
alter table public.profiles add column if not exists is_founder boolean not null default false;
alter table public.profiles add column if not exists founder_price numeric(10,2);

-- Si alguien paga ANTES de crear su cuenta, la marca se guarda en el pendiente y pasa al perfil al registrarse.
alter table public.pending_entitlements add column if not exists is_founder boolean not null default false;
alter table public.pending_entitlements add column if not exists founder_price numeric(10,2);

-- 2) Nadie puede marcarse como fundadora desde el app: se agregan las columnas nuevas a la protección
--    de los campos de membresía (misma función de 20261004120000_lock_subscription_status.sql + 2 columnas).
create or replace function public.protect_membership_fields()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if coalesce(auth.role(), '') in ('authenticated', 'anon') then
    if tg_op = 'INSERT' then
      new.subscription_status     := 'free';
      new.subscription_plan       := null;
      new.subscription_provider   := null;
      new.subscription_expires_at := null;
      new.hotmart_purchase_id     := null;
      new.is_founder              := false;
      new.founder_price           := null;
    else
      new.subscription_status     := old.subscription_status;
      new.subscription_plan       := old.subscription_plan;
      new.subscription_provider   := old.subscription_provider;
      new.subscription_expires_at := old.subscription_expires_at;
      new.hotmart_purchase_id     := old.hotmart_purchase_id;
      new.is_founder              := old.is_founder;
      new.founder_price           := old.founder_price;
    end if;
  end if;
  return new;
end;
$$;
revoke all on function public.protect_membership_fields() from public, anon, authenticated;

-- 3) Al registrarse: igual que handle_new_user de 20261125120000_pending_entitlements_bonus.sql
--    + pasa is_founder / founder_price del pendiente al perfil.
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

  insert into public.profiles (id, email, full_name, subscription_status, subscription_plan, subscription_provider, subscription_expires_at, is_founder, founder_price)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(pend.subscription_status, 'free'),
    pend.subscription_plan,
    pend.subscription_provider,
    case when pend.subscription_status = 'active' and pend.access_days is not null
         then now() + make_interval(days => pend.access_days)
         else null end,
    coalesce(pend.is_founder, false) and pend.access_days is null,
    case when coalesce(pend.is_founder, false) and pend.access_days is null then pend.founder_price else null end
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

-- 4) Cupos usados: fundadoras con suscripción pagada activa (perfiles + pagos pendientes de registrarse).
--    SECURITY DEFINER para que el app (anon / authenticated) lea SOLO el número, sin ver filas.
create or replace function public.founder_seats_taken()
returns integer
language sql
stable
security definer
set search_path = public
as $$
  select (
    (select count(*)
       from public.profiles p
      where p.is_founder
        and p.subscription_status = 'active'
        and (p.subscription_expires_at is null or p.subscription_expires_at > now()))
    +
    (select count(*)
       from public.pending_entitlements e
      where e.is_founder
        and e.claimed_at is null
        and e.subscription_status = 'active'
        and e.access_days is null)
  )::integer;
$$;
revoke all on function public.founder_seats_taken() from public;
grant execute on function public.founder_seats_taken() to anon, authenticated;

-- Comprobación rápida (debe devolver un número, 0 al empezar):
--   select public.founder_seats_taken();
-- Ver quiénes cuentan (solo en el SQL Editor):
--   select email, subscription_plan, founder_price from public.profiles where is_founder and subscription_status = 'active';
