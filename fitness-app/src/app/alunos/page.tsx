import Link from "next/link";
import { getStudents } from "@/app/actions/students";

export default async function AlunosPage() {
  const result = await getStudents();
  const error = result.error;
  const students = result.data ?? [];

  if (error) {
    const safeMsg =
      typeof error === "string" && !error.includes("<") && error.length < 500
        ? error
        : "Erro de conexão ou configuração do Supabase.";
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-amber-800">
        <p className="font-medium">Não foi possível carregar os alunos.</p>
        <p className="text-sm mt-1">{safeMsg}</p>
        <p className="text-sm mt-2">
          Verifique se o banco Supabase está configurado (variáveis de ambiente e
          schema executado).
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Alunos</h1>
        <Link
          href="/alunos/novo"
          className="rounded-lg bg-emerald-600 text-white px-4 py-2 font-medium hover:bg-emerald-700"
        >
          Novo aluno
        </Link>
      </div>

      {students.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
          <p>Nenhum aluno cadastrado.</p>
          <Link
            href="/alunos/novo"
            className="mt-4 inline-block text-emerald-600 font-medium hover:underline"
          >
            Cadastrar primeiro aluno
          </Link>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {students.map((s) => (
            <li key={s.id}>
              <Link
                href={`/alunos/${s.id}`}
                className="block bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-emerald-400 hover:shadow-md transition"
              >
                <h2 className="font-semibold text-slate-900">{s.nome}</h2>
                <p className="text-sm text-slate-500 mt-0.5">{s.email}</p>
                <p className="text-xs text-slate-400 mt-2">
                  Nascimento:{" "}
                  {new Date(s.data_nascimento).toLocaleDateString("pt-BR")}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
