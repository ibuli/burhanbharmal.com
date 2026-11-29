import { useEffect, useRef } from 'react';
import { enquiryAction } from '../lib/enquiry';

type Turnstile = {
  render(
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      size: 'flexible';
      callback: (token: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
    },
  ): string;
  reset(id: string): void;
  remove(id: string): void;
};

const challengeWindow = () => window as Window & { turnstile?: Turnstile };
let loading: Promise<Turnstile> | undefined;

function loadChallenge() {
  const api = challengeWindow().turnstile;
  if (api) return Promise.resolve(api);
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    const fail = () => {
      script.remove();
      reject(new Error('Verification could not load'));
    };
    script.onload = () => {
      const widget = challengeWindow().turnstile;
      if (widget) resolve(widget);
      else fail();
    };
    script.onerror = fail;
    document.head.appendChild(script);
  }).catch((error) => {
    loading = undefined;
    throw error;
  });
  return loading;
}

export function EnquiryChallenge({
  siteKey,
  attempt,
  onToken,
  onError,
}: {
  siteKey: string;
  attempt: number;
  onToken: (token: string) => void;
  onError: () => void;
}) {
  const element = useRef<HTMLDivElement>(null);
  const widget = useRef<{ api: Turnstile; id: string } | null>(null);

  useEffect(() => {
    const container = element.current;
    if (!container) return;
    let mounted = true;
    void loadChallenge()
      .then((api) => {
        if (!mounted) return;
        widget.current = {
          api,
          id: api.render(container, {
            sitekey: siteKey,
            action: enquiryAction,
            size: 'flexible',
            callback: onToken,
            'expired-callback': () => onToken(''),
            'error-callback': onError,
          }),
        };
      })
      .catch(() => {
        if (mounted) onError();
      });
    return () => {
      mounted = false;
      if (widget.current) {
        widget.current.api.remove(widget.current.id);
        widget.current = null;
      }
    };
  }, [siteKey, onToken, onError]);

  useEffect(() => {
    if (widget.current) widget.current.api.reset(widget.current.id);
  }, [attempt]);

  return <div className="enquiry-challenge" ref={element} />;
}
