-- Tabela de alunos (perfis individuais)
CREATE TABLE IF NOT EXISTS students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  nome TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  data_nascimento DATE NOT NULL,
  genero TEXT NOT NULL CHECK (genero IN ('M', 'F', 'outro')),
  telefone TEXT,
  endereco TEXT,
  observacoes TEXT
);

-- Avaliação física (peso, altura, IMC, circunferências)
CREATE TABLE IF NOT EXISTS physical_evaluations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  data_avaliacao DATE NOT NULL,
  peso_kg DECIMAL(5,2) NOT NULL,
  altura_cm DECIMAL(5,2) NOT NULL,
  imc DECIMAL(4,2) NOT NULL,
  circunferencia_cintura_cm DECIMAL(5,2),
  circunferencia_quadril_cm DECIMAL(5,2),
  circunferencia_peito_cm DECIMAL(5,2),
  rcq DECIMAL(4,2),
  observacoes TEXT
);

-- Avaliação de dobras cutâneas
CREATE TABLE IF NOT EXISTS skinfold_evaluations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  data_avaliacao DATE NOT NULL,
  triceps_mm DECIMAL(5,2),
  subescapular_mm DECIMAL(5,2),
  suprailiaca_mm DECIMAL(5,2),
  abdominal_mm DECIMAL(5,2),
  coxa_mm DECIMAL(5,2),
  peitoral_mm DECIMAL(5,2),
  axilar_media_mm DECIMAL(5,2),
  soma_dobras DECIMAL(6,2),
  percentual_gordura DECIMAL(5,2),
  observacoes TEXT
);

-- Avaliação postural
CREATE TABLE IF NOT EXISTS postural_evaluations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  data_avaliacao DATE NOT NULL,
  vista_anterior TEXT,
  vista_posterior TEXT,
  vista_lateral_direita TEXT,
  vista_lateral_esquerda TEXT,
  ombros TEXT,
  coluna TEXT,
  quadril TEXT,
  joelhos TEXT,
  pes TEXT,
  observacoes TEXT
);

-- Índices para consultas por aluno
CREATE INDEX IF NOT EXISTS idx_physical_evaluations_student ON physical_evaluations(student_id);
CREATE INDEX IF NOT EXISTS idx_skinfold_evaluations_student ON skinfold_evaluations(student_id);
CREATE INDEX IF NOT EXISTS idx_postural_evaluations_student ON postural_evaluations(student_id);

-- Trigger para updated_at em students
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS students_updated_at ON students;
CREATE TRIGGER students_updated_at
  BEFORE UPDATE ON students
  FOR EACH ROW EXECUTE PROCEDURE update_updated_at();
