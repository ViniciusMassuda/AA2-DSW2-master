import { useViewTransitionState } from 'react-router';
import { Star, MapPin } from 'lucide-react';
import LinkTransicao from './LinkTransicao';
import Medidas from './Medidas';
import { useDados } from '../dados';
import { distanciaKm, formatarDistancia } from '../localizacao';
import './CardTrilha.css';

export default function CardTrilha({ trilha }) {
  const { posicao } = useDados();
  const destino = `/trilhas/${trilha.id}`;

  // A foto só ganha o nome da transição quando a navegação é entre este card
  // e os detalhes dele. Assim ela "voa" até a capa, e as fotos dos outros
  // cards deslizam junto com a página.
  const indoOuVoltandoDosDetalhes = useViewTransitionState(destino);

  return (
    <LinkTransicao to={destino} direcao="avancar" className="card card-trilha">
      <div className="card-trilha-foto">
        <img
          src={`/img/${trilha.imagem}-720.webp`}
          alt={trilha.nome}
          style={{ viewTransitionName: indoOuVoltandoDosDetalhes ? 'foto-trilha' : 'none' }}
        />
        <span className="badge card-trilha-tipo">{trilha.tipo}</span>
        <span className="nota card-trilha-nota">
          <Star size={14} />
          {trilha.nota}
        </span>
      </div>

      <section>
        <header>
          <h3>{trilha.nome}</h3>
          <span className="badge" data-variant="outline">
            {trilha.dificuldade}
          </span>
        </header>
        <p className="com-icone">
          <MapPin size={14} />
          {trilha.cidade} · {formatarDistancia(distanciaKm(posicao, trilha))}
        </p>

        <Medidas trilha={trilha} />
      </section>
    </LinkTransicao>
  );
}
