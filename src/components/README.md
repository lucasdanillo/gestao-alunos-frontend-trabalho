# `src/components/` — a solução de referência

> No `main` (o que o aluno recebe) esta pasta está **vazia**. Aqui, na branch
> `gabarito`, ela tem *uma* solução possível.

| Arquivo | Responsabilidade | Estado? |
|---|---|---|
| `Cabecalho.tsx` | topo do portal (marca + navegação) | não |
| `Painel.tsx` | **o cérebro**: estados, os 3 `useEffect`, e as ações | **sim** |
| `Filtros.tsx` | os 3 controles de busca (controlados pelo Painel) | não |
| `ListaAlunos.tsx` | recebe `Aluno[]`, faz o `.map()` e trata o vazio | não |
| `AlunoCard.tsx` | desenha **um** aluno + condicional aprovado/reprovado | não |
| `FormAluno.tsx` | formulário **controlado** de cadastro | **sim** (os campos) |

O desenho é o padrão "um dono do estado, muitos apresentadores": só o `Painel`
e o `FormAluno` têm `useState`. Isso evita dois lugares discordando sobre qual
é a lista de alunos.

## Onde cada conceito do módulo aparece

| Conceito | Arquivo |
|---|---|
| Props tipadas por `interface` | todos os componentes |
| `useState` | `Painel` (lista, filtros, carregando, erro) e `FormAluno` (campos) |
| `useEffect` com `[]` | `Painel` (disciplinas) |
| `useEffect` com `[dep]` | `Painel` (`[filtros]` recarrega; `[alunos]` muda o título da aba) |
| `.map()` com `key` | `ListaAlunos`, e a lista de disciplinas no `Painel` |
| Renderização condicional | `AlunoCard` (etiqueta), `ListaAlunos` (vazio), `Painel` (carregando/erro) |
| Formulário controlado | `FormAluno` (`value` + `onChange` + `onSubmit`) |
| Atualização imutável | `Painel` (`[...atuais, novo]`, `.filter()`) |
