import test from 'node:test';
import assert from 'node:assert/strict';
import { recommend } from '../src/recommender.js';

const catalog = [
  { id: '1', name: 'JS', tags: { web: 1 } },
  { id: '2', name: 'React', tags: { web: 1 } },
  { id: '3', name: 'Culinária', tags: { cozinha: 1 } }
];

test('prioriza produto parecido e remove o que já foi visto', () => {
  const ratings = [{ userId: 'u', productId: '1', value: 5 }];
  const result = recommend(catalog, ratings, 'u');
  assert.equal(result[0].id, '2');
  assert.ok(result.every(item => item.id !== '1'));
});

test('usa avaliação geral quando ainda não há histórico', () => {
  const ratings = [{ userId: 'outro', productId: '3', value: 5 }];
  assert.equal(recommend(catalog, ratings, 'novo')[0].id, '3');
});
