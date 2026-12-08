// Comunicação com o backend (R5). Todas as funções usam fetch e devolvem
// uma Promise com o JSON da resposta.

async function requisitar(caminho, opcoes = {}) {
  let resposta;
  try {
    resposta = await fetch(`/api${caminho}`, {
      ...opcoes,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    throw new Error('Não deu para falar com o servidor. Confira sua internet.');
  }

  // se o servidor não devolver JSON (ex.: o backend não está rodando), fica {}
  const corpo = await resposta.json().catch(() => ({}));

  // fetch só falha sozinho se a rede cair; erro 4xx/5xx precisa ser checado
  if (!resposta.ok) throw new Error(corpo.erro ?? `Erro ${resposta.status}`);
  return corpo;
}

export function listarTrilhas() {
  return requisitar('/trilhas');
}

export function listarSaidas() {
  return requisitar('/saidas');
}

export function criarSaida(saida) {
  return requisitar('/saidas', { method: 'POST', body: JSON.stringify(saida) });
}

export function entrarNaSaida(saidaId, sigla) {
  return requisitar(`/saidas/${saidaId}/participantes`, {
    method: 'POST',
    body: JSON.stringify({ sigla }),
  });
}

export function sairDaSaida(saidaId, sigla) {
  return requisitar(`/saidas/${saidaId}/participantes/${sigla}`, { method: 'DELETE' });
}
