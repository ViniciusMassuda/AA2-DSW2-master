import { useState } from 'react';
import { useLocation } from 'react-router';
import { Plus, CircleCheck } from 'lucide-react';
import CardSaida from '../componentes/CardSaida';
import LinkTransicao from '../componentes/LinkTransicao';
import { SAIDAS } from '../dados/saidas';

const FILTROS = ['Todas', 'Com carona', 'Organizadas por mim'];

// Lista de saídas em grupo (/saidas)
export default function Saidas() {
  const [filtro, setFiltro] = useState('Todas');
  // A tela Criar manda a saída recém-criada pelo state da navegação
  // (por enquanto não há backend para salvá-la)
  const novaSaida = useLocation().state?.novaSaida;

  const saidas = (novaSaida ? [novaSaida, ...SAIDAS] : SAIDAS).filter((s) => {
    if (filtro === 'Com carona') return s.carona;
    if (filtro === 'Organizadas por mim') return s.organizador === 'Pedro Vinicius';
    return true;
  });

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold tracking-widest text-brasa-700 uppercase">Saídas em grupo</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Próximas saídas</h1>
          <p className="mt-1 text-muted-foreground">Encontre gente no seu ritmo e combine o ponto de encontro.</p>
        </div>
        <LinkTransicao to="/criar" className="btn bg-brasa-600 shadow-sm hover:bg-brasa-700">
          <Plus className="size-4 flex-none" aria-hidden="true" />
          Criar saída
        </LinkTransicao>
      </div>

      {novaSaida && (
        <div className="alert mt-6 border-floresta-600/30 bg-floresta-50 text-floresta-900" role="status">
          <CircleCheck aria-hidden="true" />
          <h2>Saída criada!</h2>
          <section>“{novaSaida.titulo}” já aparece na lista abaixo.</section>
        </div>
      )}

      <div className="mt-6 flex gap-2 overflow-x-auto py-1 [scrollbar-width:none]" role="group" aria-label="Filtros">
        {FILTROS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFiltro(item)}
            aria-pressed={filtro === item}
            className="inline-flex h-9 flex-none cursor-pointer items-center rounded-full border border-border bg-card px-4 text-sm font-medium transition-colors hover:bg-secondary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {item}
          </button>
        ))}
      </div>

      <section className="mt-5 grid gap-5 md:grid-cols-2" aria-label="Lista de saídas">
        {saidas.map((saida) => (
          <CardSaida key={saida.id} saida={saida} />
        ))}
      </section>
    </>
  );
}
