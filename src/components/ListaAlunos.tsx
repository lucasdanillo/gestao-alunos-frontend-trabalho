// ListaAlunos.tsx — recebe a lista pronta e a transforma em cards.
// Não filtra, não carrega, não decide nada: só desenha (inclusive o vazio).
import type { Aluno } from "../types";
import AlunoCard from "./AlunoCard";

interface ListaAlunosProps {
  alunos: Aluno[];
  mensagemVazia: string;
  onExcluir: (id: number) => void;
}

function ListaAlunos({ alunos, mensagemVazia, onExcluir }: ListaAlunosProps) {
  // renderização condicional: nunca deixe a tela em branco
  if (alunos.length === 0) {
    return <p className="aviso aviso--vazio">{mensagemVazia}</p>;
  }

  return (
    <div className="cards">
      {alunos.map((aluno) => (
        // key única e estável = o id do banco (nunca o índice do array)
        <AlunoCard key={aluno.id} aluno={aluno} onExcluir={onExcluir} />
      ))}
    </div>
  );
}

export default ListaAlunos;
