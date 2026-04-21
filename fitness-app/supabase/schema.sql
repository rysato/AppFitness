-- App Fitness – schema Supabase (legado: RLS + políticas anon)
-- O app atual usa Neon: execute neon/schema.sql no Neon. Este arquivo permanece como referência Supabase.

-- Tabela de alunos
create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  nome text not null,
  email text not null,
  data_nascimento date not null,
  genero text not null check (genero in ('M', 'F', 'outro')),
  telefone text,
  endereco text,
  observacoes text
);

-- Trigger para atualizar updated_at
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger students_updated_at
  before update on public.students
  for each row execute function public.set_updated_at();

-- Avaliação física
create table if not exists public.physical_evaluations (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  created_at timestamptz not null default now(),
  data_avaliacao date not null,
  peso_kg numeric not null,
  altura_cm numeric not null,
  imc numeric not null,
  circunferencia_cintura_cm numeric,
  circunferencia_quadril_cm numeric,
  circunferencia_peito_cm numeric,
  rcq numeric,
  observacoes text
);

-- Dobras cutâneas
create table if not exists public.skinfold_evaluations (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  created_at timestamptz not null default now(),
  data_avaliacao date not null,
  triceps_mm numeric,
  subescapular_mm numeric,
  suprailiaca_mm numeric,
  abdominal_mm numeric,
  coxa_mm numeric,
  peitoral_mm numeric,
  axilar_media_mm numeric,
  soma_dobras numeric,
  percentual_gordura numeric,
  observacoes text
);

-- Avaliação postural
create table if not exists public.postural_evaluations (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  created_at timestamptz not null default now(),
  data_avaliacao date not null,
  vista_anterior text,
  vista_posterior text,
  vista_lateral_direita text,
  vista_lateral_esquerda text,
  ombros text,
  coluna text,
  quadril text,
  joelhos text,
  pes text,
  observacoes text
);

-- Índices para consultas por student_id
create index if not exists idx_physical_evaluations_student_id on public.physical_evaluations(student_id);
create index if not exists idx_skinfold_evaluations_student_id on public.skinfold_evaluations(student_id);
create index if not exists idx_postural_evaluations_student_id on public.postural_evaluations(student_id);

-- Habilitar RLS (Row Level Security) e políticas para acesso anônimo com anon key
alter table public.students enable row level security;
alter table public.physical_evaluations enable row level security;
alter table public.skinfold_evaluations enable row level security;
alter table public.postural_evaluations enable row level security;

-- Políticas: permitir tudo para usuários autenticados e para anon (ajuste conforme sua auth)
create policy "Allow all for anon" on public.students for all using (true) with check (true);
create policy "Allow all for anon" on public.physical_evaluations for all using (true) with check (true);
create policy "Allow all for anon" on public.skinfold_evaluations for all using (true) with check (true);
create policy "Allow all for anon" on public.postural_evaluations for all using (true) with check (true);
