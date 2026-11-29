'use client';
import { useCallback, useSyncExternalStore, useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../lib/site';
import { services } from '../lib/services';
import { prepareEnquiry } from '../lib/enquiry';
import { CopyEmail } from './CopyEmail';
import { EnquiryChallenge } from './EnquiryChallenge';
const subscribeToHydration = () => () => {};
const clientReady = () => true;
const serverReady = () => false;
export function EnquiryForm({
  siteKey = null,
  project,
}: {
  siteKey?: string | null;
  project?: { slug: string; name: string };
} = {}) {
  const ready = useSyncExternalStore(subscribeToHydration, clientReady, serverReady);
  const [draft, setDraft] = useState<string | null>(null);
  const [useDraft, setUseDraft] = useState(false);
  const [token, setToken] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');
  const [challengeError, setChallengeError] = useState(false);
  const publicKey = useDraft ? null : siteKey;
  const onToken = useCallback((value: string) => {
    setToken(value);
    setChallengeError(false);
  }, []);
  const onChallengeError = useCallback(() => {
    setToken('');
    setChallengeError(true);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const service = String(data.get('service') || '');
    const input = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      details: String(data.get('details') || '').trim(),
      service,
      timeline: String(data.get('timeline') || '').trim(),
      project: project?.slug || '',
    };

    if (!publicKey) {
      setDraft(
        prepareEnquiry(profile.email, {
          ...input,
          service: services.find((option) => option.id === service)?.title || '',
        }),
      );
      return;
    }
    if (!token) return;
    setPending(true);
    setMessage('');
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...input, token }),
      });
      const result = (await response.json()) as { message?: string };
      if (response.ok) form.reset();
      setMessage(result.message || 'We couldn’t confirm delivery. Please try again.');
    } catch {
      setMessage('We couldn’t confirm delivery. Try again or use the email draft.');
    } finally {
      setToken('');
      setAttempt((value) => value + 1);
      setPending(false);
    }
  }
  return (
    <div className="enquiry-layout" id="enquiry">
      <div className="enquiry-intro">
        <h2>
          Tell me what
          <br />
          you’re building.
        </h2>
        <p>
          A few sentences about the product, the challenge, and the help you need are enough to
          start.
        </p>
        <p>Prefer a direct email?</p>
        <div className="enquiry-direct">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <CopyEmail email={profile.email} />
        </div>
      </div>
      <form
        className="enquiry-form"
        method="post"
        onSubmit={(event) => void submit(event)}
        onChange={() => setDraft(null)}
      >
        {project && (
          <p className="enquiry-context">
            Discussing work like <strong>{project.name}</strong>
          </p>
        )}
        <div className="enquiry-fields">
          <div className="form-field">
            <label htmlFor="enquiry-name">Your name</label>
            <input
              disabled={!ready || pending}
              id="enquiry-name"
              name="name"
              autoComplete="name"
              required
              maxLength={100}
            />
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-email">Your email</label>
            <input
              disabled={!ready || pending}
              id="enquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
            />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="enquiry-service">
            What kind of help? <span>Optional</span>
          </label>
          <select disabled={!ready || pending} id="enquiry-service" name="service" defaultValue="">
            <option value="">Let’s figure it out together</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="enquiry-details">What are you working on?</label>
          <textarea
            disabled={!ready || pending}
            id="enquiry-details"
            name="details"
            required
            minLength={20}
            maxLength={2000}
            rows={5}
            placeholder="The product, what needs to change, and where you could use help."
            aria-describedby="enquiry-details-hint"
          />
          <p id="enquiry-details-hint" className="field-hint">
            Please use at least 20 characters. No detailed brief needed.
          </p>
        </div>
        <div className="form-field">
          <label htmlFor="enquiry-timeline">
            Timing or constraints <span>Optional</span>
          </label>
          <input
            disabled={!ready || pending}
            id="enquiry-timeline"
            name="timeline"
            maxLength={200}
            placeholder="A target date, budget range, or something I should know."
          />
        </div>
        {publicKey && ready && (
          <EnquiryChallenge
            siteKey={publicKey}
            attempt={attempt}
            onToken={onToken}
            onError={onChallengeError}
          />
        )}
        {publicKey && challengeError && (
          <output className="field-hint">
            Verification couldn’t load. You can use the email draft below.
          </output>
        )}
        <div className="enquiry-actions">
          <button
            className="button primary"
            type="submit"
            disabled={!ready || pending || (!!publicKey && !token)}
          >
            {pending ? 'Sending…' : publicKey ? 'Send enquiry' : 'Prepare email draft'}
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          {publicKey && (
            <button
              className="text-link"
              type="button"
              disabled={pending}
              onClick={() => {
                setUseDraft(true);
                setMessage('');
              }}
            >
              Use an email draft
            </button>
          )}
        </div>
        <p className="field-hint">
          {publicKey
            ? 'Your details are sent to my inbox so I can reply.'
            : 'Your details stay here until you open the draft in your email app.'}
        </p>
        <noscript>
          <p>Please use the direct email address to get in touch.</p>
        </noscript>
        <div className="enquiry-result" aria-live="polite">
          {message && <p>{message}</p>}
          {draft && (
            <>
              <p>
                Your draft is ready. Review it in your email app, then send it when you’re ready.
              </p>
              <a
                className="text-link"
                href={draft}
                ref={(node) => {
                  node?.focus();
                }}
              >
                Open email draft
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <p className="field-hint">
                Nothing has been sent. If an email app doesn’t open, use the direct address above.
              </p>
            </>
          )}
        </div>
      </form>
    </div>
  );
}
