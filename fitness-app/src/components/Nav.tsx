"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Início" },
  { href: "/alunos", label: "Alunos" },
  { href: "/alunos/novo", label: "Novo aluno" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <header className="bg-emerald-800 text-white shadow-lg">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-6">
        <Link href="/" className="font-bold text-xl">
          App Fitness Emanuel
        </Link>
        <ul className="flex gap-4">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={
                  pathname === href
                    ? "underline underline-offset-4 font-medium"
                    : "hover:underline underline-offset-4"
                }
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
