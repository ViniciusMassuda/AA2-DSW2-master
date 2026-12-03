import { Link, useLocation } from 'react-router';
import { calcularDirecao, marcarDirecao } from '../transicao';

// <Link> que troca de tela com animação (View Transitions API).
// `direcao` é opcional: sem ela, é calculada pela posição das abas.
export default function LinkTransicao({ to, direcao, onClick, ...props }) {
  const { pathname } = useLocation();

  return (
    <Link
      to={to}
      viewTransition
      onClick={(e) => {
        marcarDirecao(direcao ?? calcularDirecao(pathname, to));
        onClick?.(e);
      }}
      {...props}
    />
  );
}
