import { MapPin, Settings, Route, Mountain, Users } from 'lucide-react';
import CardTrilha from '../componentes/CardTrilha';
import CardSaida from '../componentes/CardSaida';
import { TRILHAS } from '../dados/trilhas';
import { SAIDAS } from '../dados/saidas';
import './Perfil.css';

// dados fixos até termos login e backend
const FAVORITAS = [3, 1, 6];

const NUMEROS = [
  { Icone: Route, valor: '184 km', nome: 'percorridos' },
  { Icone: Mountain, valor: '23', nome: 'trilhas feitas' },
  { Icone: Users, valor: '11', nome: 'saídas em grupo' },
];

export default function Perfil() {
  const minhasSaidas = SAIDAS.filter((saida) => saida.participantes.includes('PV'));
  const favoritas = TRILHAS.filter((trilha) => FAVORITAS.includes(trilha.id));

  return (
    <>
      <section className="perfil-topo">
        <img src="/img/plato-720.webp" alt="" />

        <div className="perfil-pessoa">
          <span className="perfil-avatar">PV</span>
          <div>
            <h1 className="titulo-pagina">Pedro Vinicius</h1>
            <p className="com-icone">
              <MapPin size={16} />
              São Carlos, SP · trilheiro desde 2023
            </p>
          </div>
          <button type="button" className="btn btn-vidro" data-variant="outline">
            <Settings size={16} />
            Editar perfil
          </button>
        </div>

        <dl className="perfil-numeros">
          {NUMEROS.map(({ Icone, valor, nome }) => (
            <div key={nome}>
              <dt className="com-icone">
                <Icone size={14} />
                {nome}
              </dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
      </section>

      <h2 className="titulo-secao perfil-secao">Minhas próximas saídas</h2>
      <section className="grade-saidas">
        {minhasSaidas.map((saida) => (
          <CardSaida key={saida.id} saida={saida} />
        ))}
      </section>

      <h2 className="titulo-secao perfil-secao">Trilhas favoritas</h2>
      <section className="grade-trilhas">
        {favoritas.map((trilha) => (
          <CardTrilha key={trilha.id} trilha={trilha} />
        ))}
      </section>
    </>
  );
}
