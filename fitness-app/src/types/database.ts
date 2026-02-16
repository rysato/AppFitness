export type Gender = 'M' | 'F' | 'outro';

export interface Student {
  id: string;
  created_at: string;
  updated_at: string;
  nome: string;
  email: string;
  data_nascimento: string;
  genero: Gender;
  telefone: string | null;
  endereco: string | null;
  observacoes: string | null;
}

export interface PhysicalEvaluation {
  id: string;
  student_id: string;
  created_at: string;
  data_avaliacao: string;
  peso_kg: number;
  altura_cm: number;
  imc: number;
  circunferencia_cintura_cm: number | null;
  circunferencia_quadril_cm: number | null;
  circunferencia_peito_cm: number | null;
  rcq: number | null;
  observacoes: string | null;
}

export interface SkinfoldEvaluation {
  id: string;
  student_id: string;
  created_at: string;
  data_avaliacao: string;
  triceps_mm: number | null;
  subescapular_mm: number | null;
  suprailiaca_mm: number | null;
  abdominal_mm: number | null;
  coxa_mm: number | null;
  peitoral_mm: number | null;
  axilar_media_mm: number | null;
  soma_dobras: number | null;
  percentual_gordura: number | null;
  observacoes: string | null;
}

export interface PosturalEvaluation {
  id: string;
  student_id: string;
  created_at: string;
  data_avaliacao: string;
  vista_anterior: string | null;
  vista_posterior: string | null;
  vista_lateral_direita: string | null;
  vista_lateral_esquerda: string | null;
  ombros: string | null;
  coluna: string | null;
  quadril: string | null;
  joelhos: string | null;
  pes: string | null;
  observacoes: string | null;
}
