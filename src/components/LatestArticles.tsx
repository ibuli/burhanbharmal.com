import { Link } from '@tanstack/react-router';
import { formatDate } from '../lib/site';
import type { Article } from '../lib/blog';

export function LatestArticles({
  articles,
  filtered = false,
}: {
  articles: Article[];
  filtered?: boolean;
}) {
  const [featured, ...recent] = articles;
  if (!featured) return null;

  return (
    <section className="latest-articles" aria-labelledby="latest-articles-heading">
      <div className="latest-articles-heading">
        <h2 id="latest-articles-heading">{filtered ? 'Matching articles' : 'Latest articles'}</h2>
        <p>
          {filtered
            ? 'The closest matches, in publication order.'
            : 'Fresh notes from recent work, experiments, and everything in between.'}
        </p>
      </div>
      <div className={`latest-articles-layout${recent.length ? '' : ' latest-articles-single'}`}>
        <article className="latest-featured">
          {featured.cover && (
            <Link
              className="latest-featured-image"
              to="/articles/$slug"
              params={{ slug: featured.slug }}
              tabIndex={-1}
              aria-hidden="true"
            >
              <img src={featured.cover} alt="" width={960} height={600} fetchPriority="high" />
            </Link>
          )}
          <div className="latest-featured-copy">
            <div className="article-meta">
              <span>{featured.topic}</span>
              <time dateTime={featured.date}>{formatDate(featured.date)}</time>
              <span>{featured.readingMinutes} min read</span>
            </div>
            <h3>
              <Link to="/articles/$slug" params={{ slug: featured.slug }}>
                {featured.title}
              </Link>
            </h3>
            <p>{featured.description}</p>
            <Link
              className="latest-read-link"
              to="/articles/$slug"
              params={{ slug: featured.slug }}
            >
              Read the latest <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>
        {recent.length > 0 && (
          <aside className="latest-recent" aria-labelledby="latest-recent-heading">
            <h3 id="latest-recent-heading">Also recent</h3>
            <ol>
              {recent.map((article) => (
                <li key={article.slug}>
                  <article className="latest-recent-item">
                    {article.cover && (
                      <Link
                        className="latest-recent-image"
                        to="/articles/$slug"
                        params={{ slug: article.slug }}
                        tabIndex={-1}
                        aria-hidden="true"
                      >
                        <img src={article.cover} alt="" width={240} height={180} loading="lazy" />
                      </Link>
                    )}
                    <div className="latest-recent-copy">
                      <div className="article-meta">
                        <span>{article.topic}</span>
                        <time dateTime={article.date}>{formatDate(article.date)}</time>
                      </div>
                      <h4>
                        <Link to="/articles/$slug" params={{ slug: article.slug }}>
                          {article.title}
                        </Link>
                      </h4>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </aside>
        )}
      </div>
    </section>
  );
}
