"use client";

import { useActionState } from "react";

type SubmitFn = (formData: FormData) => Promise<{ error?: string } | void>;

export function FormAvaliacaoFisica({ submit }: { submit: SubmitFn }) {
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
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Peso (kg) *
          </label>
          <input
            name="peso_kg"
            type="number"
            step="0.1"
            min="0"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Altura (cm) *
          </label>
          <input
            name="altura_cm"
            type="number"
            step="0.1"
            min="0"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Cintura (cm)
          </label>
          <input
            name="circunferencia_cintura_cm"
            type="number"
            step="0.1"
            min="0"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Quadril (cm)
          </label>
          <input
            name="circunferencia_quadril_cm"
            type="number"
            step="0.1"
            min="0"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Peito (cm)
          </label>
          <input
            name="circunferencia_peito_cm"
            type="number"
            step="0.1"
            min="0"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Observações
        </label>
        <textarea
          name="observacoes"
          rows={2}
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
