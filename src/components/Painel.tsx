// Painel.tsx — o CÉREBRO da tela: é aqui que moram o estado e os efeitos.
// Os outros componentes são "bobos" de propósito: recebem props e avisam
// eventos. Uma única fonte de verdade evita dois lugares discordando.
import { useEffect, useState } from "react";
import type { Aluno, AlunoEntrada, Disciplina, FiltrosAluno } from "../types";
import { criarAluno, excluirAluno, listarAlunos, listarDisciplinas } from "../api";
import Filtros from "./Filtros";
import type { FiltrosTexto } from "./Filtros";
import ListaAlunos from "./ListaAlunos";
import FormAluno from "./FormAluno";

const SEM_FILTROS: FiltrosTexto = { q: "", idade_minima: "", media_minima: "" };

/** Traduz o que o usuário digitou (texto) nos query params da API (números). */
function consultaDe(texto: FiltrosTexto): FiltrosAluno {
  return {
    q: texto.q.trim() === "" ? undefined : texto.q.trim(),
    idade_minima: texto.idade_minima === "" ? undefined : Number(texto.idade_minima),
    media_minima: texto.media_minima === "" ? undefined : Number(texto.media_minima),
  };
}

function Painel() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([]);
  const [filtros, setFiltros] = useState<FiltrosTexto>(SEM_FILTROS);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");

  // ------------------------------------------------------------------
  // EFEITO 1 — busca a lista: ao abrir a tela e a cada mudança de filtro.
  // Dependência [filtros]: é o equivalente de chamar
  // `GET /alunos?q=...&idade_minima=...` de novo no Módulo III (quem filtra
  // lá é o backend). Na primeira renderização ele também roda — por isso não
  // é preciso um efeito separado só para a carga inicial.
  // ------------------------------------------------------------------
  useEffect(() => {
    async function carregar() {
      try {
        setCarregando(true);
        setErro("");
        const lista = await listarAlunos(consultaDe(filtros));
        setAlunos(lista);
      } catch (e) {
        setErro(e instanceof Error ? e.message : "Não foi possível carregar os alunos.");
      } finally {
        setCarregando(false); // sai do "carregando" mesmo se deu erro
      }
    }

    carregar();
  }, [filtros]);

  // EFEITO 2 — as disciplinas não dependem de nada: dependência [] = uma vez só.
  useEffect(() => {
    listarDisciplinas()
      .then(setDisciplinas)
      .catch(() => setDisciplinas([]));
  }, []);

  // EFEITO 3 — sincroniza algo FORA do React (o título da aba) com o estado.
  useEffect(() => {
    document.title = `Portal — ${alunos.length} alunos`;
  }, [alunos]);

  // ------------------------------------------------------------------
  // Ações
  // ------------------------------------------------------------------
  function mudarFiltro(campo: keyof FiltrosTexto, valor: string) {
    setFiltros({ ...filtros, [campo]: valor }); // objeto novo => o efeito 1 roda
  }

  async function adicionar(dados: AlunoEntrada) {
    // Erros (matrícula duplicada) sobem para o FormAluno, que os mostra.
    const novo = await criarAluno(dados);

    // Atualização IMUTÁVEL: array novo, nunca alunos.push(...).
    setAlunos((atuais) => [...atuais, novo]);
    setAviso(`${novo.nome} foi cadastrado.`);
    setErro("");

    // Se havia filtro ativo, o aluno novo poderia "sumir" da tela sem
    // explicação. Limpar os filtros recarrega a lista completa (efeito 1).
    const temFiltro = filtros.q !== "" || filtros.idade_minima !== "" || filtros.media_minima !== "";
    if (temFiltro) setFiltros(SEM_FILTROS);
  }

  async function excluir(id: number) {
    try {
      await excluirAluno(id);
      setAlunos((atuais) => atuais.filter((a) => a.id !== id)); // imutável
      setAviso("Aluno excluído.");
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não foi possível excluir.");
    }
  }

  const temFiltroAtivo =
    filtros.q !== "" || filtros.idade_minima !== "" || filtros.media_minima !== "";

  return (
    <main className="conteudo">
      <section className="bloco" id="alunos">
        <div className="bloco__topo">
          <h2>Alunos</h2>
        </div>

        <Filtros
          valores={filtros}
          onMudar={mudarFiltro}
          onLimpar={() => setFiltros(SEM_FILTROS)}
          resultados={alunos.length}
          carregando={carregando}
        />

        {aviso !== "" && <p className="aviso aviso--ok">{aviso}</p>}
        {erro !== "" && (
          <p className="aviso aviso--erro" role="alert">
            {erro}
          </p>
        )}

        {/* os três estados de um carregamento: carregando, erro, pronto */}
        {carregando ? (
          <p className="aviso aviso--vazio">Carregando alunos...</p>
        ) : erro !== "" ? (
          <p className="aviso aviso--vazio">Não foi possível mostrar a lista.</p>
        ) : (
          <ListaAlunos
            alunos={alunos}
            onExcluir={excluir}
            mensagemVazia={
              temFiltroAtivo
                ? "Nenhum aluno encontrado com esses filtros."
                : "Nenhum aluno cadastrado ainda. Use o formulário ao lado."
            }
          />
        )}
      </section>

      <aside className="coluna">
        <section className="bloco" id="cadastro">
          <div className="bloco__topo">
            <h2>Novo aluno</h2>
          </div>
          <FormAluno onAdicionar={adicionar} />
        </section>

        <section className="bloco" id="disciplinas">
          <div className="bloco__topo">
            <h2>Disciplinas</h2>
          </div>
          <ul className="disciplinas">
            {disciplinas.map((d) => (
              <li key={d.id}>
                <span>{d.nome}</span>
                <span className="disciplinas__carga">{d.carga_horaria}h</span>
              </li>
            ))}
          </ul>
        </section>
      </aside>
    </main>
  );
}

export default Painel;
