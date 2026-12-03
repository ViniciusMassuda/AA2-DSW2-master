// Decide para que lado a tela desliza na troca de páginas. O valor vai no
// atributo data-direcao do <html>, que o transicoes.css usa.

const ORDEM_DAS_ABAS = ['/', '/saidas', '/criar', '/perfil'];

function posicao(caminho) {
  const indice = ORDEM_DAS_ABAS.indexOf(caminho.split('?')[0]);
  // telas internas, como /trilhas/3, ficam logo depois de Explorar
  return indice === -1 ? 0.5 : indice;
}

export function calcularDirecao(de, para) {
  return posicao(para) >= posicao(de) ? 'avancar' : 'voltar';
}

export function marcarDirecao(direcao) {
  document.documentElement.dataset.direcao = direcao;
}

// Nos botões voltar/avançar do navegador, a direção vem da posição no
// histórico, que o React Router guarda em history.state.idx
let indiceAnterior = window.history.state?.idx ?? 0;

export function registrarIndiceHistorico() {
  indiceAnterior = window.history.state?.idx ?? 0;
}

window.addEventListener('popstate', (evento) => {
  const indice = evento.state?.idx ?? 0;
  marcarDirecao(indice < indiceAnterior ? 'voltar' : 'avancar');
  indiceAnterior = indice;
});
