import { Heart } from 'lucide-react';
import { useEffect, useState, type MouseEvent } from 'react';

type Reaction = { count: number; liked: boolean };

const rateLimitMessage = 'Too many requests. Try again in a minute.';

export function LikeButton({ kind, slug }: { kind: 'articles' | 'posts'; slug: string }) {
  const endpoint = `/api/likes/${kind}/${slug}`;
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const [pending, setPending] = useState(false);
  const [optimisticReaction, setOptimisticReaction] = useState<Reaction | null>(null);
  const [error, setError] = useState('');
  const [announcement, setAnnouncement] = useState('');
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const request = new AbortController();
    async function load() {
      try {
        const response = await fetch(endpoint, { signal: request.signal });
        if (response.status === 429) {
          setError(rateLimitMessage);
          return;
        }
        if (!response.ok) throw new Error('Unable to load likes');
        const result: Reaction = await response.json();
        setReaction(result);
      } catch {
        if (!request.signal.aborted) setError('Likes couldn’t load. Try again.');
      }
    }
    void load();
    return () => request.abort();
  }, [endpoint]);

  async function toggle(event: MouseEvent<HTMLButtonElement>) {
    if (pending) return;
    const method = reaction ? (reaction.liked ? 'DELETE' : 'PUT') : 'GET';
    setPending(true);
    setError('');
    setAnnouncement('');
    setAnimate(event.detail > 0);
    if (reaction) {
      setOptimisticReaction({
        liked: !reaction.liked,
        count: reaction.liked ? Math.max(0, reaction.count - 1) : reaction.count + 1,
      });
    }
    try {
      const response = await fetch(endpoint, { method });
      if (response.status === 429) {
        setError(rateLimitMessage);
        return;
      }
      if (response.status === 409) {
        setError('Enable cookies to save your like.');
        return;
      }
      if (!response.ok) throw new Error('Unable to update likes');
      const result: Reaction = await response.json();
      setReaction(result);
      if (method !== 'GET') {
        setAnnouncement(result.liked ? 'Like added.' : 'Like removed.');
      }
    } catch {
      setError('Couldn’t update likes. Try again.');
    } finally {
      setOptimisticReaction(null);
      setPending(false);
    }
  }

  const displayedReaction = optimisticReaction ?? reaction;
  const liked = displayedReaction?.liked ?? false;
  const failed = !reaction && !!error;
  return (
    <>
      <button
        className="button content-like"
        type="button"
        aria-pressed={failed ? undefined : liked}
        aria-disabled={pending || (!reaction && !failed)}
        data-animate={animate || undefined}
        onClick={(event) => {
          if (reaction || failed) void toggle(event);
        }}
      >
        <span className="like-heart" aria-hidden="true">
          <Heart size={20} className="like-heart-outline" />
          <Heart size={20} className="like-heart-fill" fill="currentColor" />
        </span>
        {failed ? 'Retry likes' : liked ? 'Liked' : 'Like'}
        {displayedReaction && <span className="like-count">{displayedReaction.count}</span>}
      </button>
      <output className={error ? 'like-message' : 'sr-only'}>{error || announcement}</output>
    </>
  );
}
