// Cabecalho.tsx — o topo do portal. Sem estado: só apresentação.
function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="cabecalho__marca">
        <span className="cabecalho__sigla">PGE</span>
        <div>
          <h1>Portal de Gestão Escolar</h1>
          <p className="cabecalho__sub">Secretaria acadêmica · 2026.1</p>
        </div>
      </div>
      <nav className="menu" aria-label="Seções do portal">
        <a href="#alunos">Alunos</a>
        <a href="#cadastro">Cadastro</a>
        <a href="#disciplinas">Disciplinas</a>
      </nav>
    </header>
  );
}

export default Cabecalho;
