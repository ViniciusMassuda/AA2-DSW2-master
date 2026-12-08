import { useEffect, useState } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import { Mountain, Compass, Users, Plus, User, LoaderCircle, CloudOff } from 'lucide-react';
import LinkTransicao from './componentes/LinkTransicao';
import { registrarIndiceHistorico } from './transicao';
import { listarTrilhas, listarSaidas } from './api';
import { CENTRO_DE_SAO_CARLOS } from './localizacao';
import { EU } from './dados';
import './App.css';

const ABAS = [
  { caminho: '/', nome: 'Explorar', Icone: Compass },
  { caminho: '/saidas', nome: 'Saídas', Icone: Users },
  { caminho: '/criar', nome: 'Criar', Icone: Plus },
  { caminho: '/perfil', nome: 'Perfil', Icone: User },
];

const CHAVE_FAVORITAS = 'trilhabr:favoritas';

// Layout comum a todas as telas. A tela atual aparece no <Outlet />.
// O App também guarda os dados que várias telas usam (trilhas, saídas,
// favoritas e posição) e os entrega para elas pelo `context` do <Outlet />.
export default function App() {
  const { pathname, key } = useLocation();
  useEffect(registrarIndiceHistorico, [key]);

  // os detalhes de uma trilha fazem parte da aba Explorar
  const abaAtual = pathname.startsWith('/trilhas/') ? '/' : pathname;

  // --- Dados do backend (R5) ---
  const [trilhas, setTrilhas] = useState([]);
  const [saidas, setSaidas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [tentativa, setTentativa] = useState(0);

  // Roda depois da primeira renderização e de novo a cada "Tentar de novo"
  // (quando `tentativa` muda). Busca trilhas e saídas ao mesmo tempo.
  useEffect(() => {
    let ignorar = false; // vira true se o efeito for desfeito antes da resposta chegar

    Promise.all([listarTrilhas(), listarSaidas()])
      .then(([trilhasDoServidor, saidasDoServidor]) => {
        if (ignorar) return;
        setTrilhas(trilhasDoServidor);
        setSaidas(saidasDoServidor);
      })
      .catch((falha) => {
        if (!ignorar) setErro(falha.message);
      })
      .finally(() => {
        if (!ignorar) setCarregando(false);
      });

    // função de limpeza: o React chama antes de rodar o efeito de novo
    return () => {
      ignorar = true;
    };
  }, [tentativa]);

  function tentarDeNovo() {
    setErro(null);
    setCarregando(true);
    setTentativa((anterior) => anterior + 1);
  }

  function buscarTrilha(id) {
    return trilhas.find((trilha) => trilha.id === Number(id));
  }

  function adicionarSaida(novaSaida) {
    setSaidas((anteriores) => [novaSaida, ...anteriores]);
  }

  function atualizarSaida(saidaAtualizada) {
    setSaidas((anteriores) =>
      anteriores.map((saida) => (saida.id === saidaAtualizada.id ? saidaAtualizada : saida)),
    );
  }

  // --- Favoritas, salvas no localStorage (R6) ---
  // A função passada para o useState só roda na primeira renderização
  const [favoritas, setFavoritas] = useState(
    () => JSON.parse(localStorage.getItem(CHAVE_FAVORITAS)) ?? [3, 1, 6],
  );

  // toda vez que `favoritas` mudar, salva no navegador
  useEffect(() => {
    localStorage.setItem(CHAVE_FAVORITAS, JSON.stringify(favoritas));
  }, [favoritas]);

  function alternarFavorita(id) {
    setFavoritas((anteriores) =>
      anteriores.includes(id) ? anteriores.filter((outro) => outro !== id) : [...anteriores, id],
    );
  }

  // --- Posição usada para calcular a distância até as trilhas (R6) ---
  const [posicao, setPosicao] = useState(CENTRO_DE_SAO_CARLOS);

  const dados = {
    trilhas,
    saidas,
    buscarTrilha,
    adicionarSaida,
    atualizarSaida,
    favoritas,
    alternarFavorita,
    posicao,
    setPosicao,
  };

  let conteudo;
  if (carregando) {
    conteudo = (
      <div className="estado-tela" role="status">
        <LoaderCircle size={32} className="girando" />
        <p>Carregando trilhas e saídas...</p>
      </div>
    );
  } else if (erro) {
    conteudo = (
      <div className="estado-tela" role="alert">
        <CloudOff size={32} />
        <h1 className="titulo-pagina">Sem conexão com o servidor</h1>
        <p>{erro}</p>
        <button type="button" className="btn" onClick={tentarDeNovo}>
          Tentar de novo
        </button>
      </div>
    );
  } else {
    conteudo = <Outlet context={dados} />;
  }

  return (
    <div className="app">
      <header className="cabecalho">
        <div className="conteudo">
          <LinkTransicao to="/" className="logo">
            <span className="logo-icone">
              <Mountain size={20} />
            </span>
            <span className="marca">
              Trilha<span>BR</span>
            </span>
          </LinkTransicao>

          <nav className="menu" aria-label="Navegação principal">
            {ABAS.map(({ caminho, nome, Icone }) => {
              const ativa = abaAtual === caminho;

              return (
                <LinkTransicao key={caminho} to={caminho} aria-current={ativa ? 'page' : undefined}>
                  {ativa && <span className="menu-marcador" />}
                  <Icone />
                  {nome}
                </LinkTransicao>
              );
            })}
          </nav>

          <div className="cabecalho-acoes">
            <LinkTransicao to="/criar" className="btn btn-destaque">
              <Plus size={16} />
              Criar saída
            </LinkTransicao>
            <LinkTransicao to="/perfil" className="avatar" data-size="lg" aria-label="Meu perfil">
              <span>{EU.sigla}</span>
            </LinkTransicao>
          </div>
        </div>
      </header>

      <main className="conteudo pagina">{conteudo}</main>

      <footer className="rodape">
        <div className="conteudo">
          <p>
            <strong className="marca">
              Trilha<span>BR</span>
            </strong>{' '}
            · Pedro Vinicius, Lucas Crempe e Vinicius Massuda · DSW2, DC-UFSCar
          </p>
          <p>
            Fotos: Wikimedia Commons (<a href="/img/CREDITOS.md">créditos</a>)
          </p>
        </div>
      </footer>

      <ScrollRestoration />
    </div>
  );
}
