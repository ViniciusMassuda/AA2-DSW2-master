# TrilhaBR

Aplicativo web para descobrir trilhas e percursos de corrida e marcar saídas em grupo.

Projeto da disciplina **Desenvolvimento de Software para Web 2** (DC - UFSCar, 02/2026).

## Fase atual: AA2 — (React)

Migração da interface inicial da AA1 para uma aplicação React com Vite, mantendo o design system original e adicionando interatividade com estado (`useState`), props, componentização e navegação entre telas com transições animadas.

| Arquivo / Componente | Descrição |
|---|---|
| `index.html` | Ponto de entrada HTML da SPA (carrega a fonte Manrope e a `<div id="root">`) |
| `src/main.jsx` | Inicialização do React e definição das rotas (React Router) |
| `src/App.jsx` | Layout comum: cabeçalho, menu de abas, `<Outlet />` com a tela atual e rodapé |
| `src/paginas/Explorar.jsx` | Tela inicial: hero com busca em tempo real, filtros, grade de trilhas e banner de saídas |
| `src/paginas/Trilha.jsx` | Detalhes de uma trilha (`/trilhas/:id`) e as saídas marcadas nela |
| `src/paginas/Saidas.jsx` | Lista de saídas em grupo com filtros e botão de participar |
| `src/paginas/Criar.jsx` | Formulário para marcar uma saída (ainda sem backend: a saída criada vai para a lista via `state` da navegação) |
| `src/paginas/Perfil.jsx` | Perfil com números, próximas saídas e trilhas favoritas |
| `src/paginas/NaoEncontrada.jsx` | Página 404 |
| `src/componentes/TrailCard.jsx` | Card de trilha ou percurso (leva para os detalhes) |
| `src/componentes/CardSaida.jsx` | Card de saída em grupo |
| `src/componentes/LinkTransicao.jsx` | `<Link>` que navega com transição e define a direção do deslize |
| `src/transicao.js` | Lógica da direção das transições (avançar/voltar) |
| `src/dados/` | Dados de exemplo (mock) de trilhas e saídas, até termos o backend |
| `src/index.css` | Tailwind CSS v4, Basecoat CSS, tokens de cores e animações das transições |

## Navegação e transições entre telas

| Rota | Tela |
|---|---|
| `/` | Explorar |
| `/saidas` | Saídas |
| `/criar` | Criar saída (aceita `?trilha=ID` para já vir com a trilha escolhida) |
| `/perfil` | Perfil |
| `/trilhas/:id` | Detalhes da trilha |

As rotas usam o **React Router** (`createBrowserRouter`), e as transições usam a **View Transitions API** do navegador (`document.startViewTransition`), que o React Router chama quando um link tem `viewTransition`:

- **Troca de aba**: a tela atual sai deslizando e a nova entra pelo lado da aba escolhida (direita se a aba está à direita no menu, esquerda se está à esquerda). Cabeçalho e menu ficam parados e o marcador da aba ativa desliza até a aba nova.
- **Card → detalhes**: a foto do card cresce até virar a capa da página da trilha, e faz o caminho inverso ao voltar.
- **Botões voltar/avançar do navegador**: também animam, com a direção certa (comparando a posição no histórico).
- As animações ficam em `src/index.css` (pseudo-elementos `::view-transition-*`). Quem ativa "reduzir movimento" no sistema não vê animação, e navegadores sem suporte simplesmente trocam de tela sem animar.

## Design e Stack

- **React Router**: navegação entre telas sem recarregar a página, com layout compartilhado e restauração da rolagem.
- **React + Vite**: interface componentizada com JSX, passagem de dados via `props`, renderização de listas com `.filter()` e `.map()`, e gerenciamento de estado local (`useState`) para os filtros e a barra de busca.
- **Basecoat CSS + Tailwind CSS v4**: mantivemos o [Basecoat](https://basecoatui.com) e as variáveis de tema (`--primary`, `--ring`, `--radius`, `--brasa-*`, `--floresta-*`, `--terra-*`) configuradas em `src/index.css`, preservando os estilos de botões (`.btn`), cards (`.card`), selos (`.badge`) e avatares (`.avatar`).
- **Paleta e Ícones**: verde floresta (primária), laranja brasa (chamadas para ação) e areia (fundo), com fonte Manrope e ícones via `lucide-react`.
- **Fotos reais**: fotos de trilhas brasileiras do Wikimedia Commons em WebP (`public/img/`), com duas versões (720px e 1600px) servidas via `srcset`. Autores e licenças estão em [`public/img/CREDITOS.md`](public/img/CREDITOS.md).

## Responsividade

O estilo base continua focado no celular, acrescentando adaptações progressivas com os prefixos do Tailwind (`sm:`, `md:`, `lg:`) via media queries de `min-width`.

| Tela | Prefixo (media query) | O que muda |
|---|---|---|
| Celular | sem prefixo (base) | Menu fixo no rodapé; hero com o texto embaixo; filtros rolam na horizontal; grade em 1 coluna |
| Tablet | `sm:` / `md:` (`min-width: 40rem` / `48rem`) | Menu sobe para o cabeçalho; degradê do hero passa a ser lateral; cards em 2 colunas |
| Desktop | `lg:` (`min-width: 64rem`, 1024px) | Hero mais alto; filtros quebram em linha; cards em 3 colunas; botão de criar saída no topo |

## Como rodar

1. Instale as dependências (baixa React, React Router, Vite, Tailwind CSS v4, Basecoat e Lucide):
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3.  Acesse o endereço exibido no terminal

## Equipe

- Pedro Vinicius (831601)
- Lucas Crempe (828519)
- Vinicius Yuya Massuda (834426)
