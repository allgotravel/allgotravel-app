-- Prueba gratis de Ali: contador por huella de IP (máx. 2 preguntas). 18-dic-2026. NO se aplica sola.
-- Hasta que exista, /api/chat usa cookie firmada + memoria del servidor.
create table if not exists public.ali_trial (
  visitor    text primary key,
  used       integer not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.ali_trial enable row level security;
-- Sin políticas: solo el servidor (service role) lee y escribe.
