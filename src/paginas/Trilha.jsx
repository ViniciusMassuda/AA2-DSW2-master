import { useLocation, useNavigate, useParams, useViewTransitionState } from 'react-router';
import { ArrowLeft, Star, MapPin, CalendarDays, Plus, Heart } from 'lucide-react';
import LinkTransicao from '../componentes/LinkTransicao';
import CardSaida from '../componentes/CardSaida';
import Medidas from '../componentes/Medidas';
import NaoEncontrada from './NaoEncontrada';
import { useDados } from '../dados';
import { distanciaKm, formatarDistancia } from '../localizacao';
import { marcarDirecao } from '../transicao';
import './Trilha.css';

export default function Trilha() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { buscarTrilha, saidas: todasAsSaidas, favoritas, alternarFavorita, posicao } = useDados();

  // a capa só recebe a foto que "voa" do card quando a outra tela tem os cards
  const transicaoComExplorar = useViewTransitionState('/');
  const transicaoComPerfil = useViewTransitionState('/perfil');

  const trilha = buscarTrilha(id);
  if (!trilha) return <NaoEncontrada />;

  const saidas = todasAsSaidas.filter((saida) => saida.trilhaId === trilha.id);
  const favorita = favoritas.includes(trilha.id);
  const nomeDaTransicao = transicaoComExplorar || transicaoComPerfil ? 'foto-trilha' : 'none';

  function voltar() {
    // se a pessoa abriu o link direto, não há para onde voltar no histórico
    if (location.key === 'default') {
      marcarDirecao('voltar');
      navigate('/', { viewTransition: true });
    } else {
      navigate(-1);
    }
  }

  return (
    <article>
      <div className="trilha-topo">
        <button type="button" className="btn trilha-voltar" data-variant="ghost" onClick={voltar}>
          <ArrowLeft size={16} />
          Voltar
        </button>
        <button
          type="button"
          className="btn trilha-favoritar"
          data-variant="outline"
          aria-pressed={favorita}
          onClick={() => alternarFavorita(trilha.id)}
        >
          <Heart size={16} fill={favorita ? 'currentColor' : 'none'} />
          {favorita ? 'Favorita' : 'Favoritar'}
        </button>
      </div>

      <div className="trilha-capa">
        <img
          src={`/img/${trilha.imagem}-720.webp`}
          srcSet={`/img/${trilha.imagem}-720.webp 720w, /img/${trilha.imagem}.webp 1600w`}
          sizes="(min-width: 72rem) 72rem, 100vw"
          alt={trilha.nome}
          style={{ viewTransitionName: nomeDaTransicao }}
        />
      </div>

      <div className="trilha-corpo">
        <div>
          <div className="trilha-selos">
            <span className="badge">{trilha.tipo}</span>
            <span className="badge" data-variant="outline">
              {trilha.dificuldade}
            </span>
            <span className="nota">
              <Star size={16} />
              {trilha.nota}
            </span>
          </div>

          <h1 className="titulo-pagina">{trilha.nome}</h1>
          <p className="trilha-cidade com-icone">
            <MapPin size={16} />
            {trilha.cidade} · {formatarDistancia(distanciaKm(posicao, trilha))}
          </p>

          <Medidas trilha={trilha} className="trilha-medidas" />

          <h2>Sobre o percurso</h2>
          <p className="trilha-descricao">{trilha.descricao}</p>
        </div>

        <aside className="trilha-saidas">
          <h2 className="com-icone">
            <CalendarDays size={20} />
            Próximas saídas
          </h2>

          {saidas.length > 0 ? (
            saidas.map((saida) => <CardSaida key={saida.id} saida={saida} compacto />)
          ) : (
            <p className="trilha-sem-saidas">Ninguém marcou saída aqui ainda.</p>
          )}

          <LinkTransicao to={`/criar?trilha=${trilha.id}`} className="btn btn-destaque" data-size="lg">
            <Plus size={16} />
            Marcar saída nesta trilha
          </LinkTransicao>
        </aside>
      </div>
    </article>
  );
}
