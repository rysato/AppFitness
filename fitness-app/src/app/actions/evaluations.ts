"use server";

import { getSql } from "@/lib/db";
import { revalidatePath } from "next/cache";
import type {
  PhysicalEvaluation,
  PosturalEvaluation,
  SkinfoldEvaluation,
} from "@/types/database";

const CONNECTION_ERROR =
  "Não foi possível conectar ao banco. Verifique DATABASE_URL no .env.local.";

function toErr(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

function num(v: unknown): number {
  if (typeof v === "number") return v;
  if (v == null) return 0;
  return Number(v);
}

function numOrNull(v: unknown): number | null {
  if (v == null) return null;
  if (typeof v === "number" && !Number.isNaN(v)) return v;
  const n = Number(v);
  return Number.isNaN(n) ? null : n;
}

function mapPhysical(row: Record<string, unknown>): PhysicalEvaluation {
  return {
    id: String(row.id),
    student_id: String(row.student_id),
    created_at: String(row.created_at),
    data_avaliacao: String(row.data_avaliacao).slice(0, 10),
    peso_kg: num(row.peso_kg),
    altura_cm: num(row.altura_cm),
    imc: num(row.imc),
    circunferencia_cintura_cm: numOrNull(row.circunferencia_cintura_cm),
    circunferencia_quadril_cm: numOrNull(row.circunferencia_quadril_cm),
    circunferencia_peito_cm: numOrNull(row.circunferencia_peito_cm),
    rcq: numOrNull(row.rcq),
    observacoes: row.observacoes != null ? String(row.observacoes) : null,
  };
}

function mapSkinfold(row: Record<string, unknown>): SkinfoldEvaluation {
  return {
    id: String(row.id),
    student_id: String(row.student_id),
    created_at: String(row.created_at),
    data_avaliacao: String(row.data_avaliacao).slice(0, 10),
    triceps_mm: numOrNull(row.triceps_mm),
    subescapular_mm: numOrNull(row.subescapular_mm),
    suprailiaca_mm: numOrNull(row.suprailiaca_mm),
    abdominal_mm: numOrNull(row.abdominal_mm),
    coxa_mm: numOrNull(row.coxa_mm),
    peitoral_mm: numOrNull(row.peitoral_mm),
    axilar_media_mm: numOrNull(row.axilar_media_mm),
    soma_dobras: numOrNull(row.soma_dobras),
    percentual_gordura: numOrNull(row.percentual_gordura),
    observacoes: row.observacoes != null ? String(row.observacoes) : null,
  };
}

function mapPostural(row: Record<string, unknown>): PosturalEvaluation {
  return {
    id: String(row.id),
    student_id: String(row.student_id),
    created_at: String(row.created_at),
    data_avaliacao: String(row.data_avaliacao).slice(0, 10),
    vista_anterior: row.vista_anterior != null ? String(row.vista_anterior) : null,
    vista_posterior: row.vista_posterior != null ? String(row.vista_posterior) : null,
    vista_lateral_direita:
      row.vista_lateral_direita != null ? String(row.vista_lateral_direita) : null,
    vista_lateral_esquerda:
      row.vista_lateral_esquerda != null ? String(row.vista_lateral_esquerda) : null,
    ombros: row.ombros != null ? String(row.ombros) : null,
    coluna: row.coluna != null ? String(row.coluna) : null,
    quadril: row.quadril != null ? String(row.quadril) : null,
    joelhos: row.joelhos != null ? String(row.joelhos) : null,
    pes: row.pes != null ? String(row.pes) : null,
    observacoes: row.observacoes != null ? String(row.observacoes) : null,
  };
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
    const sql = getSql();
    const rows = await sql`
      select * from physical_evaluations
      where student_id = ${studentId}
      order by data_avaliacao desc
    `;
    return {
      data: rows.map((r) => mapPhysical(r as Record<string, unknown>)),
      error: null,
    };
  } catch (e) {
    const msg = toErr(e);
    return {
      data: [] as PhysicalEvaluation[],
      error: msg.includes("fetch") || msg.includes("DATABASE_URL") ? CONNECTION_ERROR : msg,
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
    const sql = getSql();
    const imc = calcIMC(input.peso_kg, input.altura_cm);
    const rcq =
      input.circunferencia_cintura_cm && input.circunferencia_quadril_cm
        ? calcRCQ(input.circunferencia_cintura_cm, input.circunferencia_quadril_cm)
        : null;
    const rows = await sql`
      insert into physical_evaluations (
        student_id,
        data_avaliacao,
        peso_kg,
        altura_cm,
        imc,
        circunferencia_cintura_cm,
        circunferencia_quadril_cm,
        circunferencia_peito_cm,
        rcq,
        observacoes
      )
      values (
        ${studentId},
        ${input.data_avaliacao},
        ${input.peso_kg},
        ${input.altura_cm},
        ${imc},
        ${input.circunferencia_cintura_cm ?? null},
        ${input.circunferencia_quadril_cm ?? null},
        ${input.circunferencia_peito_cm ?? null},
        ${rcq},
        ${input.observacoes ?? null}
      )
      returning *
    `;
    if (rows.length === 0) return { data: null, error: "Falha ao salvar avaliação." };
    const data = mapPhysical(rows[0] as Record<string, unknown>);
    revalidatePath(`/alunos/${studentId}`);
    return { data, error: null };
  } catch (e) {
    const msg = toErr(e);
    return {
      data: null,
      error: msg.includes("fetch") || msg.includes("DATABASE_URL") ? CONNECTION_ERROR : msg,
    };
  }
}

// --- Dobras cutâneas ---
export async function getSkinfoldEvaluations(studentId: string) {
  try {
    const sql = getSql();
    const rows = await sql`
      select * from skinfold_evaluations
      where student_id = ${studentId}
      order by data_avaliacao desc
    `;
    return {
      data: rows.map((r) => mapSkinfold(r as Record<string, unknown>)),
      error: null,
    };
  } catch (e) {
    const msg = toErr(e);
    return {
      data: [] as SkinfoldEvaluation[],
      error: msg.includes("fetch") || msg.includes("DATABASE_URL") ? CONNECTION_ERROR : msg,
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

function calcPercentualGordura(somaDobras: number, genero: string): number {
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
    const sql = getSql();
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
    const rows = await sql`
      insert into skinfold_evaluations (
        student_id,
        data_avaliacao,
        triceps_mm,
        subescapular_mm,
        suprailiaca_mm,
        abdominal_mm,
        coxa_mm,
        peitoral_mm,
        axilar_media_mm,
        soma_dobras,
        percentual_gordura,
        observacoes
      )
      values (
        ${studentId},
        ${input.data_avaliacao},
        ${row.triceps_mm},
        ${row.subescapular_mm},
        ${row.suprailiaca_mm},
        ${row.abdominal_mm},
        ${row.coxa_mm},
        ${row.peitoral_mm},
        ${row.axilar_media_mm},
        ${soma_dobras},
        ${percentual_gordura},
        ${input.observacoes ?? null}
      )
      returning *
    `;
    if (rows.length === 0) return { data: null, error: "Falha ao salvar dobras." };
    const data = mapSkinfold(rows[0] as Record<string, unknown>);
    revalidatePath(`/alunos/${studentId}`);
    return { data, error: null };
  } catch (e) {
    const msg = toErr(e);
    return {
      data: null,
      error: msg.includes("fetch") || msg.includes("DATABASE_URL") ? CONNECTION_ERROR : msg,
    };
  }
}

// --- Avaliação postural ---
export async function getPosturalEvaluations(studentId: string) {
  try {
    const sql = getSql();
    const rows = await sql`
      select * from postural_evaluations
      where student_id = ${studentId}
      order by data_avaliacao desc
    `;
    return {
      data: rows.map((r) => mapPostural(r as Record<string, unknown>)),
      error: null,
    };
  } catch (e) {
    const msg = toErr(e);
    return {
      data: [] as PosturalEvaluation[],
      error: msg.includes("fetch") || msg.includes("DATABASE_URL") ? CONNECTION_ERROR : msg,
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
    const sql = getSql();
    const rows = await sql`
      insert into postural_evaluations (
        student_id,
        data_avaliacao,
        vista_anterior,
        vista_posterior,
        vista_lateral_direita,
        vista_lateral_esquerda,
        ombros,
        coluna,
        quadril,
        joelhos,
        pes,
        observacoes
      )
      values (
        ${studentId},
        ${input.data_avaliacao},
        ${input.vista_anterior ?? null},
        ${input.vista_posterior ?? null},
        ${input.vista_lateral_direita ?? null},
        ${input.vista_lateral_esquerda ?? null},
        ${input.ombros ?? null},
        ${input.coluna ?? null},
        ${input.quadril ?? null},
        ${input.joelhos ?? null},
        ${input.pes ?? null},
        ${input.observacoes ?? null}
      )
      returning *
    `;
    if (rows.length === 0) return { data: null, error: "Falha ao salvar postura." };
    const data = mapPostural(rows[0] as Record<string, unknown>);
    revalidatePath(`/alunos/${studentId}`);
    return { data, error: null };
  } catch (e) {
    const msg = toErr(e);
    return {
      data: null,
      error: msg.includes("fetch") || msg.includes("DATABASE_URL") ? CONNECTION_ERROR : msg,
    };
  }
}
