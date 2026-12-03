import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { Send } from 'lucide-react';
import { TRILHAS, buscarTrilha } from '../dados/trilhas';
import { marcarDirecao } from '../transicao';

// Formulário para marcar uma saída em grupo (/criar)
export default function Criar() {
  const navigate = useNavigate();
  // /criar?trilha=3 já vem com a trilha escolhida (botão da tela de detalhes)
  const [params] = useSearchParams();
  const [trilhaId, setTrilhaId] = useState(params.get('trilha') ?? String(TRILHAS[0].id));
  const trilha = buscarTrilha(trilhaId);

  function enviar(e) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const data = new Date(`${dados.get('data')}T12:00`);

    const novaSaida = {
      id: Date.now(),
      trilhaId: Number(trilhaId),
      titulo: dados.get('titulo') || `Saída para ${trilha.nome}`,
      data: data
        .toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })
        .replaceAll('.', '')
        .replace(' de ', ' ')
        .replace(/^\w/, (c) => c.toUpperCase()),
      hora: dados.get('hora'),
      encontro: dados.get('encontro'),
      organizador: 'Pedro Vinicius',
      vagas: Number(dados.get('vagas')),
      participantes: ['PV'],
      carona: dados.get('carona') === 'on',
    };

    // Sem backend ainda: a saída vai para a tela de Saídas pelo state da navegação
    marcarDirecao('voltar');
    navigate('/saidas', { state: { novaSaida }, viewTransition: true });
  }

  return (
    <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[1fr_18rem]">
      <div>
        <p className="text-sm font-bold tracking-widest text-brasa-700 uppercase">Nova saída</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Chame a galera</h1>
        <p className="mt-1 text-muted-foreground">Escolha a trilha, o dia e onde todo mundo se encontra.</p>

        <form onSubmit={enviar} className="card mt-6 gap-5 p-5 sm:p-6">
          <div className="field">
            <label htmlFor="trilha">Trilha ou percurso</label>
            <select id="trilha" value={trilhaId} onChange={(e) => setTrilhaId(e.target.value)}>
              {TRILHAS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nome} ({t.distancia})
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="titulo">Título</label>
            <input id="titulo" name="titulo" type="text" placeholder={`Saída para ${trilha?.nome}`} />
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div className="field">
              <label htmlFor="data">Dia</label>
              <input id="data" name="data" type="date" required />
            </div>
            <div className="field">
              <label htmlFor="hora">Horário</label>
              <input id="hora" name="hora" type="time" defaultValue="07:00" required />
            </div>
            <div className="field">
              <label htmlFor="vagas">Vagas</label>
              <input id="vagas" name="vagas" type="number" min="2" max="50" defaultValue="8" required />
            </div>
          </div>

          <div className="field">
            <label htmlFor="encontro">Ponto de encontro</label>
            <input id="encontro" name="encontro" type="text" placeholder="Ex.: Portaria principal da UFSCar" required />
          </div>

          <div className="field">
            <label htmlFor="obs">Recado para o grupo</label>
            <textarea id="obs" name="obs" rows="3" placeholder="Ritmo, o que levar, se vai parar para almoçar..." />
          </div>

          <label className="label gap-3 font-normal">
            <input type="checkbox" name="carona" className="input" />
            Tenho vaga no carro para dar carona
          </label>

          <button type="submit" className="btn h-11 bg-brasa-600 shadow-sm hover:bg-brasa-700" data-size="lg">
            <Send className="size-4 flex-none" aria-hidden="true" />
            Publicar saída
          </button>
        </form>
      </div>

      {trilha && (
        <aside className="hidden lg:block">
          <div className="sticky top-24 overflow-hidden rounded-3xl bg-floresta-900 text-white shadow-xl">
            <img src={`/img/${trilha.imagem}-720.webp`} alt="" className="aspect-[4/3] w-full object-cover" />
            <div className="p-5">
              <p className="text-xs font-bold tracking-widest text-brasa-300 uppercase">{trilha.tipo}</p>
              <p className="mt-1 text-lg font-bold">{trilha.nome}</p>
              <p className="mt-1 text-sm text-white/75">
                {trilha.distancia} · {trilha.subida} de subida · {trilha.tempo}
              </p>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
