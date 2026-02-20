import Link from "next/link";
import { notFound } from "next/navigation";
import { getStudentById } from "@/app/actions/students";
import { getSkinfoldEvaluations } from "@/app/actions/evaluations";

export default async function DobrasPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const studentResult = await getStudentById(id);
  if (studentResult.error || !studentResult.data) notFound();
  const student = studentResult.data;
  const listRes = await getSkinfoldEvaluations(id);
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
            Dobras cutâneas
          </h1>
        </div>
        <Link
          href={`/alunos/${id}/dobras/nova`}
          className="rounded-lg bg-emerald-600 text-white px-4 py-2 font-medium hover:bg-emerald-700"
        >
          Nova avaliação
        </Link>
      </div>

      {list.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
          Nenhuma avaliação de dobras cutâneas.
          <Link
            href={`/alunos/${id}/dobras/nova`}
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
              <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-600">
                {e.triceps_mm != null && (
                  <span>Tríceps: {e.triceps_mm} mm</span>
                )}
                {e.subescapular_mm != null && (
                  <span>Subescapular: {e.subescapular_mm} mm</span>
                )}
                {e.suprailiaca_mm != null && (
                  <span>Suprailíaca: {e.suprailiaca_mm} mm</span>
                )}
                {e.abdominal_mm != null && (
                  <span>Abdominal: {e.abdominal_mm} mm</span>
                )}
                {e.coxa_mm != null && <span>Coxa: {e.coxa_mm} mm</span>}
                {e.peitoral_mm != null && (
                  <span>Peitoral: {e.peitoral_mm} mm</span>
                )}
                {e.axilar_media_mm != null && (
                  <span>Axilar: {e.axilar_media_mm} mm</span>
                )}
              </div>
              <div className="mt-2 text-sm font-medium text-slate-700">
                Soma: {e.soma_dobras ?? "—"} mm
                {e.percentual_gordura != null &&
                  ` • % gordura: ${e.percentual_gordura}%`}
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
