# Guia de instalação — Módulo II (Frontend)

> **Para este trabalho**, o que você precisa é: **Parte 2** (VS Code) e
> **Parte 3** (Node.js e npm) — o projeto é React/Vite. A Parte 1 (navegador +
> DevTools) você já tem desde o Módulo 09, e o **Live Server da Parte 2 não é
> usado aqui** (quem serve a página é o `npm run dev`).


Este guia instala **tudo** que você vai precisar ao longo do Módulo II, do
começo (HTML puro) ao fim (React com TypeScript). Ele é dividido em partes: você
não precisa fazer tudo de uma vez.

| Parte | O que instala | A partir de qual aula é necessário |
|---|---|---|
| **1** | Navegador + DevTools | Módulo 09 (aula 1) |
| **2** | VS Code + extensões | Módulo 09 (aula 1) |
| **3** | Node.js + npm | Módulo 12 (React/Vite) |
| **4** | Verificação final | conforme for instalando |

> **Para começar (Módulo 09), faça apenas as Partes 1 e 2.** A Parte 3 (Node.js)
> só será usada quando chegarmos em React — mas já deixamos o passo a passo aqui
> para quando você precisar.

> **Onde instalar?** No Módulo I usamos o **WSL (Ubuntu no Windows)**. Para o
> frontend, você pode continuar no WSL **ou** usar o **Windows nativo** — os dois
> funcionam. Este guia mostra os dois caminhos onde há diferença. Escolha um e
> siga até o fim.

---

## Parte 1 — Navegador e DevTools

1. Instale (ou atualize) um navegador moderno: **Google Chrome**, **Microsoft
   Edge** ou **Mozilla Firefox**. Qualquer um serve.
2. Aprenda a abrir o **DevTools** (as "ferramentas do desenvolvedor"): com o
   navegador aberto, tecle **F12** (ou `Ctrl + Shift + I`). Vamos usar bastante a
   aba **Elements** (para inspecionar o HTML).

Pronto — só isso já basta para ver suas páginas.

---

## Parte 2 — VS Code e extensões

### 2.1. Instalar o VS Code

Se você já fez o Módulo I, provavelmente já tem. Caso contrário, baixe em
<https://code.visualstudio.com> e instale.

> **Usando WSL?** Instale o VS Code no **Windows** e adicione a extensão
> **"WSL"** (da Microsoft). Depois, no terminal do Ubuntu, você abre o projeto
> com `code .` — o VS Code conecta no Linux automaticamente.

### 2.2. Extensões (obrigatórias para esta aula)

No VS Code, abra a aba de extensões (`Ctrl + Shift + X`) e instale:

| Extensão | Para que serve |
|---|---|
| **Live Server** (Ritwick Dey) | Abre seu `.html` no navegador e **recarrega sozinho** ao salvar |
| **Prettier — Code formatter** | Formata o código automaticamente (indentação bonita) |

### 2.3. Extensões recomendadas (úteis a partir do React)

Deixe instaladas desde já, se quiser:

| Extensão | Para que serve |
|---|---|
| **ESLint** | Aponta erros e maus hábitos no JavaScript/TypeScript |
| **ES7+ React/Redux/React-Native snippets** | Atalhos para escrever componentes React |

### 2.4. Testar o Live Server

1. Abra a pasta do projeto no VS Code (`File → Open Folder`, ou `code .`).
2. Clique com o botão direito no `index.html` → **"Open with Live Server"**.
3. O navegador abre em um endereço tipo `http://127.0.0.1:5500`. Edite o HTML,
   salve (`Ctrl + S`) e veja a página recarregar sozinha. ✅

**Com isso você já pode fazer o Módulo 09 inteiro.** As partes abaixo ficam para
quando chegarmos em React.

---

## Parte 3 — Node.js e npm (a partir do Módulo 12)

O **Node.js** é o que permite rodar ferramentas de frontend (como o Vite) fora
do navegador. O **npm** vem junto com ele e serve para instalar bibliotecas.
Vamos usar a versão **LTS** (a mais estável).

### Caminho A — WSL / Ubuntu (recomendado se você fez o Módulo I no WSL)

Use o **nvm** (Node Version Manager), que instala o Node sem precisar de `sudo`
e facilita trocar de versão:

```bash
# 1. Instalar o nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

# 2. Fechar e reabrir o terminal (ou rodar a linha abaixo)
source ~/.bashrc

# 3. Instalar e ativar o Node LTS
nvm install --lts
nvm use --lts
```

### Caminho B — Windows nativo

1. Acesse <https://nodejs.org> e baixe o instalador **LTS** (o botão da
   esquerda).
2. Execute o instalador e avance com as opções padrão (aceite instalar as
   ferramentas necessárias, se perguntar).
3. Feche e reabra qualquer terminal aberto.

### Testar o Node e o npm

Em qualquer terminal:

```bash
node -v      # deve mostrar algo como v24.x.x
npm -v       # deve mostrar algo como 11.x.x
```

Se os dois responderem com um número de versão, está funcionando. ✅

### Criar um projeto React (só uma prévia — faremos isso na aula do Módulo 12)

Quando chegar a hora, o comando será:

```bash
npm create vite@latest meu-portal -- --template react-ts
cd meu-portal
npm install
npm run dev
```

O `npm run dev` sobe um servidor de desenvolvimento (parecido com o Live Server,
mas para React) num endereço tipo `http://localhost:5173`.

---

## Parte 4 — Verificação final (checklist)

Marque conforme for concluindo:

- [ ] O navegador abre e o **F12** mostra a aba **Elements**. *(Módulo 09)*
- [ ] O **VS Code** abre a pasta do projeto. *(Módulo 09)*
- [ ] O **Live Server** abre o `index.html` e recarrega ao salvar. *(Módulo 09)*
- [ ] `node -v` e `npm -v` respondem com versões. *(a partir do Módulo 12)*
- [ ] `npm run dev` sobe um projeto Vite. *(a partir do Módulo 12)*

---

## Problemas comuns

- **"Open with Live Server" não aparece no menu** → a extensão não foi
  instalada ou o VS Code precisa ser recarregado (`Ctrl + Shift + P` →
  "Reload Window").
- **Os acentos aparecem quebrados (Ã©, Ã§)** → falta `<meta charset="UTF-8">`
  no `<head>` do HTML (não é problema de instalação).
- **`node` não é reconhecido no Windows** → feche e reabra o terminal; se
  persistir, reinstale o Node marcando a opção de adicionar ao PATH.
- **`nvm: command not found` no WSL** → rode `source ~/.bashrc` ou reabra o
  terminal. Confirme que a instalação do nvm terminou sem erro.
- **VS Code não conecta no WSL** → instale a extensão **"WSL"** da Microsoft e
  abra o projeto pelo terminal do Ubuntu com `code .`.
