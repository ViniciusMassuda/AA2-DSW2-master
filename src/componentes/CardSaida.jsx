import { useState } from 'react';
import { CalendarDays, MapPin, Car, Check, UserPlus } from 'lucide-react';
import LinkTransicao from './LinkTransicao';
import { buscarTrilha } from '../dados/trilhas';
import './CardSaida.css';

const EU = 'PV';

// `compacto` esconde a foto (usado na lateral da tela de detalhes da trilha)
export default function CardSaida({ saida, compacto = false }) {
  const trilha = buscarTrilha(saida.trilhaId);

  // por enquanto participar só muda o estado do card, sem salvar em lugar nenhum
  const [participando, setParticipando] = useState(saida.participantes.includes(EU));

  const outros = saida.participantes.filter((sigla) => sigla !== EU);
  const participantes = participando ? [EU, ...outros] : outros;
  const vagasRestantes = saida.vagas - participantes.length;

  return (
    <article className="card card-saida" data-size="sm">
      <section>
        {!compacto && <img src={`/img/${trilha.imagem}-720.webp`} alt="" loading="lazy" />}

        <div className="card-saida-info">
          <p className="card-saida-data com-icone">
            <CalendarDays size={14} />
            {saida.data} · {saida.hora}
          </p>
          <h3>{saida.titulo}</h3>
          <LinkTransicao to={`/trilhas/${trilha.id}`}>{trilha.nome}</LinkTransicao>
          <p className="com-icone">
            <MapPin size={14} />
            <span>{saida.encontro}</span>
          </p>
        </div>
      </section>

      <footer>
        <div className="card-saida-grupo">
          <div className="card-saida-avatares">
            {participantes.slice(0, 4).map((sigla) => (
              <span key={sigla}>{sigla}</span>
            ))}
          </div>
          <small>
            {vagasRestantes > 0 ? `${vagasRestantes} vagas` : 'Lotada'}
            {saida.carona && (
              <span className="com-icone">
                <Car size={14} /> carona
              </span>
            )}
          </small>
        </div>

        <button
          type="button"
          className="btn"
          data-size="sm"
          data-variant={participando ? 'secondary' : undefined}
          aria-pressed={participando}
          disabled={vagasRestantes <= 0 && !participando}
          onClick={() => setParticipando(!participando)}
        >
          {participando ? <Check size={16} /> : <UserPlus size={16} />}
          {participando ? 'Vou' : 'Participar'}
        </button>
      </footer>
    </article>
  );
}
