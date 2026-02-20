"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { Gender } from "@/types/database";
import type { Student } from "@/types/database";

const CONNECTION_ERROR =
  "Não foi possível conectar ao banco. Verifique a internet e as variáveis NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY em .env.local.";

function toErrorMsg(e: unknown): string {
  if (e instanceof Error) return e.message;
  return String(e);
}

/** Evita exibir HTML (ex.: 404 do dashboard) como mensagem de erro. */
function sanitizeError(msg: string): string {
  if (msg.length > 400 || msg.includes("<") || msg.includes("DOCTYPE")) {
    return CONNECTION_ERROR;
  }
  return msg;
}

export async function getStudents(): Promise<
  { data: Student[]; error: null } | { data: null; error: string }
> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .order("nome");
    if (error) return { data: null, error: sanitizeError(error.message) };
    return { data: data ?? [], error: null };
  } catch (e) {
    return { data: null, error: toErrorMsg(e).includes("fetch") ? CONNECTION_ERROR : sanitizeError(toErrorMsg(e)) };
  }
}

export async function getStudentById(
  id: string
): Promise<{ data: Student; error: null } | { data: null; error: string }> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .eq("id", id)
      .single();
    if (error) return { data: null, error: sanitizeError(error.message) };
    if (!data) return { data: null, error: "Aluno não encontrado." };
    return { data, error: null };
  } catch (e) {
    return { data: null, error: toErrorMsg(e).includes("fetch") ? CONNECTION_ERROR : sanitizeError(toErrorMsg(e)) };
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
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("students")
      .insert({
        nome: input.nome,
        email: input.email,
        data_nascimento: input.data_nascimento,
        genero: input.genero,
        telefone: input.telefone || null,
        endereco: input.endereco || null,
        observacoes: input.observacoes || null,
      })
      .select()
      .single();
    if (error) return { data: null, error: sanitizeError(error.message) };
    if (!data) return { data: null, error: "Falha ao criar aluno." };
    revalidatePath("/alunos");
    revalidatePath("/");
    return { data, error: null };
  } catch (e) {
    return {
      data: null,
      error: toErrorMsg(e).includes("fetch") ? CONNECTION_ERROR : sanitizeError(toErrorMsg(e)),
    };
  }
}

export async function updateStudent(
  id: string,
  input: Partial<CreateStudentInput>
): Promise<{ data: Student; error: null } | { data: null; error: string }> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("students")
      .update({
        ...input,
        telefone: input?.telefone ?? undefined,
        endereco: input?.endereco ?? undefined,
        observacoes: input?.observacoes ?? undefined,
      })
      .eq("id", id)
      .select()
      .single();
    if (error) return { data: null, error: sanitizeError(error.message) };
    if (!data) return { data: null, error: "Falha ao atualizar." };
    revalidatePath("/alunos");
    revalidatePath(`/alunos/${id}`);
    return { data, error: null };
  } catch (e) {
    return {
      data: null,
      error: toErrorMsg(e).includes("fetch") ? CONNECTION_ERROR : sanitizeError(toErrorMsg(e)),
    };
  }
}

export async function deleteStudent(
  id: string
): Promise<{ error: null } | { error: string }> {
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("students").delete().eq("id", id);
    if (error) return { error: sanitizeError(error.message) };
    revalidatePath("/alunos");
    revalidatePath("/");
    return { error: null };
  } catch (e) {
    return {
      error: toErrorMsg(e).includes("fetch") ? CONNECTION_ERROR : sanitizeError(toErrorMsg(e)),
    };
  }
}
