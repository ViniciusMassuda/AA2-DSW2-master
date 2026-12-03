// Dados de exemplo, usados enquanto o app não tem backend

export const TRILHAS = [
  {
    id: 1,
    nome: 'Trilha da Cachoeira Escondida',
    tipo: 'Trilha',
    dificuldade: 'Moderada',
    cidade: 'Brotas, SP · a 38 km',
    distancia: '6,2 km',
    distanciaKm: 6.2,
    subida: '320 m',
    tempo: '2h30',
    nota: '4,6',
    imagem: 'cachoeira',
    temCachoeira: true,
    descricao:
      'Trilha sombreada pela mata ciliar que termina num poço de água cristalina. Tem trechos com pedras soltas e uma travessia de riacho, então vá de tênis com boa aderência.',
  },
  {
    id: 2,
    nome: 'Circuito da Lagoa',
    tipo: 'Corrida',
    dificuldade: 'Fácil',
    cidade: 'São Carlos, SP · a 3 km',
    distancia: '5,0 km',
    distanciaKm: 5.0,
    subida: '20 m',
    tempo: '30 min',
    nota: '4,8',
    imagem: 'lagoa',
    temCachoeira: false,
    descricao:
      'Volta plana e asfaltada ao redor da lagoa, com iluminação e bebedouros no caminho. Ótima para treinos leves no fim da tarde.',
  },
  {
    id: 3,
    nome: 'Pico do Gavião',
    tipo: 'Trilha',
    dificuldade: 'Difícil',
    cidade: 'São Bento do Sapucaí, SP · a 210 km',
    distancia: '9,8 km',
    distanciaKm: 9.8,
    subida: '780 m',
    tempo: '5h',
    nota: '4,9',
    imagem: 'pico',
    temCachoeira: false,
    descricao:
      'Subida forte e constante até um dos picos mais bonitos da Mantiqueira. Os últimos 500 metros têm trechos de escalaminhada; leve bastante água.',
  },
  {
    id: 4,
    nome: 'Caminho do Mirante',
    tipo: 'Trilha',
    dificuldade: 'Fácil',
    cidade: 'Analândia, SP · a 52 km',
    distancia: '3,4 km',
    distanciaKm: 3.4,
    subida: '110 m',
    tempo: '1h15',
    nota: '4,7',
    imagem: 'mirante',
    temCachoeira: true,
    descricao:
      'Caminhada curta e tranquila até um mirante com vista para as cuestas. Boa opção para levar crianças e para ver o pôr do sol.',
  },
  {
    id: 5,
    nome: 'Volta do Campus',
    tipo: 'Corrida',
    dificuldade: 'Moderada',
    cidade: 'São Carlos, SP · a 5 km',
    distancia: '7,5 km',
    distanciaKm: 7.5,
    subida: '60 m',
    tempo: '45 min',
    nota: '4,5',
    imagem: 'corrida',
    temCachoeira: false,
    descricao:
      'Percurso que contorna o campus por ruas internas e uma trilha de terra batida. Movimentado de manhã cedo, quando os grupos de corrida se encontram.',
  },
  {
    id: 6,
    nome: 'Serra das Araras',
    tipo: 'Trilha',
    dificuldade: 'Difícil',
    cidade: 'Itirapina, SP · a 30 km',
    distancia: '12 km',
    distanciaKm: 12,
    subida: '640 m',
    tempo: '4h30',
    nota: '4,8',
    imagem: 'serra',
    temCachoeira: false,
    descricao:
      'Travessia longa pelo cerrado, com subidas curtas e muitos trechos expostos ao sol. Saia cedo e leve protetor solar e lanche.',
  },
];

export const FILTROS = [
  'Todas',
  'Trilhas',
  'Corridas',
  'Fácil',
  'Moderada',
  'Difícil',
  'Até 5 km',
  'Com cachoeira',
];

export function buscarTrilha(id) {
  return TRILHAS.find((trilha) => trilha.id === Number(id));
}
