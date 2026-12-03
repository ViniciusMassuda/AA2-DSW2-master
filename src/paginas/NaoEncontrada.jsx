import { Compass } from 'lucide-react';
import LinkTransicao from '../componentes/LinkTransicao';

// Rota que não existe (ou trilha com id inválido)
export default function NaoEncontrada() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-20 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-secondary text-primary">
        <Compass className="size-8" aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Saiu da trilha?</h1>
      <p className="mt-2 text-muted-foreground">Não encontramos a página que você procurou.</p>
      <LinkTransicao to="/" direcao="voltar" className="btn mt-6">
        Voltar para o início
      </LinkTransicao>
    </div>
  );
}
