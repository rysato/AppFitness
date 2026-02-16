"use client";

import { useActionState } from "react";

type SubmitFn = (formData: FormData) => Promise<{ error?: string } | void>;

const FIELDS = [
  { name: "vista_anterior", label: "Vista anterior" },
  { name: "vista_posterior", label: "Vista posterior" },
  { name: "vista_lateral_direita", label: "Vista lateral direita" },
  { name: "vista_lateral_esquerda", label: "Vista lateral esquerda" },
  { name: "ombros", label: "Ombros" },
  { name: "coluna", label: "Coluna" },
  { name: "quadril", label: "Quadril" },
  { name: "joelhos", label: "Joelhos" },
  { name: "pes", label: "Pés" },
] as const;

export function FormPostural({ submit }: { submit: SubmitFn }) {
  const [state, formAction, isPending] = useActionState(
    async (_: unknown, formData: FormData) => {
      return (await submit(formData)) ?? undefined;
    },
    null as { error?: string } | null
  );

  return (
    <form
      action={formAction}
      className="space-y-4 bg-white rounded-xl border border-slate-200 p-6 shadow-sm"
    >
      {state?.error && (
        <p className="text-sm text-red-600 bg-red-50 p-2 rounded">
          {state.error}
        </p>
      )}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Data da avaliação *
        </label>
        <input
          name="data_avaliacao"
          type="date"
          required
          defaultValue={new Date().toISOString().slice(0, 10)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
        />
      </div>
      <p className="text-sm text-slate-600">
        Descreva os achados de cada vista/segmento (ex.: alinhamento, desvios,
        assimetrias).
      </p>
      {FIELDS.map(({ name, label }) => (
        <div key={name}>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            {label}
          </label>
          <input
            name={name}
            type="text"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
            placeholder="Ex.: alinhado, ombro direito elevado..."
          />
        </div>
      ))}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Observações gerais
        </label>
        <textarea
          name="observacoes"
          rows={3}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
        />
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-emerald-600 text-white py-2 font-medium hover:bg-emerald-700 disabled:opacity-50"
      >
        {isPending ? "Salvando..." : "Salvar avaliação"}
      </button>
    </form>
  );
}
