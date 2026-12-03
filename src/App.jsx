import { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import { Mountain, Compass, Users, Plus, User } from 'lucide-react';
import LinkTransicao from './componentes/LinkTransicao';
import { registrarIndiceHistorico } from './transicao';

// Abas do menu principal (a ordem define a direção do deslize, ver transicao.js)
const ABAS = [
  { to: '/', rotulo: 'Explorar', Icone: Compass },
  { to: '/saidas', rotulo: 'Saídas', Icone: Users },
  { to: '/criar', rotulo: 'Criar', Icone: Plus },
  { to: '/perfil', rotulo: 'Perfil', Icone: User },
];

// Layout comum a todas as telas: cabeçalho, menu, rodapé.
// Cada tela é renderizada no <Outlet />, dentro do <main>.
export default function App() {
  const { pathname, key } = useLocation();
  useEffect(registrarIndiceHistorico, [key]);

  // Os detalhes de uma trilha (/trilhas/3) continuam dentro da aba Explorar
  const abaAtual = pathname.startsWith('/trilhas/') ? '/' : pathname;

  return (
    <div className="min-h-dvh bg-background pb-[calc(4.25rem+env(safe-area-inset-bottom))] md:pb-0 font-sans text-foreground antialiased">
      <header className="[view-transition-name:cabecalho] sticky top-0 z-20 border-b border-border bg-background md:bg-background/85 md:backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 lg:px-6">
          <LinkTransicao to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Mountain className="size-5" aria-hidden="true" />
            </span>
            <span>
              Trilha<span className="text-brasa-600">BR</span>
            </span>
          </LinkTransicao>

          <nav
            className="[view-transition-name:menu] fixed inset-x-0 bottom-0 z-30 flex border-t border-border bg-card pb-[env(safe-area-inset-bottom)] md:static md:border-0 md:bg-transparent md:pb-0 md:items-center md:gap-1"
            aria-label="Navegação principal"
          >
            {ABAS.map(({ to, rotulo, Icone }) => {
              const ativa = abaAtual === to;
              return (
                <LinkTransicao
                  key={to}
                  to={to}
                  aria-current={ativa ? 'page' : undefined}
                  className="relative isolate flex flex-1 flex-col items-center gap-1 py-2 text-[0.6875rem] font-semibold text-muted-foreground transition-colors aria-[current=page]:text-primary md:flex-none md:flex-row md:gap-2 md:rounded-lg md:px-3 md:text-sm md:hover:bg-muted [&>svg]:size-5 md:[&>svg]:size-4"
                >
                  {ativa && (
                    // Marcador da aba ativa. Tem nome próprio na transição,
                    // então desliza de uma aba para a outra ao trocar de tela.
                    <span
                      aria-hidden="true"
                      className="[view-transition-name:aba-ativa] absolute top-0 left-1/2 -z-10 h-0.5 w-10 -translate-x-1/2 rounded-full bg-primary md:inset-0 md:h-auto md:w-auto md:translate-x-0 md:rounded-lg md:bg-secondary"
                    />
                  )}
                  <Icone className="size-4 flex-none" aria-hidden="true" />
                  {rotulo}
                </LinkTransicao>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <LinkTransicao
              to="/criar"
              className="btn hidden lg:inline-flex bg-brasa-600 shadow-sm hover:bg-brasa-700"
            >
              <Plus className="size-4 flex-none" aria-hidden="true" />
              Criar saída
            </LinkTransicao>
            <LinkTransicao to="/perfil" className="avatar" data-size="lg" aria-label="Meu perfil">
              <span className="bg-terra-700! font-bold text-white!">PV</span>
            </LinkTransicao>
          </div>
        </div>
      </header>

      <main className="[view-transition-name:pagina] mx-auto max-w-6xl px-4 pt-4 lg:px-6 lg:pt-6">
        <Outlet />
      </main>

      <footer className="mt-16 border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-6">
          <p>
            <strong className="text-foreground">
              Trilha<span className="text-brasa-600">BR</span>
            </strong>{' '}
            · Pedro Vinicius, Lucas Crempe e Vinicius Massuda · DSW2, DC-UFSCar
          </p>
          <p>
            Fotos: Wikimedia Commons (
            <a href="/img/CREDITOS.md" className="underline underline-offset-4 hover:text-foreground">
              créditos
            </a>
            )
          </p>
        </div>
      </footer>

      {/* Volta ao topo ao trocar de tela (e restaura a posição no "voltar" do navegador) */}
      <ScrollRestoration />
    </div>
  );
}
