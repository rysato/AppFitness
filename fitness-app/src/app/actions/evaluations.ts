"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type {
  PhysicalEvaluation,
  PosturalEvaluation,
  SkinfoldEvaluation,
} from "@/types/database";

const CONNECTION_ERROR =
  "Não foi possível conectar ao banco. Verifique a internet e as variáveis de ambiente do Supabase.";

function toErr(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

function calcIMC(pesoKg: number, alturaCm: number) {
  const alturaM = alturaCm / 100;
  return Math.round((pesoKg / (alturaM * alturaM)) * 100) / 100;
}

function calcRCQ(cintura: number, quadril: number) {
  if (!quadril || quadril === 0) return null;
  return Math.round((cintura / quadril) * 100) / 100;
}

// --- Avaliação física ---
export async function getPhysicalEvaluations(studentId: string) {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("physical_evaluations")
      .select("*")
      .eq("student_id", studentId)
      .order("data_avaliacao", { ascending: false });
    if (error) return { data: [] as PhysicalEvaluation[], error: error.message };
    return { data: data ?? [], error: null };
  } catch (e) {
    return {
      data: [] as PhysicalEvaluation[],
      error: toErr(e).includes("fetch") ? CONNECTION_ERROR : toErr(e),
    };
  }
}

export async function createPhysicalEvaluation(
  studentId: string,
  input: {
    data_avaliacao: string;
    peso_kg: number;
    altura_cm: number;
    circunferencia_cintura_cm?: number;
    circunferencia_quadril_cm?: number;
    circunferencia_peito_cm?: number;
    observacoes?: string;
  }
) {
  try {
    const supabase = await createClient();
    const imc = calcIMC(input.peso_kg, input.altura_cm);
    const rcq =
      input.circunferencia_cintura_cm && input.circunferencia_quadril_cm
        ? calcRCQ(input.circunferencia_cintura_cm, input.circunferencia_quadril_cm)
        : null;
    const { data, error } = await supabase
      .from("physical_evaluations")
      .insert({
        student_id: studentId,
        data_avaliacao: input.data_avaliacao,
        peso_kg: input.peso_kg,
        altura_cm: input.altura_cm,
        imc,
        circunferencia_cintura_cm: input.circunferencia_cintura_cm ?? null,
        circunferencia_quadril_cm: input.circunferencia_quadril_cm ?? null,
        circunferencia_peito_cm: input.circunferencia_peito_cm ?? null,
        rcq,
        observacoes: input.observacoes ?? null,
      })
      .select()
      .single();
    if (error) return { data: null, error: error.message };
    revalidatePath(`/alunos/${studentId}`);
    return { data, error: null };
  } catch (e) {
    return {
      data: null,
      error: toErr(e).includes("fetch") ? CONNECTION_ERROR : toErr(e),
    };
  }
}

// --- Dobras cutâneas ---
export async function getSkinfoldEvaluations(studentId: string) {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("skinfold_evaluations")
      .select("*")
      .eq("student_id", studentId)
      .order("data_avaliacao", { ascending: false });
    if (error) return { data: [] as SkinfoldEvaluation[], error: error.message };
    return { data: data ?? [], error: null };
  } catch (e) {
    return {
      data: [] as SkinfoldEvaluation[],
      error: toErr(e).includes("fetch") ? CONNECTION_ERROR : toErr(e),
    };
  }
}

function calcSomaDobras(row: Record<string, number | null>): number | null {
  const keys = [
    "triceps_mm",
    "subescapular_mm",
    "suprailiaca_mm",
    "abdominal_mm",
    "coxa_mm",
    "peitoral_mm",
    "axilar_media_mm",
  ];
  let sum = 0;
  let hasAny = false;
  for (const k of keys) {
    const v = row[k];
    if (v != null && !Number.isNaN(v)) {
      sum += v;
      hasAny = true;
    }
  }
  return hasAny ? Math.round(sum * 100) / 100 : null;
}

// Jackson & Pollock 7 dobras (simplificado) para % gordura
function calcPercentualGordura(somaDobras: number, genero: string): number {
  // Fórmula simplificada: soma de 7 dobras -> equação de Jackson & Pollock
  if (genero === "M") {
    const density = 1.112 - 0.00043499 * somaDobras + 0.00000055 * somaDobras * somaDobras;
    return Math.round((4.95 / density - 4.5) * 10000) / 100;
  }
  const density = 1.097 - 0.00046971 * somaDobras + 0.00000056 * somaDobras * somaDobras;
  return Math.round((4.95 / density - 4.5) * 10000) / 100;
}

export async function createSkinfoldEvaluation(
  studentId: string,
  genero: string,
  input: {
    data_avaliacao: string;
    triceps_mm?: number;
    subescapular_mm?: number;
    suprailiaca_mm?: number;
    abdominal_mm?: number;
    coxa_mm?: number;
    peitoral_mm?: number;
    axilar_media_mm?: number;
    observacoes?: string;
  }
) {
  try {
    const supabase = await createClient();
    const row = {
      triceps_mm: input.triceps_mm ?? null,
      subescapular_mm: input.subescapular_mm ?? null,
      suprailiaca_mm: input.suprailiaca_mm ?? null,
      abdominal_mm: input.abdominal_mm ?? null,
      coxa_mm: input.coxa_mm ?? null,
      peitoral_mm: input.peitoral_mm ?? null,
      axilar_media_mm: input.axilar_media_mm ?? null,
    };
    const soma_dobras = calcSomaDobras(row);
    const percentual_gordura =
      soma_dobras != null ? calcPercentualGordura(soma_dobras, genero) : null;
    const { data, error } = await supabase
      .from("skinfold_evaluations")
      .insert({
        student_id: studentId,
        data_avaliacao: input.data_avaliacao,
        ...row,
        soma_dobras,
        percentual_gordura,
        observacoes: input.observacoes ?? null,
      })
      .select()
      .single();
    if (error) return { data: null, error: error.message };
    revalidatePath(`/alunos/${studentId}`);
    return { data, error: null };
  } catch (e) {
    return {
      data: null,
      error: toErr(e).includes("fetch") ? CONNECTION_ERROR : toErr(e),
    };
  }
}

// --- Avaliação postural ---
export async function getPosturalEvaluations(studentId: string) {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("postural_evaluations")
      .select("*")
      .eq("student_id", studentId)
      .order("data_avaliacao", { ascending: false });
    if (error) return { data: [] as PosturalEvaluation[], error: error.message };
    return { data: data ?? [], error: null };
  } catch (e) {
    return {
      data: [] as PosturalEvaluation[],
      error: toErr(e).includes("fetch") ? CONNECTION_ERROR : toErr(e),
    };
  }
}

export async function createPosturalEvaluation(
  studentId: string,
  input: {
    data_avaliacao: string;
    vista_anterior?: string;
    vista_posterior?: string;
    vista_lateral_direita?: string;
    vista_lateral_esquerda?: string;
    ombros?: string;
    coluna?: string;
    quadril?: string;
    joelhos?: string;
    pes?: string;
    observacoes?: string;
  }
) {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("postural_evaluations")
      .insert({
        student_id: studentId,
        data_avaliacao: input.data_avaliacao,
        vista_anterior: input.vista_anterior ?? null,
        vista_posterior: input.vista_posterior ?? null,
        vista_lateral_direita: input.vista_lateral_direita ?? null,
        vista_lateral_esquerda: input.vista_lateral_esquerda ?? null,
        ombros: input.ombros ?? null,
        coluna: input.coluna ?? null,
        quadril: input.quadril ?? null,
        joelhos: input.joelhos ?? null,
        pes: input.pes ?? null,
        observacoes: input.observacoes ?? null,
      })
      .select()
      .single();
    if (error) return { data: null, error: error.message };
    revalidatePath(`/alunos/${studentId}`);
    return { data, error: null };
  } catch (e) {
    return {
      data: null,
      error: toErr(e).includes("fetch") ? CONNECTION_ERROR : toErr(e),
    };
  }
}
