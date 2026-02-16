import { redirect } from "next/navigation";
import Link from "next/link";
import { getStudentById } from "@/app/actions/students";
import { createPosturalEvaluation } from "@/app/actions/evaluations";
import { FormPostural } from "./FormPostural";

export default async function NovaPosturalPage({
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
    const get = (name: string) => (formData.get(name) as string) || undefined;
    if (!data_avaliacao) {
      return { error: "Informe a data da avaliação." };
    }
    try {
      await createPosturalEvaluation(id, {
        data_avaliacao,
        vista_anterior: get("vista_anterior"),
        vista_posterior: get("vista_posterior"),
        vista_lateral_direita: get("vista_lateral_direita"),
        vista_lateral_esquerda: get("vista_lateral_esquerda"),
        ombros: get("ombros"),
        coluna: get("coluna"),
        quadril: get("quadril"),
        joelhos: get("joelhos"),
        pes: get("pes"),
        observacoes: get("observacoes"),
      });
      redirect(`/alunos/${id}/postural`);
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
        Nova avaliação postural
      </h1>
      <FormPostural submit={submit} />
    </div>
  );
}
