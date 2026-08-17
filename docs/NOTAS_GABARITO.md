# Notas do gabarito (para o professor)

Documento da branch `gabarito`. **Não** existe no `main`.

## O que este gabarito é (e o que não é)

É **uma** solução possível, não *a* solução. No trabalho, o layout, os nomes
dos componentes e o tema são livres: entregas nota 10 podem ser visualmente
muito diferentes desta. Avalie pela **rubrica do `DESAFIOS.md`**, nunca pela
semelhança com este código.

O que **não** é livre, e é onde vale conferir com rigor:

1. **Os tipos batem com o contrato?** `matricula: string` e `carga_horaria`
   (não `cargaHoraria`). Errar isso quebra o Módulo III.
2. **Algum componente importa o `mock.ts`?** Se sim, a fronteira do `api.ts`
   foi furada — é o item "Coerência com o contrato" da rubrica.
3. **As funções do `api.ts` são `async` e têm a assinatura do futuro `fetch`?**
   Uma função síncrona que devolve array pronto passa a impressão de
   funcionar, mas não sobrevive à integração.

## Decisões deste gabarito

- **`useEffect` com `[filtros]` em vez de `[]`.** O `DESAFIOS.md` pede um
  efeito com `[]` no Desafio 1 e permite as duas abordagens no Desafio 2. Este
  gabarito usa `[filtros]`, que também roda na primeira renderização (logo,
  cobre a carga inicial) e é o que corresponde a chamar
  `GET /alunos?q=...` de novo no Módulo III. **As duas formas valem nota
  cheia.** Quem filtrar a lista já carregada no próprio componente também está
  correto.
- **Efeito com `[]`** aparece no carregamento das disciplinas, e o efeito com
  `[alunos]` no título da aba — os dois padrões estão demonstrados.
- **Filtros como texto no estado**, convertidos para número na hora de chamar a
  API (`consultaDe`). É o que evita o clássico `Number("") === 0`, que faria um
  campo vazio virar "idade mínima 0".
- **Cadastro com filtro ativo:** o gabarito adiciona o aluno *e* limpa os
  filtros, para o card novo não "desaparecer" sem explicação. O enunciado
  aceita qualquer decisão coerente, desde que não deixe o usuário no escuro.
- **`banco` em memória no `api.ts`:** é o papel do PostgreSQL. Os dados somem
  no F5 — isso é esperado (persistir com `localStorage` está nos bônus).
- **Bônus incluídos:** `listarDisciplinas` (com uma seção na lateral) e
  `disciplinasDoAluno` (o `JOIN` da API, feito com `filter` + `map`) — este
  último implementado no `api.ts` mas sem UI, de propósito, para não sugerir
  que o bônus é obrigatório.

## Erros que a turma provavelmente vai cometer

| Sintoma | Causa | Onde olhar |
|---|---|---|
| Página recarrega ao cadastrar e "não faz nada" | falta `evento.preventDefault()` | `onSubmit` |
| Requisição em loop infinito / tela piscando | `useEffect` sem array de dependências, ou com um objeto criado no corpo do componente | dependências do efeito |
| Aviso de `key` no console | `key={indice}` do `.map()`, ou `key` ausente | onde a lista é renderizada |
| Digita no campo e nada aparece | `value` sem `onChange` (input "travado") | o input |
| O card novo não aparece | `alunos.push(...)` em vez de `setAlunos([...alunos, novo])` | a ação de adicionar |
| Filtro de idade vazio esconde todo mundo | `Number("")` virou `0`... ou `if (filtros.idade_minima)` engoliu o valor `0` | conversão dos filtros |
| "Carregando..." para sempre | `setCarregando(false)` só no caminho felizes (falta `finally`) | `try/catch/finally` |
| Média aparece como `8.199999` | conta em ponto flutuante sem `toFixed(1)` | o card |

## Como rodar e conferir

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b + vite build (tem que passar)
```

Roteiro rápido de correção, clicando na tela do aluno:

1. Abrir: aparece "carregando" e depois a lista? Console limpo (F12)?
2. Buscar "AN" em maiúsculas: filtra ignorando o caixa?
3. Idade mínima 18 **+** média mínima 7 juntas: só quem satisfaz as duas?
4. Filtro que não casa com ninguém: aparece mensagem, não tela branca?
5. Cadastrar com a matrícula de alguém que já existe: mensagem de erro **na
   tela** e nada é adicionado?
6. Idade 200 / média 15 / nome vazio: o formulário barra?
7. Excluir todos: o estado vazio está tratado?
8. Título da aba muda a contagem ao cadastrar/excluir?
9. Estreitar até ~400px: o layout empilha e nada vaza?
10. `npm run build` passa? `git log` tem commits ao longo do caminho?
