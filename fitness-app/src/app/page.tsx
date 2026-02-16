import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="text-center py-12">
        <h1 className="text-3xl font-bold text-emerald-900 mb-2">
          Avaliação Física Completa
        </h1>
        <p className="text-slate-600 max-w-xl mx-auto">
          Gerencie perfis de alunos, avaliações físicas, dobras cutâneas e
          avaliação postural em um só lugar.
        </p>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card
          href="/alunos"
          title="Alunos"
          description="Cadastre e visualize todos os alunos com dados pessoais e histórico de avaliações."
        />
        <Card
          href="/alunos/novo"
          title="Novo aluno"
          description="Cadastre um novo perfil com nome, contato, data de nascimento e observações."
        />
        <Card
          href="/alunos"
          title="Avaliações"
          description="Acesse avaliação física, dobras cutâneas e postural pelo perfil de cada aluno."
        />
      </section>

      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800 mb-3">Funcionalidades</h2>
        <ul className="grid sm:grid-cols-2 gap-2 text-slate-600 list-disc list-inside">
          <li>Perfis individuais com dados pessoais</li>
          <li>Avaliação física: peso, altura, IMC, circunferências</li>
          <li>Dobras cutâneas: tríceps, subescapular, suprailíaca, etc.</li>
          <li>Cálculo de percentual de gordura e soma de dobras</li>
          <li>Avaliação postural (vistas anterior, posterior e lateral)</li>
          <li>Histórico de avaliações por aluno</li>
          <li>Dados salvos em banco de dados (Supabase)</li>
          <li>Deploy pronto para Vercel</li>
        </ul>
      </section>
    </div>
  );
}

function Card({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="block bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:border-emerald-400 hover:shadow-md transition"
    >
      <h2 className="text-lg font-semibold text-emerald-800 mb-2">{title}</h2>
      <p className="text-slate-600 text-sm">{description}</p>
    </Link>
  );
}
