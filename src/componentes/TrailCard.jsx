import { Star, MapPin, Route, TrendingUp, Clock } from 'lucide-react';
import { useViewTransitionState } from 'react-router';
import LinkTransicao from './LinkTransicao';

export default function TrailCard({ trilha }) {
  const destino = `/trilhas/${trilha.id}`;
  // true enquanto a tela está indo para (ou voltando de) os detalhes desta trilha.
  // Só nesse momento a foto ganha o nome da transição, para "voar" até o topo
  // da tela de detalhes; as fotos dos outros cards deslizam junto com a página.
  const emTransicao = useViewTransitionState(destino);

  return (
    <LinkTransicao
      to={destino}
      direcao="avancar"
      className="card pt-0 transition duration-300 hover:-translate-y-1 hover:shadow-xl group focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <div className="relative overflow-hidden bg-muted aspect-[16/10]">
        <img
          className="size-full object-cover"
          src={`/img/${trilha.imagem}-720.webp`}
          alt={trilha.nome}
          style={{ viewTransitionName: emTransicao ? 'foto-trilha' : 'none' }}
        />
        <span className="badge absolute top-3 left-3 z-10 bg-black/55 text-white">
          {trilha.tipo}
        </span>
        <span className="absolute right-3 bottom-3 z-10 flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-xs font-bold text-stone-900">
          <Star className="size-3.5 fill-amber-400 text-amber-400" />
          {trilha.nota}
        </span>
      </div>

      <section className="grid gap-3">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base font-bold">{trilha.nome}</h3>
            <span className="badge bg-card" data-variant="outline">
              {trilha.dificuldade}
            </span>
          </div>
          <p className="mt-1 flex items-center gap-1 text-muted-foreground">
            <MapPin className="size-3.5" />
            {trilha.cidade}
          </p>
        </div>

        <dl className="grid grid-cols-3 gap-2 border-t border-border pt-3">
          <div>
            <dt className="text-xs text-muted-foreground flex items-center gap-1">
              <Route className="size-3.5" /> Distância
            </dt>
            <dd className="font-bold">{trilha.distancia}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground flex items-center gap-1">
              <TrendingUp className="size-3.5" /> Subida
            </dt>
            <dd className="font-bold">{trilha.subida}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="size-3.5" /> Tempo
            </dt>
            <dd className="font-bold">{trilha.tempo}</dd>
          </div>
        </dl>
      </section>
    </LinkTransicao>
  );
}