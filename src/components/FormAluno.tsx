// FormAluno.tsx — FORMULÁRIO CONTROLADO de cadastro.
// "Controlado" = cada campo tem seu valor no estado (useState), o input MOSTRA
// esse estado (value=) e o ATUALIZA a cada tecla (onChange). O React é a única
// fonte de verdade; o DOM só reflete.
import { useState } from "react";
import type { FormEvent } from "react";
import type { AlunoEntrada } from "../types";

interface FormAlunoProps {
  /** Pode falhar (ex.: matrícula duplicada) — por isso devolve Promise. */
  onAdicionar: (dados: AlunoEntrada) => Promise<void>;
}

/** Os campos vivem como texto (é o que o input entrega) e são convertidos no envio. */
const VAZIO = { nome: "", idade: "", matricula: "", media: "" };

function FormAluno({ onAdicionar }: FormAlunoProps) {
  const [campos, setCampos] = useState(VAZIO);
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  function mudar(campo: keyof typeof VAZIO, valor: string) {
    setCampos({ ...campos, [campo]: valor }); // imutável: objeto novo
  }

  /** As regras do contrato da API (o que lá seria um 422). */
  function validar(): string | null {
    const nome = campos.nome.trim();
    const idade = Number(campos.idade);
    const media = Number(campos.media);

    if (nome.length === 0) return "Informe o nome do aluno.";
    if (nome.length > 100) return "O nome deve ter no máximo 100 caracteres.";
    if (campos.matricula.trim() === "") return "Informe a matrícula.";
    if (campos.idade === "" || !Number.isInteger(idade) || idade < 0 || idade > 120)
      return "A idade deve ser um número inteiro entre 0 e 120.";
    if (campos.media === "" || Number.isNaN(media) || media < 0 || media > 10)
      return "A média deve ser um número entre 0 e 10.";
    return null;
  }

  async function enviar(evento: FormEvent) {
    evento.preventDefault(); // sem isso, a página recarrega e perde o estado

    const problema = validar();
    if (problema) {
      setErro(problema);
      return;
    }

    try {
      setEnviando(true);
      setErro("");
      await onAdicionar({
        nome: campos.nome.trim(),
        idade: Number(campos.idade),
        matricula: campos.matricula.trim(),
        media: Number(campos.media),
      });
      setCampos(VAZIO); // deu certo: limpa o formulário
    } catch (e) {
      // aqui cai o "409" do api.ts (matrícula duplicada)
      setErro(e instanceof Error ? e.message : "Não foi possível cadastrar.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <div className="formulario__linha">
        <div className="campo campo--cresce">
          <label htmlFor="nome">Nome</label>
          <input
            id="nome"
            type="text"
            value={campos.nome}
            onChange={(e) => mudar("nome", e.target.value)}
            placeholder="Ex.: Marina Costa"
          />
        </div>

        <div className="campo">
          <label htmlFor="matricula">Matrícula</label>
          <input
            id="matricula"
            type="text"
            value={campos.matricula}
            onChange={(e) => mudar("matricula", e.target.value)}
            placeholder="2026009"
          />
        </div>
      </div>

      <div className="formulario__linha">
        <div className="campo">
          <label htmlFor="idade">Idade</label>
          <input
            id="idade"
            type="number"
            min="0"
            max="120"
            value={campos.idade}
            onChange={(e) => mudar("idade", e.target.value)}
            placeholder="19"
          />
        </div>

        <div className="campo">
          <label htmlFor="media">Média (0 a 10)</label>
          <input
            id="media"
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={campos.media}
            onChange={(e) => mudar("media", e.target.value)}
            placeholder="7.5"
          />
        </div>
      </div>

      {/* a mensagem aparece NA INTERFACE, nunca em alert() */}
      {erro !== "" && (
        <p className="aviso aviso--erro" role="alert">
          {erro}
        </p>
      )}

      <button type="submit" className="botao botao--principal" disabled={enviando}>
        {enviando ? "Cadastrando..." : "Cadastrar aluno"}
      </button>
    </form>
  );
}

export default FormAluno;
