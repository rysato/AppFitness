"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteStudent } from "@/app/actions/students";

interface DeletarAlunoProps {
  studentId: string;
  studentName: string;
}

export function DeletarAluno({ studentId, studentName }: DeletarAlunoProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [confirmStep, setConfirmStep] = useState<0 | 1 | 2>(0);

  const handleDelete = () => {
    if (confirmStep === 0) {
      setConfirmStep(1);
      return;
    }

    if (confirmStep === 1) {
      setConfirmStep(2);
      return;
    }

    // Terceiro clique - confirmação final
    startTransition(async () => {
      const result = await deleteStudent(studentId);
      if (result.error) {
        alert(`Erro ao deletar: ${result.error}`);
        setConfirmStep(0);
        return;
      }
      router.push("/alunos");
      router.refresh();
    });
  };

  const handleCancel = () => {
    setConfirmStep(0);
  };

  if (confirmStep === 0) {
    return (
      <button
        onClick={handleDelete}
        className="rounded-lg border border-red-300 px-4 py-2 text-red-700 hover:bg-red-50 transition-colors"
        type="button"
      >
        Deletar cadastro
      </button>
    );
  }

  if (confirmStep === 1) {
    return (
      <div className="flex flex-col gap-2 p-4 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-sm font-medium text-red-800">
          ⚠️ Atenção! Esta ação não pode ser desfeita.
        </p>
        <p className="text-sm text-red-700">
          Tem certeza que deseja deletar o cadastro de <strong>{studentName}</strong>?
        </p>
        <div className="flex gap-2 mt-2">
          <button
            onClick={handleDelete}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 transition-colors"
            type="button"
          >
            Sim, deletar
          </button>
          <button
            onClick={handleCancel}
            className="rounded-lg border border-red-300 px-4 py-2 text-sm text-red-700 hover:bg-red-100 transition-colors"
            type="button"
          >
            Cancelar
          </button>
        </div>
      </div>
    );
  }

  // confirmStep === 2 - Segunda confirmação
  return (
    <div className="flex flex-col gap-2 p-4 bg-red-100 border-2 border-red-400 rounded-lg">
      <p className="text-sm font-bold text-red-900">
        🚨 CONFIRMAÇÃO FINAL 🚨
      </p>
      <p className="text-sm text-red-800">
        Você está prestes a deletar permanentemente o cadastro de <strong>{studentName}</strong>.
      </p>
      <p className="text-sm text-red-700">
        Todos os dados e avaliações serão perdidos. Esta ação é irreversível!
      </p>
      <div className="flex gap-2 mt-2">
        <button
          onClick={handleDelete}
          disabled={isPending}
          className="rounded-lg bg-red-700 px-4 py-2 text-sm text-white hover:bg-red-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          type="button"
        >
          {isPending ? "Deletando..." : "CONFIRMAR DELETAR"}
        </button>
        <button
          onClick={handleCancel}
          disabled={isPending}
          className="rounded-lg border border-red-400 px-4 py-2 text-sm text-red-800 hover:bg-red-200 disabled:opacity-50 transition-colors"
          type="button"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
