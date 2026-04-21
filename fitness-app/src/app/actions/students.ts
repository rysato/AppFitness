"use server";

import { getSql } from "@/lib/db";
import { revalidatePath } from "next/cache";
import type { Gender } from "@/types/database";
import type { Student } from "@/types/database";

const CONNECTION_ERROR =
  "Não foi possível conectar ao banco. Verifique a internet e DATABASE_URL no .env.local.";

function toErrorMsg(e: unknown): string {
  if (e instanceof Error) return e.message;
  return String(e);
}

/** Evita exibir HTML como mensagem de erro. */
function sanitizeError(msg: string): string {
  if (msg.length > 400 || msg.includes("<") || msg.includes("DOCTYPE")) {
    return CONNECTION_ERROR;
  }
  return msg;
}

function mapStudent(row: Record<string, unknown>): Student {
  return {
    id: String(row.id),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
    nome: String(row.nome),
    email: String(row.email),
    data_nascimento: String(row.data_nascimento).slice(0, 10),
    genero: row.genero as Gender,
    telefone: row.telefone != null ? String(row.telefone) : null,
    endereco: row.endereco != null ? String(row.endereco) : null,
    observacoes: row.observacoes != null ? String(row.observacoes) : null,
  };
}

export async function getStudents(): Promise<
  { data: Student[]; error: null } | { data: null; error: string }
> {
  try {
    const sql = getSql();
    const rows = await sql`select * from students order by nome`;
    return { data: rows.map((r) => mapStudent(r as Record<string, unknown>)), error: null };
  } catch (e) {
    const msg = toErrorMsg(e);
    return {
      data: null,
      error: msg.includes("fetch") || msg.includes("DATABASE_URL") ? CONNECTION_ERROR : sanitizeError(msg),
    };
  }
}

export async function getStudentById(
  id: string
): Promise<{ data: Student; error: null } | { data: null; error: string }> {
  try {
    const sql = getSql();
    const rows = await sql`select * from students where id = ${id} limit 1`;
    if (rows.length === 0) return { data: null, error: "Aluno não encontrado." };
    return { data: mapStudent(rows[0] as Record<string, unknown>), error: null };
  } catch (e) {
    const msg = toErrorMsg(e);
    return {
      data: null,
      error: msg.includes("fetch") || msg.includes("DATABASE_URL") ? CONNECTION_ERROR : sanitizeError(msg),
    };
  }
}

interface CreateStudentInput {
  nome: string;
  email: string;
  data_nascimento: string;
  genero: Gender;
  telefone?: string;
  endereco?: string;
  observacoes?: string;
}

export async function createStudent(
  input: CreateStudentInput
): Promise<{ data: Student; error: null } | { data: null; error: string }> {
  try {
    const sql = getSql();
    const rows = await sql`
      insert into students (nome, email, data_nascimento, genero, telefone, endereco, observacoes)
      values (
        ${input.nome},
        ${input.email},
        ${input.data_nascimento},
        ${input.genero},
        ${input.telefone || null},
        ${input.endereco || null},
        ${input.observacoes || null}
      )
      returning *
    `;
    if (rows.length === 0) return { data: null, error: "Falha ao criar aluno." };
    const data = mapStudent(rows[0] as Record<string, unknown>);
    revalidatePath("/alunos");
    revalidatePath("/");
    return { data, error: null };
  } catch (e) {
    const msg = toErrorMsg(e);
    return {
      data: null,
      error: msg.includes("fetch") || msg.includes("DATABASE_URL") ? CONNECTION_ERROR : sanitizeError(msg),
    };
  }
}

export async function updateStudent(
  id: string,
  input: Partial<CreateStudentInput>
): Promise<{ data: Student; error: null } | { data: null; error: string }> {
  try {
    const sql = getSql();
    const existing = await sql`select * from students where id = ${id} limit 1`;
    if (existing.length === 0) return { data: null, error: "Aluno não encontrado." };
    const cur = existing[0] as Record<string, unknown>;
    const patch = Object.fromEntries(
      Object.entries(input).filter(([, v]) => v !== undefined)
    ) as Partial<CreateStudentInput>;
    const next = { ...cur, ...patch };
    const rows = await sql`
      update students set
        nome = ${String(next.nome)},
        email = ${String(next.email)},
        data_nascimento = ${String(next.data_nascimento).slice(0, 10)},
        genero = ${next.genero as Gender},
        telefone = ${next.telefone != null ? String(next.telefone) : null},
        endereco = ${next.endereco != null ? String(next.endereco) : null},
        observacoes = ${next.observacoes != null ? String(next.observacoes) : null}
      where id = ${id}
      returning *
    `;
    if (rows.length === 0) return { data: null, error: "Falha ao atualizar." };
    const data = mapStudent(rows[0] as Record<string, unknown>);
    revalidatePath("/alunos");
    revalidatePath(`/alunos/${id}`);
    return { data, error: null };
  } catch (e) {
    const msg = toErrorMsg(e);
    return {
      data: null,
      error: msg.includes("fetch") || msg.includes("DATABASE_URL") ? CONNECTION_ERROR : sanitizeError(msg),
    };
  }
}

export async function deleteStudent(
  id: string
): Promise<{ error: null } | { error: string }> {
  try {
    const sql = getSql();
    const deleted = await sql`delete from students where id = ${id} returning id`;
    if (deleted.length === 0) return { error: "Aluno não encontrado." };
    revalidatePath("/alunos");
    revalidatePath("/");
    return { error: null };
  } catch (e) {
    const msg = toErrorMsg(e);
    return {
      error: msg.includes("fetch") || msg.includes("DATABASE_URL") ? CONNECTION_ERROR : sanitizeError(msg),
    };
  }
}
