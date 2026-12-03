import { useLocation, useNavigate, useParams, useViewTransitionState } from 'react-router';
import { ArrowLeft, Star, MapPin, Route, TrendingUp, Clock, CalendarDays, Plus } from 'lucide-react';
import LinkTransicao from '../componentes/LinkTransicao';
import CardSaida from '../componentes/CardSaida';
import NaoEncontrada from './NaoEncontrada';
import { buscarTrilha, DESCRICOES } from '../dados/trilhas';
import { SAIDAS } from '../dados/saidas';
import { marcarDirecao } from '../transicao';

// Detalhes de uma trilha (/trilhas/:id)
export default function Trilha() {
  const { id } = useParams();
  const trilha = buscarTrilha(id);
  const navigate = useNavigate();
  const location = useLocation();

  // A foto "voa" do card até aqui só quando a tela anterior/seguinte tem os cards
  const transicaoComExplorar = useViewTransitionState('/');
  const transicaoComPerfil = useViewTransitionState('/perfil');
  const vindoDosCards = transicaoComExplorar || transicaoComPerfil;

  if (!trilha) return <NaoEncontrada />;

  const saidas = SAIDAS.filter((s) => s.trilhaId === trilha.id);

  function voltar() {
    // Se a pessoa chegou aqui navegando pelo app, volta no histórico (mantém a
    // rolagem da tela anterior). Se abriu o link direto, vai para o início.
    if (location.key !== 'default') {
      navigate(-1);
    } else {
      marcarDirecao('voltar');
      navigate('/', { viewTransition: true });
    }
  }

  return (
    <article>
      <button type="button" onClick={voltar} className="btn -ml-3" data-variant="ghost">
        <ArrowLeft className="size-4 flex-none" aria-hidden="true" />
        Voltar
      </button>

      <div className="relative mt-2 aspect-[4/3] overflow-hidden rounded-3xl bg-muted shadow-xl sm:aspect-[16/9] lg:aspect-[21/9]">
        <img
          src={`/img/${trilha.imagem}-720.webp`}
          srcSet={`/img/${trilha.imagem}-720.webp 720w, /img/${trilha.imagem}.webp 1600w`}
          sizes="(min-width: 72rem) 72rem, 100vw"
          alt={trilha.nome}
          className="size-full object-cover"
          style={{ viewTransitionName: vindoDosCards ? 'foto-trilha' : 'none' }}
        />
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge">{trilha.tipo}</span>
            <span className="badge bg-card" data-variant="outline">
              {trilha.dificuldade}
            </span>
            <span className="flex items-center gap-1 text-sm font-bold">
              <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              {trilha.nota}
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{trilha.nome}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
            <MapPin className="size-4" aria-hidden="true" />
            {trilha.cidade}
          </p>

          <dl className="mt-6 grid grid-cols-3 gap-3">
            {[
              { Icone: Route, rotulo: 'Distância', valor: trilha.distancia },
              { Icone: TrendingUp, rotulo: 'Subida', valor: trilha.subida },
              { Icone: Clock, rotulo: 'Tempo', valor: trilha.tempo },
            ].map(({ Icone, rotulo, valor }) => (
              <div key={rotulo} className="rounded-2xl border border-border bg-card p-4">
                <dt className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Icone className="size-3.5" aria-hidden="true" /> {rotulo}
                </dt>
                <dd className="mt-1 text-lg font-extrabold">{valor}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-8 text-xl font-bold">Sobre o percurso</h2>
          <p className="mt-2 max-w-prose leading-relaxed text-muted-foreground">
            {DESCRICOES[trilha.id]}
          </p>
        </div>

        <aside className="grid content-start gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <CalendarDays className="size-5 text-primary" aria-hidden="true" />
              Próximas saídas
            </h2>
          </div>

          {saidas.length > 0 ? (
            saidas.map((saida) => <CardSaida key={saida.id} saida={saida} compacto />)
          ) : (
            <p className="rounded-2xl border border-dashed border-border p-6 text-center text-muted-foreground">
              Ninguém marcou saída aqui ainda.
            </p>
          )}

          <LinkTransicao
            to={`/criar?trilha=${trilha.id}`}
            className="btn h-11 bg-brasa-600 shadow-sm hover:bg-brasa-700"
            data-size="lg"
          >
            <Plus className="size-4 flex-none" aria-hidden="true" />
            Marcar saída nesta trilha
          </LinkTransicao>
        </aside>
      </div>
    </article>
  );
}
