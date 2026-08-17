// Filtros.tsx — os controles de busca. Componente CONTROLADO pelo pai:
// ele não guarda estado próprio, só mostra os valores recebidos e avisa
// as mudanças. Assim existe uma única fonte de verdade (no Painel).

/** Os filtros como o usuário digita: texto puro, ainda não convertido. */
export interface FiltrosTexto {
  q: string;
  idade_minima: string;
  media_minima: string;
}

interface FiltrosProps {
  valores: FiltrosTexto;
  onMudar: (campo: keyof FiltrosTexto, valor: string) => void;
  onLimpar: () => void;
  resultados: number;
  carregando: boolean;
}

function Filtros({ valores, onMudar, onLimpar, resultados, carregando }: FiltrosProps) {
  const algumAtivo = valores.q !== "" || valores.idade_minima !== "" || valores.media_minima !== "";

  return (
    <section className="filtros" aria-label="Filtros da listagem">
      <div className="filtros__campos">
        <div className="campo campo--cresce">
          <label htmlFor="filtro-q">Buscar por nome</label>
          <input
            id="filtro-q"
            type="search"
            placeholder="Ex.: ana"
            value={valores.q}
            onChange={(e) => onMudar("q", e.target.value)}
          />
        </div>

        <div className="campo">
          <label htmlFor="filtro-idade">Idade mínima</label>
          <input
            id="filtro-idade"
            type="number"
            min="0"
            max="120"
            placeholder="18"
            value={valores.idade_minima}
            onChange={(e) => onMudar("idade_minima", e.target.value)}
          />
        </div>

        <div className="campo">
          <label htmlFor="filtro-media">Média mínima</label>
          <input
            id="filtro-media"
            type="number"
            min="0"
            max="10"
            step="0.1"
            placeholder="7"
            value={valores.media_minima}
            onChange={(e) => onMudar("media_minima", e.target.value)}
          />
        </div>

        <button
          type="button"
          className="botao botao--neutro"
          onClick={onLimpar}
          disabled={!algumAtivo}
        >
          Limpar
        </button>
      </div>

      <p className="filtros__contagem" aria-live="polite">
        {carregando
          ? "Buscando..."
          : `${resultados} ${resultados === 1 ? "aluno encontrado" : "alunos encontrados"}`}
      </p>
    </section>
  );
}

export default Filtros;
