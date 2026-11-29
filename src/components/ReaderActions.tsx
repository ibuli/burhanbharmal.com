import { Check, Copy, Share2 } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { SITE_URL } from '../lib/site';
import { LikeButton } from './LikeButton';

export function ReaderActions({
  kind,
  slug,
  title,
}: {
  kind: 'articles' | 'posts';
  slug: string;
  title: string;
}) {
  const url = `${SITE_URL}/${kind}/${slug}`;
  const [open, setOpen] = useState(false);
  const [nativeShare, setNativeShare] = useState(false);
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual' | 'unavailable'>('idle');
  const panelId = useId();
  const timer = useRef<number | undefined>(undefined);
  const fallback = useRef<HTMLInputElement>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (open && status === 'manual') {
      fallback.current?.focus();
      fallback.current?.select();
    }
  }, [open, status]);

  function toggleShare() {
    if (!open) {
      const canShare = typeof navigator.share === 'function';
      setNativeShare(canShare && (navigator.canShare?.({ title, url }) ?? true));
    }
    setOpen(!open);
  }

  async function copyLink() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(url);
      setStatus('copied');
      timer.current = window.setTimeout(() => setStatus('idle'), 3000);
    } catch {
      setStatus('manual');
    }
  }

  async function shareViaDevice() {
    try {
      await navigator.share({ title, url });
    } catch (error) {
      if (
        error instanceof DOMException &&
        ['AbortError', 'InvalidStateError'].includes(error.name)
      ) {
        return;
      }
      setStatus('unavailable');
    }
  }

  return (
    <div className="content-reaction">
      <LikeButton kind={kind} slug={slug} />
      <button
        className="button content-share"
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        data-umami-event="reader_share_clicked"
        onClick={toggleShare}
      >
        <Share2 size={20} aria-hidden="true" />
        Share
      </button>
      <div id={panelId} className="share-panel" hidden={!open}>
        <button className="button content-share" type="button" onClick={() => void copyLink()}>
          {status === 'copied' ? (
            <Check size={16} aria-hidden="true" />
          ) : (
            <Copy size={16} aria-hidden="true" />
          )}
          {status === 'copied' ? 'Link copied' : 'Copy link'}
        </button>
        {nativeShare && (
          <button
            className="button content-share"
            type="button"
            onClick={() => void shareViaDevice()}
          >
            <Share2 size={16} aria-hidden="true" />
            Share via device
          </button>
        )}
        <output className={status === 'unavailable' ? 'like-message' : 'sr-only'}>
          {status === 'copied'
            ? 'Link copied.'
            : status === 'unavailable'
              ? 'Device sharing is unavailable. You can still copy the link.'
              : ''}
        </output>
        {status === 'manual' && (
          <label className="share-fallback">
            Copy this link to share
            <input ref={fallback} readOnly value={url} />
          </label>
        )}
      </div>
    </div>
  );
}
