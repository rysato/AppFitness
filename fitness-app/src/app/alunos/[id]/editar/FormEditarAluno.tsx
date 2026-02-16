"use client";

import { useActionState } from "react";
import type { Student } from "@/types/database";

type SubmitFn = (formData: FormData) => Promise<{ error?: string } | void>;

export function FormEditarAluno({
  student,
  submit,
}: {
  student: Student;
  submit: SubmitFn;
}) {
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
        <label
          htmlFor="nome"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Nome *
        </label>
        <input
          id="nome"
          name="nome"
          defaultValue={student.nome}
          required
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
        />
      </div>
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          E-mail *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          defaultValue={student.email}
          required
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="data_nascimento"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Data de nascimento *
          </label>
          <input
            id="data_nascimento"
            name="data_nascimento"
            type="date"
            defaultValue={student.data_nascimento}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
          />
        </div>
        <div>
          <label
            htmlFor="genero"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Gênero *
          </label>
          <select
            id="genero"
            name="genero"
            defaultValue={student.genero}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
          >
            <option value="M">Masculino</option>
            <option value="F">Feminino</option>
            <option value="outro">Outro</option>
          </select>
        </div>
      </div>
      <div>
        <label
          htmlFor="telefone"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Telefone
        </label>
        <input
          id="telefone"
          name="telefone"
          type="tel"
          defaultValue={student.telefone ?? ""}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
        />
      </div>
      <div>
        <label
          htmlFor="endereco"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Endereço
        </label>
        <input
          id="endereco"
          name="endereco"
          defaultValue={student.endereco ?? ""}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
        />
      </div>
      <div>
        <label
          htmlFor="observacoes"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Observações
        </label>
        <textarea
          id="observacoes"
          name="observacoes"
          rows={3}
          defaultValue={student.observacoes ?? ""}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900"
        />
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-emerald-600 text-white py-2 font-medium hover:bg-emerald-700 disabled:opacity-50"
      >
        {isPending ? "Salvando..." : "Salvar alterações"}
      </button>
    </form>
  );
}
