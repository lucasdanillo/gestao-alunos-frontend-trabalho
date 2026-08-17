// App.tsx — o quadro geral: só COMPÕE a tela. Nenhum detalhe visual mora aqui,
// e nenhum estado: quem cuida disso é o Painel.
import Cabecalho from "./components/Cabecalho";
import Painel from "./components/Painel";

function App() {
  return (
    <div className="app">
      <Cabecalho />
      <Painel />
      <footer className="rodape">
        <p>Portal de Gestão Escolar — trabalho do Módulo II · Frontend com IA</p>
      </footer>
    </div>
  );
}

export default App;
