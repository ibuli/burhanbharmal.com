import { createFileRoute, Link, notFound, redirect } from '@tanstack/react-router';
import retiredPostRedirects from '../../data/retired-post-redirects.json';
import { posts } from '../lib/blog';
import { getNoteBody } from '../lib/blog.functions';
import { ReaderActions } from '../components/ReaderActions';
import { ReadingBody } from '../components/ReadingBody';
import { formatDate, seo, SITE_URL } from '../lib/site';
const redirectTargets = new Map(Object.entries(retiredPostRedirects));

export const Route = createFileRoute('/posts/$slug')({
  loader: async ({ params }) => {
    const destination = redirectTargets.get(params.slug);
    if (destination) throw redirect({ href: destination, statusCode: 308 });

    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    const html = await getNoteBody({ data: { slug: params.slug } });
    if (html === null) throw notFound();
    return { post, html };
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo(loaderData.post.title, loaderData.post.description, `/posts/${loaderData.post.slug}`, {
          type: 'article',
          publishedTime: loaderData.post.date,
        })
      : {},
  component: PostPage,
});
function PostPage() {
  const { post, html } = Route.useLoaderData();
  return (
    <article className="wrap blog-page note-page">
      <Link className="text-link" to="/posts">
        All posts
      </Link>
      <header className="blog-header">
        <h1>{post.title}</h1>
        <div className="blog-meta">
          <span>Burhan Bharmal</span>
          <span>{post.topic}</span>
          {post.date && <time dateTime={post.date}>{formatDate(post.date)}</time>}
        </div>
      </header>
      <ReaderActions key={post.slug} kind="posts" slug={post.slug} title={post.title} />
      {post.attribution && <p className="attribution">{post.attribution}</p>}
      <ReadingBody key={post.slug} html={html} url={`${SITE_URL}/posts/${post.slug}`} />
    </article>
  );
}
