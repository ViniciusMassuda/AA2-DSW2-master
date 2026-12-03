import { useState } from 'react';
import { Mountain, Search, SlidersHorizontal, Navigation, ArrowRight, Plus } from 'lucide-react';
import TrailCard from '../componentes/TrailCard';
import LinkTransicao from '../componentes/LinkTransicao';
import { TRILHAS, FILTROS } from '../dados/trilhas';

// Tela inicial: hero com busca, filtros e grade de trilhas
export default function Explorar() {
  const [filtro, setFiltro] = useState('Todas');
  const [busca, setBusca] = useState('');

  const trilhasFiltradas = TRILHAS.filter((t) => {
    const termo = busca.trim().toLowerCase();
    const bateBusca =
      !termo ||
      t.nome.toLowerCase().includes(termo) ||
      t.cidade.toLowerCase().includes(termo) ||
      t.tipo.toLowerCase().includes(termo);

    if (!bateBusca) return false;

    if (filtro === 'Todas') return true;
    if (filtro === 'Trilhas') return t.tipo === 'Trilha';
    if (filtro === 'Corridas') return t.tipo === 'Corrida';
    if (filtro === 'Até 5 km') return t.distanciaKm <= 5;
    if (filtro === 'Com cachoeira') return t.temCachoeira;
    return t.dificuldade === filtro;
  });

  return (
    <>
      <section className="min-h-[30rem] md:min-h-[28rem] lg:min-h-[34rem] relative isolate flex items-end overflow-hidden rounded-3xl bg-floresta-900 text-white shadow-xl md:items-center">
        <img
          src="/img/hero-serra-fina-720.webp"
          srcSet="/img/hero-serra-fina-720.webp 720w, /img/hero-serra-fina.webp 1600w"
          sizes="(min-width: 72rem) 72rem, 100vw"
          alt="Duas pessoas caminhando no alto de uma crista coberta de mata, com nuvens sobre a serra"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
        />
        <div
          className="bg-linear-to-t from-black/85 to-black/10 md:bg-linear-to-r md:from-black/80 md:to-transparent absolute inset-0 -z-10"
          aria-hidden="true"
        />
        <div className="w-full max-w-xl p-6 sm:p-8 md:p-12">
          <span className="motion-safe:animate-surgir badge border-white/25! bg-white/15! text-white! backdrop-blur-md">
            <Mountain className="size-4 flex-none" aria-hidden="true" />
            Mais de 120 trilhas e percursos
          </span>
          <h1 className="motion-safe:animate-surgir [animation-delay:80ms] mt-4 text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Sua próxima aventura começa aqui
          </h1>
          <p className="motion-safe:animate-surgir [animation-delay:160ms] mt-4 max-w-md text-base text-white/85 sm:text-lg">
            Descubra trilhas e percursos de corrida perto de você e marque saídas em grupo.
          </p>
          <form
            className="motion-safe:animate-surgir [animation-delay:240ms] mt-6 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl sm:flex-row"
            role="search"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="busca" className="sr-only">
              Buscar
            </label>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                id="busca"
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Trilha, cidade ou percurso"
                className="h-11 w-full rounded-xl bg-transparent pr-3 pl-10 text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
            </div>
            <button type="submit" className="btn h-11 px-5" data-size="lg">
              Buscar
            </button>
          </form>
        </div>
      </section>

      <div className="mt-8 flex items-center gap-3">
        <div
          className="-mx-4 px-4 [scrollbar-width:none] md:mx-0 md:px-0 flex flex-1 gap-2 overflow-x-auto py-1 lg:flex-wrap"
          role="group"
          aria-label="Filtros"
        >
          {FILTROS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFiltro(item)}
              aria-pressed={filtro === item}
              className="inline-flex h-9 flex-none cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-4 text-sm font-medium transition-colors hover:bg-secondary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {item}
            </button>
          ))}
        </div>
        <button type="button" className="btn hidden md:inline-flex" data-variant="outline">
          <SlidersHorizontal className="size-4 flex-none" aria-hidden="true" />
          Mais filtros
        </button>
      </div>

      <div className="mt-10 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Perto de você</h2>
          <p className="mt-1 flex items-center gap-1.5 text-muted-foreground">
            <Navigation className="size-3.5" aria-hidden="true" />
            São Carlos e região
          </p>
        </div>
        <button type="button" className="btn" data-variant="ghost">
          Ver mapa
          <ArrowRight className="size-4 flex-none" aria-hidden="true" />
        </button>
      </div>

      <section
        className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        aria-label="Trilhas perto de você"
      >
        {trilhasFiltradas.map((trilha) => (
          <TrailCard key={trilha.id} trilha={trilha} />
        ))}
      </section>

      <section
        className="relative isolate mt-14 overflow-hidden rounded-3xl bg-floresta-900 text-white"
      >
        <img
          src="/img/por-do-sol-720.webp"
          srcSet="/img/por-do-sol-720.webp 720w, /img/por-do-sol.webp 1600w"
          sizes="100vw"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10 bg-linear-to-r from-floresta-900/95 via-floresta-900/70 to-floresta-900/10"
          aria-hidden="true"
        />
        <div className="flex flex-col gap-6 p-6 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-lg">
            <p className="text-sm font-bold tracking-widest text-brasa-300 uppercase">
              Saídas em grupo
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Não vá sozinho. 14 saídas marcadas nesta semana.
            </h2>
            <p className="mt-2 text-white/80">
              Encontre gente no seu ritmo e combine carona, horário e ponto de encontro.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkTransicao
              to="/saidas"
              className="btn bg-brasa-600 shadow-sm hover:bg-brasa-700 h-11 px-5"
              data-size="lg"
            >
              Ver saídas
              <ArrowRight className="size-4 flex-none" aria-hidden="true" />
            </LinkTransicao>
            <LinkTransicao
              to="/criar"
              className="btn border-white/25 bg-white/15 text-white backdrop-blur-md hover:bg-white/25 hover:text-white h-11 px-5"
              data-variant="outline"
              data-size="lg"
            >
              <Plus className="size-4 flex-none" aria-hidden="true" />
              Criar saída
            </LinkTransicao>
          </div>
        </div>
      </section>
    </>
  );
}
