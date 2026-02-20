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
  const [confirmStep, setConfirmStep] = useState<0 | 1>(0);

  const handleDelete = () => {
    if (confirmStep === 0) {
      setConfirmStep(1);
      return;
    }

    // Segunda confirmação - executa o delete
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

  const containerClass = "w-full sm:w-[280px] shrink-0";

  return (
    <div className={containerClass}>
      {confirmStep === 0 ? (
        <button
          onClick={handleDelete}
          className="w-full rounded-lg border border-red-300 px-4 py-2 text-red-700 hover:bg-red-50 transition-colors text-center text-sm sm:text-base"
          type="button"
        >
          Deletar cadastro
        </button>
      ) : (
        <div className="flex flex-col gap-2 p-4 bg-red-50 border border-red-200 rounded-lg w-full box-border">
          <p className="text-sm font-medium text-red-800 wrap-break-word">
            ⚠️ Tem certeza que deseja deletar o cadastro de <strong>{studentName}</strong>? Esta ação não pode ser desfeita.
          </p>
          <div className="flex gap-2 mt-2 flex-col sm:flex-row">
            <button
              onClick={handleDelete}
              disabled={isPending}
              className="w-full sm:flex-1 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
              type="button"
            >
              {isPending ? "Deletando..." : "Sim, deletar"}
            </button>
            <button
              onClick={handleCancel}
              disabled={isPending}
              className="w-full sm:flex-1 rounded-lg border border-red-300 px-4 py-2 text-sm text-red-700 hover:bg-red-100 disabled:opacity-50 transition-colors whitespace-nowrap"
              type="button"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
