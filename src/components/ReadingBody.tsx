import { Check, Link2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export function ReadingBody({ html, url }: { html: string; url: string }) {
  const body = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const [headings, setHeadings] = useState<{ element: HTMLElement; label: string }[]>([]);
  const [copied, setCopied] = useState('');
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    const sections = Array.from(
      body.current?.querySelectorAll<HTMLElement>('h2[id], h3[id]') ?? [],
      (element) => {
        const label = element.textContent?.trim() || 'section';
        element.setAttribute('aria-label', label);
        return { element, label };
      },
    );
    setHeadings(sections);
    return () => window.clearTimeout(timer.current);
  }, [html]);

  async function copySection(heading: HTMLElement, label: string) {
    const link = `${url}#${encodeURIComponent(heading.id)}`;
    window.clearTimeout(timer.current);
    setAnnouncement('');
    setCopied('');
    try {
      await navigator.clipboard.writeText(link);
      setCopied(heading.id);
      setAnnouncement(`Link copied for ${label}.`);
      timer.current = window.setTimeout(() => setCopied(''), 1800);
    } catch {
      window.location.hash = heading.id;
      setAnnouncement('Section link is in the address bar.');
    }
  }

  return (
    <>
      <div ref={body} className="prose reading-body" dangerouslySetInnerHTML={{ __html: html }} />
      {headings.map(({ element, label }) =>
        createPortal(
          <button
            className="section-permalink"
            type="button"
            aria-label={`Copy link to ${label}`}
            title="Copy section link"
            data-copied={copied === element.id || undefined}
            onClick={() => void copySection(element, label)}
          >
            {copied === element.id ? (
              <Check size={18} aria-hidden="true" />
            ) : (
              <Link2 size={18} aria-hidden="true" />
            )}
          </button>,
          element,
          element.id,
        ),
      )}
      <output className="sr-only">{announcement}</output>
    </>
  );
}
