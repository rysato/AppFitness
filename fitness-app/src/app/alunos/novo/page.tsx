import { redirect } from "next/navigation";
import { createStudent } from "@/app/actions/students";
import { FormNovoAluno } from "./FormNovoAluno";

export default function NovoAlunoPage() {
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
      const student = await createStudent({
        nome,
        email,
        data_nascimento,
        genero,
        telefone,
        endereco,
        observacoes,
      });
      redirect(`/alunos/${student.id}`);
    } catch (e) {
      return {
        error: e instanceof Error ? e.message : "Erro ao cadastrar aluno.",
      };
    }
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">
        Novo aluno
      </h1>
      <FormNovoAluno submit={submit} />
    </div>
  );
}
