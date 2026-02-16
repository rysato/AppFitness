import { redirect } from "next/navigation";
import { getStudentById, updateStudent } from "@/app/actions/students";
import { FormEditarAluno } from "./FormEditarAluno";

export default async function EditarAlunoPage({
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
    try {
      await updateStudent(id, {
        nome,
        email,
        data_nascimento,
        genero,
        telefone,
        endereco,
        observacoes,
      });
      redirect(`/alunos/${id}`);
    } catch (e) {
      return {
        error: e instanceof Error ? e.message : "Erro ao atualizar.",
      };
    }
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">
        Editar perfil — {student.nome}
      </h1>
      <FormEditarAluno student={student} submit={submit} />
    </div>
  );
}
