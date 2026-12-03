import { Compass } from 'lucide-react';
import LinkTransicao from '../componentes/LinkTransicao';
import './NaoEncontrada.css';

export default function NaoEncontrada() {
  return (
    <div className="nao-encontrada">
      <span className="nao-encontrada-icone">
        <Compass size={32} />
      </span>
      <h1 className="titulo-pagina">Saiu da trilha?</h1>
      <p>Não encontramos a página que você procurou.</p>
      <LinkTransicao to="/" direcao="voltar" className="btn">
        Voltar para o início
      </LinkTransicao>
    </div>
  );
}
