import Link from "next/link";
import { notFound } from "next/navigation";
import { getStudentById } from "@/app/actions/students";
import { getPosturalEvaluations } from "@/app/actions/evaluations";

export default async function PosturalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const studentResult = await getStudentById(id);
  if (studentResult.error || !studentResult.data) notFound();
  const student = studentResult.data;
  const listRes = await getPosturalEvaluations(id);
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
            Avaliação postural
          </h1>
        </div>
        <Link
          href={`/alunos/${id}/postural/nova`}
          className="rounded-lg bg-emerald-600 text-white px-4 py-2 font-medium hover:bg-emerald-700"
        >
          Nova avaliação
        </Link>
      </div>

      {list.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
          Nenhuma avaliação postural registrada.
          <Link
            href={`/alunos/${id}/postural/nova`}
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
              <div className="mt-2 grid gap-1 text-sm text-slate-600">
                {e.vista_anterior && (
                  <p>
                    <strong>Vista anterior:</strong> {e.vista_anterior}
                  </p>
                )}
                {e.vista_posterior && (
                  <p>
                    <strong>Vista posterior:</strong> {e.vista_posterior}
                  </p>
                )}
                {e.ombros && (
                  <p>
                    <strong>Ombros:</strong> {e.ombros}
                  </p>
                )}
                {e.coluna && (
                  <p>
                    <strong>Coluna:</strong> {e.coluna}
                  </p>
                )}
                {e.quadril && (
                  <p>
                    <strong>Quadril:</strong> {e.quadril}
                  </p>
                )}
                {e.joelhos && (
                  <p>
                    <strong>Joelhos:</strong> {e.joelhos}
                  </p>
                )}
                {e.pes && (
                  <p>
                    <strong>Pés:</strong> {e.pes}
                  </p>
                )}
              </div>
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
