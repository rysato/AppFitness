import { redirect } from "next/navigation";
import Link from "next/link";
import { getStudentById } from "@/app/actions/students";
import { createSkinfoldEvaluation } from "@/app/actions/evaluations";
import { FormDobras } from "./FormDobras";

export default async function NovaDobrasPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const studentResult = await getStudentById(id);
  if (studentResult.error || !studentResult.data) redirect("/alunos");
  const student = studentResult.data;

  async function submit(formData: FormData) {
    "use server";
    const data_avaliacao = formData.get("data_avaliacao") as string;
    const num = (name: string) => {
      const v = formData.get(name);
      return v ? Number(v) : undefined;
    };
    const observacoes = (formData.get("observacoes") as string) || undefined;
    if (!data_avaliacao) {
      return { error: "Informe a data da avaliação." };
    }
    const result = await createSkinfoldEvaluation(id, student.genero, {
      data_avaliacao,
      triceps_mm: num("triceps_mm"),
      subescapular_mm: num("subescapular_mm"),
      suprailiaca_mm: num("suprailiaca_mm"),
      abdominal_mm: num("abdominal_mm"),
      coxa_mm: num("coxa_mm"),
      peitoral_mm: num("peitoral_mm"),
      axilar_media_mm: num("axilar_media_mm"),
      observacoes,
    });
    if (result.error) return { error: result.error };
    redirect(`/alunos/${id}/dobras`);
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
        Nova avaliação — dobras cutâneas
      </h1>
      <FormDobras submit={submit} />
    </div>
  );
}
