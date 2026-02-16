"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import type { Gender } from "@/types/database";

export async function getStudents() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("nome");
  if (error) throw new Error(error.message);
  return data;
}

export async function getStudentById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw new Error(error.message);
  return data;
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

export async function createStudent(input: CreateStudentInput) {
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
  if (error) throw new Error(error.message);
  revalidatePath("/alunos");
  revalidatePath("/");
  return data;
}

export async function updateStudent(
  id: string,
  input: Partial<CreateStudentInput>
) {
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
  if (error) throw new Error(error.message);
  revalidatePath("/alunos");
  revalidatePath(`/alunos/${id}`);
  return data;
}

export async function deleteStudent(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("students").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/alunos");
  revalidatePath("/");
}
