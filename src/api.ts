/*
 * FRONTEIRA COM O BACKEND (api.ts) — solução de referência
 * =======================================================
 *
 * Todo dado que entra ou sai do app passa por aqui. Os componentes NÃO
 * conhecem o mock: eles chamam estas funções.
 *
 * NO MÓDULO III, cada corpo de função vira um fetch e as assinaturas ficam
 * exatamente as mesmas. Ex.: listarAlunos passaria a ser
 *
 *   const params = new URLSearchParams();
 *   if (filtros.q) params.set("q", filtros.q);
 *   const r = await fetch(`${BASE}/alunos?${params}`);
 *   if (!r.ok) throw new Error("Falha ao carregar alunos");
 *   return r.json();
 *
 * Repare que os `throw` de agora já ocupam o lugar dos status de erro da API
 * (409 duplicado, 404 não encontrado) — as telas não mudam.
 */

import type { Aluno, AlunoEntrada, Disciplina, FiltrosAluno } from "./types";
import { alunosIniciais, disciplinasIniciais, matriculasIniciais } from "./mock";

/**
 * O "banco de dados em memória": o papel que o PostgreSQL faz no backend.
 * Começa como uma CÓPIA do mock (o mock em si nunca é alterado) e é
 * substituído de forma imutável a cada escrita. Some ao recarregar a página —
 * é memória, não persistência.
 */
let banco: Aluno[] = [...alunosIniciais];

/** Simula a demora da rede, para os estados de "carregando" existirem. */
export function esperar(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// =========================== ALUNOS ===========================

/** `GET /alunos?q=&idade_minima=&media_minima=` — filtros combináveis. */
export async function listarAlunos(filtros: FiltrosAluno = {}): Promise<Aluno[]> {
  await esperar(400);
  const { q, idade_minima, media_minima } = filtros;

  return banco.filter((aluno) => {
    if (q && !aluno.nome.toLowerCase().includes(q.toLowerCase())) return false;
    if (idade_minima !== undefined && aluno.idade < idade_minima) return false;
    if (media_minima !== undefined && aluno.media < media_minima) return false;
    return true; // passou por todos os filtros ativos
  });
}

/** `GET /alunos/{id}` — 404 se não existir. */
export async function buscarAluno(id: number): Promise<Aluno> {
  await esperar(200);
  const aluno = banco.find((a) => a.id === id);
  if (!aluno) throw new Error("Aluno não encontrado"); // 404
  return aluno;
}

/** `POST /alunos` — 409 se a matrícula já existir. */
export async function criarAluno(dados: AlunoEntrada): Promise<Aluno> {
  await esperar(400);

  const matriculaEmUso = banco.some((a) => a.matricula === dados.matricula);
  if (matriculaEmUso) throw new Error("Já existe um aluno com essa matrícula"); // 409

  const id = Math.max(0, ...banco.map((a) => a.id)) + 1; // o banco geraria isso
  const novo: Aluno = { id, ...dados };
  banco = [...banco, novo]; // imutável
  return novo;
}

/** `DELETE /alunos/{id}` — 404 se não existir. */
export async function excluirAluno(id: number): Promise<void> {
  await esperar(300);
  if (!banco.some((a) => a.id === id)) throw new Error("Aluno não encontrado"); // 404
  banco = banco.filter((a) => a.id !== id); // imutável
}

// ========================= DISCIPLINAS =========================

/** `GET /disciplinas` */
export async function listarDisciplinas(): Promise<Disciplina[]> {
  await esperar(250);
  return disciplinasIniciais;
}

/** `GET /alunos/{id}/disciplinas` — o JOIN da API, aqui com filter + map. */
export async function disciplinasDoAluno(alunoId: number): Promise<Disciplina[]> {
  await esperar(200);
  const ids = matriculasIniciais
    .filter((m) => m.aluno_id === alunoId)
    .map((m) => m.disciplina_id);
  return disciplinasIniciais.filter((d) => ids.includes(d.id));
}
