import Link from "next/link";
import { notFound } from "next/navigation";
import { getStudentById } from "@/app/actions/students";
import { getPhysicalEvaluations } from "@/app/actions/evaluations";

export default async function AvaliacaoFisicaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const studentResult = await getStudentById(id);
  if (studentResult.error || !studentResult.data) notFound();
  const student = studentResult.data;
  const listRes = await getPhysicalEvaluations(id);
  const list = listRes.data ?? [];
  const listError = listRes.error;
  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("pt-BR");

  return (
    <div className="space-y-6">
      {listError && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-800 text-sm">
          {listError}
        </div>
      )}
      <div className="flex items-center justify-between">
        <div>
          <Link
            href={`/alunos/${id}`}
            className="text-sm text-emerald-600 hover:underline"
          >
            ← {student.nome}
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">
            Avaliação física
          </h1>
        </div>
        <Link
          href={`/alunos/${id}/avaliacao-fisica/nova`}
          className="rounded-lg bg-emerald-600 text-white px-4 py-2 font-medium hover:bg-emerald-700"
        >
          Nova avaliação
        </Link>
      </div>

      {list.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
          Nenhuma avaliação física registrada.
          <Link
            href={`/alunos/${id}/avaliacao-fisica/nova`}
            className="mt-4 block text-emerald-600 font-medium hover:underline"
          >
            Registrar primeira avaliação
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {list.map((e) => (
            <li
              key={e.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
            >
              <p className="font-medium text-slate-800">
                {formatDate(e.data_avaliacao)}
              </p>
              <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm text-slate-600">
                <span>Peso: {e.peso_kg} kg</span>
                <span>Altura: {e.altura_cm} cm</span>
                <span>IMC: {e.imc}</span>
                {e.rcq != null && <span>RCQ: {e.rcq}</span>}
              </div>
              {e.circunferencia_cintura_cm != null && (
                <p className="text-sm text-slate-500 mt-1">
                  Cintura {e.circunferencia_cintura_cm} cm
                  {e.circunferencia_quadril_cm != null &&
                    ` • Quadril ${e.circunferencia_quadril_cm} cm`}
                </p>
              )}
              {e.observacoes && (
                <p className="text-sm text-slate-500 mt-2">{e.observacoes}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
