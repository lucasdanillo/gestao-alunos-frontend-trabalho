/*
 * TIPOS (types.ts) — solução de referência
 * =======================================
 * Espelho fiel do JSON da API do Módulo I (docs/CONTRATO_API.md).
 * Campos em snake_case, como vêm do Python.
 */

export interface Aluno {
  id: number;
  nome: string;
  idade: number;
  matricula: string; // é TEXTO: "2026001" é um código, não uma quantidade
  media: number;
}

/** O que o formulário envia para criar um aluno: tudo, menos o id. */
export type AlunoEntrada = Omit<Aluno, "id">;

export interface Disciplina {
  id: number;
  nome: string;
  carga_horaria: number; // com underline, como no JSON da API
}

/** A tabela de junção do banco: liga aluno e disciplina por ids. */
export interface Matricula {
  aluno_id: number;
  disciplina_id: number;
}

/** Espelha os query params de `GET /alunos?q=&idade_minima=&media_minima=`. */
export interface FiltrosAluno {
  q?: string;
  idade_minima?: number;
  media_minima?: number;
}
