import { redirect } from "next/navigation";
import { getStudentById, updateStudent } from "@/app/actions/students";
import { FormEditarAluno } from "./FormEditarAluno";
import { DeletarAluno } from "../DeletarAluno";

export default async function EditarAlunoPage({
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
    const nome = formData.get("nome") as string;
    const email = formData.get("email") as string;
    const data_nascimento = formData.get("data_nascimento") as string;
    const genero = formData.get("genero") as "M" | "F" | "outro";
    const telefone = (formData.get("telefone") as string) || undefined;
    const endereco = (formData.get("endereco") as string) || undefined;
    const observacoes = (formData.get("observacoes") as string) || undefined;
    if (!nome || !email || !data_nascimento || !genero) {
      return { error: "Preencha nome, e-mail, data de nascimento e gênero." };
    }
    const result = await updateStudent(id, {
      nome,
      email,
      data_nascimento,
      genero,
      telefone,
      endereco,
      observacoes,
    });
    if (result.error) return { error: result.error };
    redirect(`/alunos/${id}`);
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">
        Editar perfil — {student.nome}
      </h1>
      <FormEditarAluno student={student} submit={submit} />
      <div className="pt-4 border-t border-slate-200">
        <h2 className="text-lg font-semibold text-slate-800 mb-3">
          Zona de perigo
        </h2>
        <DeletarAluno studentId={id} studentName={student.nome} />
      </div>
    </div>
  );
}
