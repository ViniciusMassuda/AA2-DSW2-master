import { MapPin, Settings, Route, Mountain, Users } from 'lucide-react';
import CardTrilha from '../componentes/CardTrilha';
import CardSaida from '../componentes/CardSaida';
import { useDados, EU } from '../dados';
import './Perfil.css';

// números fixos até termos login e histórico de verdade
const NUMEROS = [
  { Icone: Route, valor: '184 km', nome: 'percorridos' },
  { Icone: Mountain, valor: '23', nome: 'trilhas feitas' },
  { Icone: Users, valor: '11', nome: 'saídas em grupo' },
];

export default function Perfil() {
  const { trilhas, saidas, favoritas: idsFavoritas } = useDados();
  const minhasSaidas = saidas.filter((saida) => saida.participantes.includes(EU.sigla));
  const favoritas = trilhas.filter((trilha) => idsFavoritas.includes(trilha.id));

  return (
    <>
      <section className="perfil-topo">
        <img src="/img/plato-720.webp" alt="" />

        <div className="perfil-pessoa">
          <span className="perfil-avatar">{EU.sigla}</span>
          <div>
            <h1 className="titulo-pagina">{EU.nome}</h1>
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
      {minhasSaidas.length > 0 ? (
        <section className="grade-saidas">
          {minhasSaidas.map((saida) => (
            <CardSaida key={saida.id} saida={saida} />
          ))}
        </section>
      ) : (
        <p className="perfil-vazio">Você ainda não entrou em nenhuma saída.</p>
      )}

      <h2 className="titulo-secao perfil-secao">Trilhas favoritas</h2>
      {favoritas.length > 0 ? (
        <section className="grade-trilhas">
          {favoritas.map((trilha) => (
            <CardTrilha key={trilha.id} trilha={trilha} />
          ))}
        </section>
      ) : (
        <p className="perfil-vazio">Toque no coração nos detalhes de uma trilha para guardá-la aqui.</p>
      )}
    </>
  );
}
