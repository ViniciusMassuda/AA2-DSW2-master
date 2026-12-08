import { useState } from 'react';
import { useLocation } from 'react-router';
import { Plus, CircleCheck } from 'lucide-react';
import CardSaida from '../componentes/CardSaida';
import LinkTransicao from '../componentes/LinkTransicao';
import { useDados, EU } from '../dados';
import './Saidas.css';

const FILTROS = ['Todas', 'Com carona', 'Organizadas por mim'];

function passaNoFiltro(saida, filtro) {
  if (filtro === 'Com carona') return saida.carona;
  if (filtro === 'Organizadas por mim') return saida.organizador === EU.nome;
  return true;
}

export default function Saidas() {
  const { saidas: todas } = useDados();
  const [filtro, setFiltro] = useState('Todas');

  // a tela Criar manda a saída recém-criada junto com a navegação, só para
  // mostrar o aviso; a lista em si já veio atualizada do App
  const novaSaida = useLocation().state?.novaSaida;
  const saidas = todas.filter((saida) => passaNoFiltro(saida, filtro));

  return (
    <div className="saidas">
      <div className="saidas-topo">
        <header className="intro">
          <p className="sobretitulo">Saídas em grupo</p>
          <h1 className="titulo-pagina">Próximas saídas</h1>
          <p>Encontre gente no seu ritmo e combine o ponto de encontro.</p>
        </header>
        <LinkTransicao to="/criar" className="btn btn-destaque">
          <Plus size={16} />
          Criar saída
        </LinkTransicao>
      </div>

      {novaSaida && (
        <div className="alert saidas-aviso" role="status">
          <CircleCheck />
          <h2>Saída criada!</h2>
          <section>“{novaSaida.titulo}” já aparece na lista abaixo.</section>
        </div>
      )}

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

      <section className="grade-saidas" aria-label="Lista de saídas">
        {saidas.map((saida) => (
          <CardSaida key={saida.id} saida={saida} />
        ))}
      </section>
    </div>
  );
}
