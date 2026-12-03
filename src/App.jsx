import { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import { Mountain, Compass, Users, Plus, User } from 'lucide-react';
import LinkTransicao from './componentes/LinkTransicao';
import { registrarIndiceHistorico } from './transicao';
import './App.css';

const ABAS = [
  { caminho: '/', nome: 'Explorar', Icone: Compass },
  { caminho: '/saidas', nome: 'Saídas', Icone: Users },
  { caminho: '/criar', nome: 'Criar', Icone: Plus },
  { caminho: '/perfil', nome: 'Perfil', Icone: User },
];

// Layout comum a todas as telas. A tela atual aparece no <Outlet />.
export default function App() {
  const { pathname, key } = useLocation();
  useEffect(registrarIndiceHistorico, [key]);

  // os detalhes de uma trilha fazem parte da aba Explorar
  const abaAtual = pathname.startsWith('/trilhas/') ? '/' : pathname;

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
              <span>PV</span>
            </LinkTransicao>
          </div>
        </div>
      </header>

      <main className="conteudo pagina">
        <Outlet />
      </main>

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
