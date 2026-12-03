import { Route, TrendingUp, Clock } from 'lucide-react';
import './Medidas.css';

// Distância, subida e tempo de uma trilha
export default function Medidas({ trilha, className = '' }) {
  const medidas = [
    { Icone: Route, nome: 'Distância', valor: trilha.distancia },
    { Icone: TrendingUp, nome: 'Subida', valor: trilha.subida },
    { Icone: Clock, nome: 'Tempo', valor: trilha.tempo },
  ];

  return (
    <dl className={`medidas ${className}`}>
      {medidas.map(({ Icone, nome, valor }) => (
        <div key={nome}>
          <dt className="com-icone">
            <Icone size={14} />
            {nome}
          </dt>
          <dd>{valor}</dd>
        </div>
      ))}
    </dl>
  );
}
