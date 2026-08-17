/*
 * DADOS DE MENTIRA (mock.ts) — solução de referência
 * =================================================
 * Formato idêntico ao que a API devolve. No Módulo III este arquivo
 * simplesmente deixa de ser usado: quem passa a responder é o backend.
 *
 * Só o api.ts importa este arquivo. Nenhum componente o conhece.
 */

import type { Aluno, Disciplina, Matricula } from "./types";

export const alunosIniciais: Aluno[] = [
  { id: 1, nome: "Ana Souza", idade: 20, matricula: "2026001", media: 8.5 },
  { id: 2, nome: "Bruno Lima", idade: 17, matricula: "2026002", media: 5.4 },
  { id: 3, nome: "Carla Mendes", idade: 22, matricula: "2026003", media: 9.2 },
  { id: 4, nome: "Daniel Rocha", idade: 19, matricula: "2026004", media: 6.0 },
  { id: 5, nome: "Eduarda Alves", idade: 16, matricula: "2026005", media: 4.8 },
  { id: 6, nome: "Fábio Andrade", idade: 25, matricula: "2026006", media: 7.3 },
  { id: 7, nome: "Gabriela Nunes", idade: 18, matricula: "2026007", media: 5.9 },
  { id: 8, nome: "Henrique Dias", idade: 21, matricula: "2026008", media: 10 },
];

export const disciplinasIniciais: Disciplina[] = [
  { id: 1, nome: "Python", carga_horaria: 40 },
  { id: 2, nome: "Banco de Dados", carga_horaria: 60 },
  { id: 3, nome: "Front-end com React", carga_horaria: 80 },
  { id: 4, nome: "Lógica de Programação", carga_horaria: 30 },
  { id: 5, nome: "Git e Versionamento", carga_horaria: 20 },
];

/** Quem cursa o quê (o "muitos-para-muitos" do banco). */
export const matriculasIniciais: Matricula[] = [
  { aluno_id: 1, disciplina_id: 1 },
  { aluno_id: 1, disciplina_id: 3 },
  { aluno_id: 2, disciplina_id: 1 },
  { aluno_id: 3, disciplina_id: 2 },
  { aluno_id: 3, disciplina_id: 3 },
  { aluno_id: 4, disciplina_id: 4 },
];
