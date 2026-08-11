function cosine(left, right) {
  const keys = new Set([...Object.keys(left), ...Object.keys(right)]);
  let dot = 0;
  for (const key of keys) dot += (left[key] ?? 0) * (right[key] ?? 0);
  const norm = vector => Math.sqrt(Object.values(vector).reduce((sum, value) => sum + value ** 2, 0));
  return norm(left) && norm(right) ? dot / (norm(left) * norm(right)) : 0;
}

export function recommend(catalog, ratings, userId, limit = 3) {
  const profile = {};
  const seen = new Set();
  for (const rating of ratings.filter(item => item.userId === userId)) {
    seen.add(rating.productId);
    const product = catalog.find(item => item.id === rating.productId);
    const weight = (rating.value - 3) / 2;
    for (const [tag, value] of Object.entries(product.tags)) profile[tag] = (profile[tag] ?? 0) + value * weight;
  }

  return catalog
    .filter(product => !seen.has(product.id))
    .map(product => {
      const affinity = cosine(profile, product.tags);
      const votes = ratings.filter(item => item.productId === product.id).map(item => item.value);
      const popularity = votes.length ? votes.reduce((a, b) => a + b, 0) / votes.length / 5 : 0.5;
      const score = Object.keys(profile).length ? 0.8 * affinity + 0.2 * popularity : popularity;
      const reason = Object.keys(profile).length ? `combina com seu interesse em ${Object.keys(product.tags)[0]}` : 'bem avaliado por outras pessoas';
      return { ...product, score, reason };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
