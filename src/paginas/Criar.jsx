import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { Send, LoaderCircle, CircleAlert } from 'lucide-react';
import { useDados, EU } from '../dados';
import { criarSaida } from '../api';
import { marcarDirecao } from '../transicao';
import './Criar.css';

// "2026-12-13" -> "Dom, 13 dez", no mesmo formato das saídas de exemplo
function formatarData(dataIso) {
  const texto = new Date(`${dataIso}T12:00`)
    .toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })
    .replaceAll('.', '')
    .replace(' de ', ' ');

  return texto[0].toUpperCase() + texto.slice(1);
}

export default function Criar() {
  const navigate = useNavigate();
  const { trilhas, buscarTrilha, adicionarSaida } = useDados();

  // /criar?trilha=3 já abre com a trilha escolhida
  const [params] = useSearchParams();
  const trilhaInicial = buscarTrilha(params.get('trilha')) ?? trilhas[0];
  const [trilhaId, setTrilhaId] = useState(trilhaInicial.id);
  const trilha = buscarTrilha(trilhaId);

  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState(null);

  async function publicar(evento) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);

    // o id quem cria é o servidor
    const saida = {
      trilhaId: trilha.id,
      titulo: dados.get('titulo') || `Saída para ${trilha.nome}`,
      data: formatarData(dados.get('data')),
      hora: dados.get('hora'),
      encontro: dados.get('encontro'),
      organizador: EU.nome,
      vagas: Number(dados.get('vagas')),
      participantes: [EU.sigla],
      carona: dados.has('carona'),
    };

    setEnviando(true);
    setErro(null);
    try {
      const novaSaida = await criarSaida(saida); // POST /api/saidas
      adicionarSaida(novaSaida);
      marcarDirecao('voltar');
      navigate('/saidas', { state: { novaSaida }, viewTransition: true });
    } catch (falha) {
      setErro(falha.message);
      setEnviando(false);
    }
  }

  return (
    <div className="criar">
      <div>
        <header className="intro">
          <p className="sobretitulo">Nova saída</p>
          <h1 className="titulo-pagina">Chame a galera</h1>
          <p>Escolha a trilha, o dia e onde todo mundo se encontra.</p>
        </header>

        <form className="card criar-formulario" onSubmit={publicar}>
          <div className="field">
            <label htmlFor="trilha">Trilha ou percurso</label>
            <select id="trilha" value={trilhaId} onChange={(e) => setTrilhaId(Number(e.target.value))}>
              {trilhas.map((opcao) => (
                <option key={opcao.id} value={opcao.id}>
                  {opcao.nome} ({opcao.distancia})
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="titulo">Título</label>
            <input id="titulo" name="titulo" type="text" placeholder={`Saída para ${trilha.nome}`} />
          </div>

          <div className="criar-linha">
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
            <input
              id="encontro"
              name="encontro"
              type="text"
              placeholder="Ex.: Portaria principal da UFSCar"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="recado">Recado para o grupo</label>
            <textarea
              id="recado"
              name="recado"
              rows="3"
              placeholder="Ritmo, o que levar, se vai parar para almoçar..."
            />
          </div>

          <div className="field" data-orientation="horizontal">
            <input id="carona" name="carona" type="checkbox" />
            <label htmlFor="carona">Tenho vaga no carro para dar carona</label>
          </div>

          {erro && (
            <div className="alert" data-variant="destructive" role="alert">
              <CircleAlert />
              <h2>Não deu para publicar</h2>
              <section>{erro}</section>
            </div>
          )}

          <button type="submit" className="btn btn-destaque" data-size="lg" disabled={enviando}>
            {enviando ? <LoaderCircle size={16} className="girando" /> : <Send size={16} />}
            {enviando ? 'Publicando...' : 'Publicar saída'}
          </button>
        </form>
      </div>

      <aside className="criar-previa">
        <img src={`/img/${trilha.imagem}-720.webp`} alt="" />
        <div>
          <p className="sobretitulo">{trilha.tipo}</p>
          <p className="criar-previa-nome">{trilha.nome}</p>
          <p>
            {trilha.distancia} · {trilha.subida} de subida · {trilha.tempo}
          </p>
        </div>
      </aside>
    </div>
  );
}
