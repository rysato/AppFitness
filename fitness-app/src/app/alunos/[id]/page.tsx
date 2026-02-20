import Link from "next/link";
import { notFound } from "next/navigation";
import { getStudentById } from "@/app/actions/students";
import {
  getPhysicalEvaluations,
  getSkinfoldEvaluations,
  getPosturalEvaluations,
} from "@/app/actions/evaluations";
import { DeletarAluno } from "./DeletarAluno";

export default async function AlunoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const studentResult = await getStudentById(id);
  if (studentResult.error || !studentResult.data) notFound();
  const student = studentResult.data;

  const [physicalRes, skinfoldRes, posturalRes] = await Promise.all([
    getPhysicalEvaluations(id),
    getSkinfoldEvaluations(id),
    getPosturalEvaluations(id),
  ]);
  const physical = physicalRes.data;
  const skinfold = skinfoldRes.data;
  const postural = posturalRes.data;
  const evaluationsError =
    physicalRes.error || skinfoldRes.error || posturalRes.error;

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("pt-BR");

  return (
    <div className="space-y-8">
      {evaluationsError && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-800 text-sm">
          {evaluationsError}
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{student.nome}</h1>
          <p className="text-slate-500">{student.email}</p>
          <p className="text-sm text-slate-400 mt-1">
            Nascimento: {formatDate(student.data_nascimento)} •{" "}
            {student.genero === "M"
              ? "Masculino"
              : student.genero === "F"
                ? "Feminino"
                : "Outro"}
          </p>
          {student.telefone && (
            <p className="text-sm text-slate-500">Tel: {student.telefone}</p>
          )}
          {student.endereco && (
            <p className="text-sm text-slate-500">{student.endereco}</p>
          )}
        </div>
        <div className="flex gap-2 flex-wrap">
          <Link
            href={`/alunos/${id}/editar`}
            className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50"
          >
            Editar perfil
          </Link>
          <DeletarAluno studentId={id} studentName={student.nome} />
        </div>
      </div>

      <section className="grid gap-6 md:grid-cols-3">
        <Card
          title="Avaliação física"
          count={physical.length}
          href={`/alunos/${id}/avaliacao-fisica`}
          newHref={`/alunos/${id}/avaliacao-fisica/nova`}
        />
        <Card
          title="Dobras cutâneas"
          count={skinfold.length}
          href={`/alunos/${id}/dobras`}
          newHref={`/alunos/${id}/dobras/nova`}
        />
        <Card
          title="Avaliação postural"
          count={postural.length}
          href={`/alunos/${id}/postural`}
          newHref={`/alunos/${id}/postural/nova`}
        />
      </section>

      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">
          Últimas avaliações
        </h2>
        <div className="space-y-4">
          {physical.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-slate-600">
                Física — {formatDate(physical[0].data_avaliacao)}
              </h3>
              <p className="text-sm text-slate-500">
                Peso {physical[0].peso_kg} kg, Altura {physical[0].altura_cm} cm,
                IMC {physical[0].imc}
              </p>
            </div>
          )}
          {skinfold.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-slate-600">
                Dobras — {formatDate(skinfold[0].data_avaliacao)}
              </h3>
              <p className="text-sm text-slate-500">
                Soma: {skinfold[0].soma_dobras ?? "—"} mm, % gordura:{" "}
                {skinfold[0].percentual_gordura ?? "—"}%
              </p>
            </div>
          )}
          {postural.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-slate-600">
                Postural — {formatDate(postural[0].data_avaliacao)}
              </h3>
              <p className="text-sm text-slate-500 line-clamp-2">
                {postural[0].observacoes || "Sem observações"}
              </p>
            </div>
          )}
          {physical.length === 0 &&
            skinfold.length === 0 &&
            postural.length === 0 && (
              <p className="text-slate-500 text-sm">
                Nenhuma avaliação registrada. Adicione pela seção acima.
              </p>
            )}
        </div>
      </section>
    </div>
  );
}

function Card({
  title,
  count,
  href,
  newHref,
}: {
  title: string;
  count: number;
  href: string;
  newHref: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <h2 className="font-semibold text-slate-900">{title}</h2>
      <p className="text-sm text-slate-500 mt-1">{count} registro(s)</p>
      <div className="mt-4 flex gap-2">
        <Link
          href={href}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
        >
          Ver histórico
        </Link>
        <Link
          href={newHref}
          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm text-white hover:bg-emerald-700"
        >
          Nova
        </Link>
      </div>
    </div>
  );
}
