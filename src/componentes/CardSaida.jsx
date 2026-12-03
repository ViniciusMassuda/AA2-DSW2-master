import { useState } from 'react';
import { CalendarDays, MapPin, Car, Check, UserPlus } from 'lucide-react';
import LinkTransicao from './LinkTransicao';
import { buscarTrilha } from '../dados/trilhas';

const EU = 'PV';

// Card de uma saída em grupo. `compacto` esconde a foto (usado na lateral
// da tela de detalhes da trilha).
export default function CardSaida({ saida, compacto = false }) {
  const trilha = buscarTrilha(saida.trilhaId);
  // Sem backend por enquanto: participar só muda o estado local do card
  const [participando, setParticipando] = useState(saida.participantes.includes(EU));

  const participantes = participando
    ? [...new Set([EU, ...saida.participantes])]
    : saida.participantes.filter((p) => p !== EU);
  const vagasRestantes = saida.vagas - participantes.length;
  const lotada = vagasRestantes <= 0 && !participando;

  return (
    <article className="card gap-4 py-4">
      <div className="flex gap-4 px-4">
        {!compacto && (
          <img
            src={`/img/${trilha.imagem}-720.webp`}
            alt=""
            className="size-20 flex-none rounded-xl object-cover sm:size-24"
            loading="lazy"
          />
        )}
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-brasa-700 uppercase">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            {saida.data} · {saida.hora}
          </p>
          <h3 className="mt-1 font-bold leading-snug">{saida.titulo}</h3>
          <LinkTransicao
            to={`/trilhas/${trilha.id}`}
            className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            {trilha.nome}
          </LinkTransicao>
          <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="size-3.5 flex-none" aria-hidden="true" />
            <span className="truncate">{saida.encontro}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border px-4 pt-4">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {participantes.slice(0, 4).map((sigla) => (
              <span
                key={sigla}
                className="flex size-8 items-center justify-center rounded-full border-2 border-card bg-floresta-50 text-[0.6875rem] font-bold text-floresta-800"
              >
                {sigla}
              </span>
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            {vagasRestantes > 0 ? `${vagasRestantes} vagas` : 'Lotada'}
            {saida.carona && (
              <span className="ml-2 inline-flex items-center gap-1">
                <Car className="size-3.5" aria-hidden="true" /> carona
              </span>
            )}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setParticipando(!participando)}
          disabled={lotada}
          aria-pressed={participando}
          className="btn"
          data-variant={participando ? 'secondary' : undefined}
          data-size="sm"
        >
          {participando ? (
            <>
              <Check className="size-4 flex-none" aria-hidden="true" /> Vou
            </>
          ) : (
            <>
              <UserPlus className="size-4 flex-none" aria-hidden="true" /> Participar
            </>
          )}
        </button>
      </div>
    </article>
  );
}
