import { useState } from 'react';
import { CalendarDays, MapPin, Car, Check, UserPlus, LoaderCircle } from 'lucide-react';
import LinkTransicao from './LinkTransicao';
import { useDados, EU } from '../dados';
import { entrarNaSaida, sairDaSaida } from '../api';
import './CardSaida.css';

// `compacto` esconde a foto (usado na lateral da tela de detalhes da trilha)
export default function CardSaida({ saida, compacto = false }) {
  const { buscarTrilha, atualizarSaida } = useDados();
  const trilha = buscarTrilha(saida.trilhaId);

  // estado só deste card: se está esperando o servidor e se deu erro
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState(null);

  // "participando" não é estado: é calculado a partir dos dados que vêm do servidor
  const participando = saida.participantes.includes(EU.sigla);
  const outros = saida.participantes.filter((sigla) => sigla !== EU.sigla);
  const participantes = participando ? [EU.sigla, ...outros] : outros;
  const vagasRestantes = saida.vagas - participantes.length;

  async function alternarParticipacao() {
    setEnviando(true);
    setErro(null);
    try {
      const atualizada = participando
        ? await sairDaSaida(saida.id, EU.sigla)
        : await entrarNaSaida(saida.id, EU.sigla);
      atualizarSaida(atualizada); // atualiza a lista no App, e todas as telas veem a mudança
    } catch (falha) {
      setErro(falha.message);
    } finally {
      setEnviando(false);
    }
  }

  let icone = <UserPlus size={16} />;
  if (enviando) icone = <LoaderCircle size={16} className="girando" />;
  else if (participando) icone = <Check size={16} />;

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
          disabled={enviando || (vagasRestantes <= 0 && !participando)}
          onClick={alternarParticipacao}
        >
          {icone}
          {participando ? 'Vou' : 'Participar'}
        </button>
      </footer>

      {erro && (
        <p className="card-saida-erro" role="alert">
          {erro}
        </p>
      )}
    </article>
  );
}
