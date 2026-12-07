-- HSK Studio · Tabla del progreso para la sincronización.
-- Ejecútalo una vez en Supabase: SQL Editor → New query → pegar todo → Run.

create table if not exists public.hsk_progress (
  user_id   uuid primary key references auth.users(id) on delete cascade,
  data      jsonb  not null,
  saved_at  bigint not null default 0,
  updated_at timestamptz not null default now()
);

-- Permisos de la API: en proyectos nuevos la tabla no se expone sola (casilla
-- «Grant API access to new tables automatically» desmarcada). Solo usuarios con sesión pueden tocarla.
revoke all on public.hsk_progress from anon;
grant select, insert, update on public.hsk_progress to authenticated;

-- Cada persona solo puede leer y escribir su propia fila.
alter table public.hsk_progress enable row level security;

create policy "progreso: leer el propio"
  on public.hsk_progress for select
  using (auth.uid() = user_id);

create policy "progreso: crear el propio"
  on public.hsk_progress for insert
  with check (auth.uid() = user_id);

create policy "progreso: actualizar el propio"
  on public.hsk_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
