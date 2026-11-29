import { articles, type Article } from './blog';
const aiReadingPath = [
  {
    slug: 'my-journey-with-cursor-ai',
    reason: 'What changed when AI coding tools became part of a real team workflow.',
  },
  {
    slug: 'frontend-ai-hackathon--sequoia',
    reason: 'How shared rules, developer briefs, and human judgment shaped a frontend hackathon.',
  },
  {
    slug: 'our-journey-through-the-google-chrome-builtin-ai-challenge',
    reason: 'The APIs, constraints, and lessons behind building SmartScout with browser AI.',
  },
];
export const startingArticles = aiReadingPath.flatMap((path) => {
  const article = articles.find((a) => a.slug === path.slug);
  return article ? [{ ...article, description: path.reason }] : [];
});
export function nextAIReading(slug: string) {
  const index = startingArticles.findIndex((article) => article.slug === slug);
  return index < 0 ? null : { next: startingArticles[index + 1] };
}
export function relatedArticles(article: Article, candidates: Article[] = articles, limit = 2) {
  return candidates
    .filter((item) => item.slug !== article.slug)
    .map((item, index) => ({
      item,
      index,
      score:
        (item.topic === article.topic ? 3 : 0) +
        (['Engineering', 'AI & tools'].includes(item.topic) &&
        ['Engineering', 'AI & tools'].includes(article.topic)
          ? 1
          : 0),
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, Math.max(0, limit))
    .map(({ item }) => item);
}
