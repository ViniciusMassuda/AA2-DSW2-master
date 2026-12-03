import { Link, useLocation } from 'react-router';
import { calcularDirecao, marcarDirecao } from '../transicao';

// Link que troca de tela com animação. Sem `direcao`, o lado do deslize
// é calculado pela posição das abas no menu.
export default function LinkTransicao({ to, direcao, ...props }) {
  const { pathname } = useLocation();

  return (
    <Link
      to={to}
      viewTransition
      onClick={() => marcarDirecao(direcao ?? calcularDirecao(pathname, to))}
      {...props}
    />
  );
}
