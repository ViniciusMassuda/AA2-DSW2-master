// Backend falso do TrilhaBR.
//
// É um plugin do Vite: o mesmo servidor do `npm run dev` passa a responder
// também em /api/... com JSON, como um backend de verdade responderia.
// O navegador faz requisições HTTP reais (dá para ver na aba Rede do F12);
// só que os dados ficam na memória deste processo, e não num banco.
//
//   GET    /api/trilhas                           lista as trilhas
//   GET    /api/saidas                            lista as saídas
//   POST   /api/saidas                            cria uma saída
//   POST   /api/saidas/:id/participantes          entra numa saída
//   DELETE /api/saidas/:id/participantes/:sigla   sai de uma saída

import { TRILHAS, SAIDAS } from './banco.js';

// Atraso de cada resposta, para simular a rede e dar para ver o "Carregando..."
const ATRASO_MS = 400;

const saidas = structuredClone(SAIDAS);
let proximoId = Math.max(...saidas.map((saida) => saida.id)) + 1;

function responder(res, status, corpo) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(corpo));
}

// O Node entrega o corpo da requisição em pedaços; junta tudo e lê o JSON
async function lerCorpo(req) {
  let texto = '';
  for await (const pedaco of req) texto += pedaco;
  return texto ? JSON.parse(texto) : {};
}

function criarSaida(dados) {
  const obrigatorios = ['trilhaId', 'data', 'hora', 'encontro', 'organizador', 'participantes'];
  const faltando = obrigatorios.filter((campo) => !dados[campo]);
  if (faltando.length > 0) {
    return [400, { erro: `Campos obrigatórios: ${faltando.join(', ')}` }];
  }
  if (!TRILHAS.some((trilha) => trilha.id === Number(dados.trilhaId))) {
    return [400, { erro: 'Trilha não encontrada' }];
  }

  const saida = {
    id: proximoId++,
    trilhaId: Number(dados.trilhaId),
    titulo: dados.titulo,
    data: dados.data,
    hora: dados.hora,
    encontro: dados.encontro,
    organizador: dados.organizador,
    vagas: Number(dados.vagas) || 8,
    participantes: dados.participantes,
    carona: Boolean(dados.carona),
  };
  saidas.unshift(saida); // a mais nova fica no topo
  return [201, saida];
}

function entrar(saida, sigla) {
  if (!sigla) return [400, { erro: 'Informe a sigla do participante' }];
  if (saida.participantes.includes(sigla)) return [200, saida];
  if (saida.participantes.length >= saida.vagas) return [409, { erro: 'Esta saída já está lotada' }];

  saida.participantes.push(sigla);
  return [200, saida];
}

function sair(saida, sigla) {
  saida.participantes = saida.participantes.filter((outra) => outra !== sigla);
  return [200, saida];
}

// Decide o que fazer com cada requisição, olhando o método e o caminho
async function rotear(req) {
  const caminho = req.url.split('?')[0];
  const partes = caminho.split('/').filter(Boolean); // "/saidas/3/participantes" -> ["saidas", "3", "participantes"]
  const metodo = req.method;

  if (metodo === 'GET' && caminho === '/trilhas') return [200, TRILHAS];
  if (metodo === 'GET' && caminho === '/saidas') return [200, saidas];
  if (metodo === 'POST' && caminho === '/saidas') return criarSaida(await lerCorpo(req));

  if (partes[0] === 'saidas' && partes[2] === 'participantes') {
    const saida = saidas.find((item) => item.id === Number(partes[1]));
    if (!saida) return [404, { erro: 'Saída não encontrada' }];

    if (metodo === 'POST') return entrar(saida, (await lerCorpo(req)).sigla);
    if (metodo === 'DELETE') return sair(saida, decodeURIComponent(partes[3] ?? ''));
  }

  return [404, { erro: `Rota não encontrada: ${metodo} /api${caminho}` }];
}

async function tratarRequisicao(req, res) {
  await new Promise((pronto) => setTimeout(pronto, ATRASO_MS));

  try {
    const [status, corpo] = await rotear(req);
    responder(res, status, corpo);
  } catch {
    responder(res, 400, { erro: 'Requisição inválida' });
  }
}

export default function backendFalso() {
  return {
    name: 'trilhabr-backend-falso',
    // `use('/api', ...)` tira o "/api" do começo: dentro dele, req.url é "/trilhas"
    configureServer(server) {
      server.middlewares.use('/api', tratarRequisicao);
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api', tratarRequisicao);
    },
  };
}
