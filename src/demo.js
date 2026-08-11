import { recommend } from './recommender.js';

const catalog = [
  { id: '1', name: 'Curso de JavaScript', tags: { programacao: 1, web: 0.8 } },
  { id: '2', name: 'Introdução à IA', tags: { inteligenciaArtificial: 1, programacao: 0.7 } },
  { id: '3', name: 'Design para Web', tags: { design: 1, web: 0.8 } }
];
const ratings = [
  { userId: 'ana', productId: '1', value: 5 },
  { userId: 'bia', productId: '2', value: 5 },
  { userId: 'bia', productId: '3', value: 3 }
];

console.table(recommend(catalog, ratings, 'ana').map(({ name, score, reason }) => ({ name, score: score.toFixed(2), reason })));
