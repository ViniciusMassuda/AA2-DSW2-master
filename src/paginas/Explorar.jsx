import { useState } from 'react';
import { Mountain, Search, SlidersHorizontal, Navigation, ArrowRight, Plus } from 'lucide-react';
import CardTrilha from '../componentes/CardTrilha';
import LinkTransicao from '../componentes/LinkTransicao';
import { TRILHAS, FILTROS } from '../dados/trilhas';
import './Explorar.css';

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
  const [filtro, setFiltro] = useState('Todas');
  const [busca, setBusca] = useState('');

  const trilhas = TRILHAS.filter((trilha) => passaNaBusca(trilha, busca) && passaNoFiltro(trilha, filtro));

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
            São Carlos e região
          </p>
        </div>
        <button type="button" className="btn" data-variant="ghost">
          Ver mapa
          <ArrowRight size={16} />
        </button>
      </div>

      <section className="grade-trilhas" aria-label="Trilhas perto de você">
        {trilhas.map((trilha) => (
          <CardTrilha key={trilha.id} trilha={trilha} />
        ))}
      </section>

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
          <h2>Não vá sozinho. 14 saídas marcadas nesta semana.</h2>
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
