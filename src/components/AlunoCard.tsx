// AlunoCard.tsx — desenha UM aluno. Recebe tudo por props tipadas e não
// guarda estado: quem manda é o componente pai.
import type { Aluno } from "../types";

interface AlunoCardProps {
  aluno: Aluno;
  onExcluir: (id: number) => void;
}

function AlunoCard({ aluno, onExcluir }: AlunoCardProps) {
  const aprovado = aluno.media >= 6; // a regra do boletim

  return (
    <article className="card">
      <header className="card__topo">
        <h3 className="card__nome">{aluno.nome}</h3>
        {/* renderização condicional: a etiqueta muda de texto E de cor */}
        <span className={aprovado ? "etiqueta etiqueta--ok" : "etiqueta etiqueta--ruim"}>
          {aprovado ? "aprovado" : "reprovado"}
        </span>
      </header>

      <dl className="card__dados">
        <div>
          <dt>Matrícula</dt>
          <dd>{aluno.matricula}</dd>
        </div>
        <div>
          <dt>Idade</dt>
          <dd>{aluno.idade} anos</dd>
        </div>
        <div>
          <dt>Média</dt>
          <dd className="card__media">{aluno.media.toFixed(1)}</dd>
        </div>
      </dl>

      <footer className="card__acoes">
        <button
          type="button"
          className="botao botao--perigo"
          onClick={() => onExcluir(aluno.id)}
        >
          Excluir
        </button>
      </footer>
    </article>
  );
}

export default AlunoCard;
