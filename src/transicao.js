// Transições entre telas
//
// O React Router chama a View Transitions API do navegador
// (document.startViewTransition) quando um <Link> ou navigate() recebe
// `viewTransition`. As animações em si estão em index.css.
//
// Aqui só decidimos a DIREÇÃO do deslize: ao ir para uma aba que fica à
// direita no menu, a tela nova entra pela direita; ao voltar, pela esquerda.
// A direção vai num atributo do <html> (data-direcao) que o CSS lê.

export const ORDEM_DAS_ABAS = ['/', '/saidas', '/criar', '/perfil'];

function posicao(caminho) {
  const i = ORDEM_DAS_ABAS.indexOf(caminho.split('?')[0]);
  // Telas internas (ex.: /trilhas/3) ficam "à frente" da aba Explorar
  return i === -1 ? 0.5 : i;
}

export function calcularDirecao(de, para) {
  return posicao(para) >= posicao(de) ? 'avancar' : 'voltar';
}

export function marcarDirecao(direcao) {
  document.documentElement.dataset.direcao = direcao;
}

// Botões voltar/avançar do navegador: o React Router guarda a posição de cada
// entrada no histórico (history.state.idx). Se a posição diminuiu, é "voltar".
let indiceAnterior = window.history.state?.idx ?? 0;

export function registrarIndiceHistorico() {
  indiceAnterior = window.history.state?.idx ?? 0;
}

window.addEventListener('popstate', (evento) => {
  const indice = evento.state?.idx ?? 0;
  marcarDirecao(indice < indiceAnterior ? 'voltar' : 'avancar');
  indiceAnterior = indice;
});
