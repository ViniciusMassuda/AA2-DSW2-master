import { MapPin, Settings, Route, Mountain, Users } from 'lucide-react';
import TrailCard from '../componentes/TrailCard';
import CardSaida from '../componentes/CardSaida';
import { TRILHAS } from '../dados/trilhas';
import { SAIDAS } from '../dados/saidas';

const FAVORITAS = [3, 1, 6];

// Perfil da pessoa logada (/perfil). Dados fixos até termos o backend.
export default function Perfil() {
  const minhasSaidas = SAIDAS.filter((s) => s.participantes.includes('PV'));
  const favoritas = TRILHAS.filter((t) => FAVORITAS.includes(t.id));

  const numeros = [
    { Icone: Route, valor: '184 km', rotulo: 'percorridos' },
    { Icone: Mountain, valor: '23', rotulo: 'trilhas feitas' },
    { Icone: Users, valor: '11', rotulo: 'saídas em grupo' },
  ];

  return (
    <>
      <section className="relative overflow-hidden rounded-3xl bg-floresta-900 p-6 text-white shadow-xl sm:p-8">
        <img
          src="/img/plato-720.webp"
          alt=""
          className="absolute inset-0 size-full object-cover opacity-30"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
          <span className="flex size-20 flex-none items-center justify-center rounded-full bg-terra-700 text-2xl font-extrabold ring-4 ring-white/20">
            PV
          </span>
          <div className="flex-1">
            <h1 className="text-3xl font-extrabold tracking-tight">Pedro Vinicius</h1>
            <p className="mt-1 flex items-center gap-1.5 text-white/80">
              <MapPin className="size-4" aria-hidden="true" />
              São Carlos, SP · trilheiro desde 2023
            </p>
          </div>
          <button
            type="button"
            className="btn self-start border-white/25 bg-white/15 text-white backdrop-blur-md hover:bg-white/25 hover:text-white sm:self-center"
            data-variant="outline"
          >
            <Settings className="size-4 flex-none" aria-hidden="true" />
            Editar perfil
          </button>
        </div>

        <dl className="relative mt-8 grid grid-cols-3 gap-3">
          {numeros.map(({ Icone, valor, rotulo }) => (
            <div key={rotulo} className="rounded-2xl bg-white/10 p-4 backdrop-blur-md">
              <dt className="flex items-center gap-1 text-xs text-white/75">
                <Icone className="size-3.5" aria-hidden="true" /> {rotulo}
              </dt>
              <dd className="mt-1 text-xl font-extrabold sm:text-2xl">{valor}</dd>
            </div>
          ))}
        </dl>
      </section>

      <h2 className="mt-10 text-2xl font-extrabold tracking-tight">Minhas próximas saídas</h2>
      <section className="mt-4 grid gap-5 md:grid-cols-2" aria-label="Minhas próximas saídas">
        {minhasSaidas.map((saida) => (
          <CardSaida key={saida.id} saida={saida} />
        ))}
      </section>

      <h2 className="mt-10 text-2xl font-extrabold tracking-tight">Trilhas favoritas</h2>
      <section className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Trilhas favoritas">
        {favoritas.map((trilha) => (
          <TrailCard key={trilha.id} trilha={trilha} />
        ))}
      </section>
    </>
  );
}
