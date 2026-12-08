import { useState } from 'react';
import { Mountain, Search, SlidersHorizontal, Navigation, ArrowRight, Plus, LocateFixed } from 'lucide-react';
import CardTrilha from '../componentes/CardTrilha';
import LinkTransicao from '../componentes/LinkTransicao';
import { useDados } from '../dados';
import { pedirLocalizacao, distanciaKm } from '../localizacao';
import './Explorar.css';

const FILTROS = ['Todas', 'Trilhas', 'Corridas', 'Fácil', 'Moderada', 'Difícil', 'Até 5 km', 'Com cachoeira'];

function passaNoFiltro(trilha, filtro) {
  switch (filtro) {
    case 'Todas':
      return true;
    case 'Trilhas':
      return trilha.tipo === 'Trilha';
    case 'Corridas':
      return trilha.tipo === 'Corrida';
    case 'Até 5 km':
      return trilha.distanciaKm <= 5;
    case 'Com cachoeira':
      return trilha.temCachoeira;
    default:
      return trilha.dificuldade === filtro;
  }
}

function passaNaBusca(trilha, busca) {
  const termo = busca.trim().toLowerCase();
  return [trilha.nome, trilha.cidade, trilha.tipo].some((texto) => texto.toLowerCase().includes(termo));
}

export default function Explorar() {
  const { trilhas: todas, saidas, posicao, setPosicao } = useDados();
  const [filtro, setFiltro] = useState('Todas');
  const [busca, setBusca] = useState('');
  const [localizando, setLocalizando] = useState(false);
  const [erroLocalizacao, setErroLocalizacao] = useState(null);

  // não é estado: é recalculado a cada renderização a partir dos estados acima
  const trilhas = todas
    .filter((trilha) => passaNaBusca(trilha, busca) && passaNoFiltro(trilha, filtro))
    .toSorted((a, b) => distanciaKm(posicao, a) - distanciaKm(posicao, b));

  // Geolocalização: o navegador pergunta se a pessoa libera a localização
  async function usarMinhaLocalizacao() {
    setLocalizando(true);
    setErroLocalizacao(null);
    try {
      setPosicao(await pedirLocalizacao());
    } catch (falha) {
      setErroLocalizacao(falha.message);
    } finally {
      setLocalizando(false);
    }
  }

  return (
    <>
      <section className="hero">
        <img
          src="/img/hero-serra-fina-720.webp"
          srcSet="/img/hero-serra-fina-720.webp 720w, /img/hero-serra-fina.webp 1600w"
          sizes="(min-width: 72rem) 72rem, 100vw"
          alt="Duas pessoas caminhando no alto de uma crista coberta de mata, com nuvens sobre a serra"
          fetchPriority="high"
        />

        <div className="hero-texto">
          <span className="badge">
            <Mountain size={16} />
            Mais de 120 trilhas e percursos
          </span>
          <h1>Sua próxima aventura começa aqui</h1>
          <p>Descubra trilhas e percursos de corrida perto de você e marque saídas em grupo.</p>

          <form role="search" className="hero-busca" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="busca" className="sr-only">
              Buscar
            </label>
            <div>
              <Search size={20} />
              <input
                id="busca"
                type="search"
                placeholder="Trilha, cidade ou percurso"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
            </div>
            <button type="submit" className="btn" data-size="lg">
              Buscar
            </button>
          </form>
        </div>
      </section>

      <div className="explorar-filtros">
        <div className="chips" role="group" aria-label="Filtros">
          {FILTROS.map((item) => (
            <button
              key={item}
              type="button"
              className="chip"
              aria-pressed={filtro === item}
              onClick={() => setFiltro(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <button type="button" className="btn" data-variant="outline">
          <SlidersHorizontal size={16} />
          Mais filtros
        </button>
      </div>

      <div className="explorar-titulo">
        <div>
          <h2 className="titulo-secao">Perto de você</h2>
          <p className="com-icone">
            <Navigation size={14} />
            {posicao.origem === 'gps' ? 'Pela sua localização atual' : 'A partir do centro de São Carlos'}
          </p>
          {erroLocalizacao && (
            <p className="explorar-erro" role="alert">
              {erroLocalizacao}
            </p>
          )}
        </div>
        <button
          type="button"
          className="btn"
          data-variant="ghost"
          disabled={localizando}
          onClick={usarMinhaLocalizacao}
        >
          <LocateFixed size={16} />
          {localizando ? 'Localizando...' : 'Usar minha localização'}
        </button>
      </div>

      <section className="grade-trilhas" aria-label="Trilhas perto de você">
        {trilhas.map((trilha) => (
          <CardTrilha key={trilha.id} trilha={trilha} />
        ))}
      </section>

      {trilhas.length === 0 && (
        <p className="explorar-vazio">Nenhuma trilha encontrada com essa busca e esse filtro.</p>
      )}

      <section className="banner-saidas">
        <img
          src="/img/por-do-sol-720.webp"
          srcSet="/img/por-do-sol-720.webp 720w, /img/por-do-sol.webp 1600w"
          sizes="100vw"
          alt=""
          loading="lazy"
        />

        <div className="banner-saidas-texto">
          <p className="sobretitulo">Saídas em grupo</p>
          <h2>Não vá sozinho. Já são {saidas.length} saídas marcadas.</h2>
          <p>Encontre gente no seu ritmo e combine carona, horário e ponto de encontro.</p>
        </div>

        <div className="banner-saidas-botoes">
          <LinkTransicao to="/saidas" className="btn btn-destaque" data-size="lg">
            Ver saídas
            <ArrowRight size={16} />
          </LinkTransicao>
          <LinkTransicao to="/criar" className="btn btn-vidro" data-variant="outline" data-size="lg">
            <Plus size={16} />
            Criar saída
          </LinkTransicao>
        </div>
      </section>
    </>
  );
}
