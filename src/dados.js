import { useOutletContext } from 'react-router';

// Usuário "logado". Ainda não há login, então é sempre o mesmo.
export const EU = { nome: 'Pedro Vinicius', sigla: 'PV' };

// Dá acesso, em qualquer tela, aos dados que o App carregou do backend e às
// funções que os alteram (o App passa tudo pelo `context` do <Outlet />).
export function useDados() {
  return useOutletContext();
}
