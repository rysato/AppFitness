import { redirect } from "next/navigation";
import Link from "next/link";
import { getStudentById } from "@/app/actions/students";
import { createPhysicalEvaluation } from "@/app/actions/evaluations";
import { FormAvaliacaoFisica } from "./FormAvaliacaoFisica";

export default async function NovaAvaliacaoFisicaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let student;
  try {
    student = await getStudentById(id);
  } catch {
    redirect("/alunos");
  }

  async function submit(formData: FormData) {
    "use server";
    const data_avaliacao = formData.get("data_avaliacao") as string;
    const peso_kg = Number(formData.get("peso_kg"));
    const altura_cm = Number(formData.get("altura_cm"));
    const circunferencia_cintura_cm = formData.get("circunferencia_cintura_cm")
      ? Number(formData.get("circunferencia_cintura_cm"))
      : undefined;
    const circunferencia_quadril_cm = formData.get("circunferencia_quadril_cm")
      ? Number(formData.get("circunferencia_quadril_cm"))
      : undefined;
    const circunferencia_peito_cm = formData.get("circunferencia_peito_cm")
      ? Number(formData.get("circunferencia_peito_cm"))
      : undefined;
    const observacoes = (formData.get("observacoes") as string) || undefined;
    if (!data_avaliacao || !peso_kg || !altura_cm) {
      return { error: "Preencha data, peso e altura." };
    }
    try {
      await createPhysicalEvaluation(id, {
        data_avaliacao,
        peso_kg,
        altura_cm,
        circunferencia_cintura_cm,
        circunferencia_quadril_cm,
        circunferencia_peito_cm,
        observacoes,
      });
      redirect(`/alunos/${id}/avaliacao-fisica`);
    } catch (e) {
      return {
        error: e instanceof Error ? e.message : "Erro ao salvar.",
      };
    }
  }

  return (
    <div className="max-w-xl mx-auto">
      <Link
        href={`/alunos/${id}`}
        className="text-sm text-emerald-600 hover:underline"
      >
        ← {student.nome}
      </Link>
      <h1 className="text-2xl font-bold text-slate-900 mt-2 mb-6">
        Nova avaliação física
      </h1>
      <FormAvaliacaoFisica submit={submit} />
    </div>
  );
}
