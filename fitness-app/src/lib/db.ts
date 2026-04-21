import { neon } from "@neondatabase/serverless";

type SqlTag = (
  strings: TemplateStringsArray,
  ...params: unknown[]
) => Promise<Record<string, unknown>[]>;

let sqlInstance: SqlTag | null = null;

export function getSql(): SqlTag {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL não está definida no ambiente.");
  }
  if (!sqlInstance) {
    const raw = neon(url);
    sqlInstance = async (strings, ...params) => {
      const result = await raw(strings, ...params);
      if (!Array.isArray(result)) {
        throw new Error("Resposta inesperada do banco.");
      }
      return result as Record<string, unknown>[];
    };
  }
  return sqlInstance;
}
