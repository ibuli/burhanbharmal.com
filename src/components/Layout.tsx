import type { ReactNode } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
export function PendingView() {
  return (
    <output className="wrap page-loading" aria-label="Loading page">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-body" />
      <span className="sr-only">Loading content…</span>
    </output>
  );
}
