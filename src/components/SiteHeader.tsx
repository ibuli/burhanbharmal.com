'use client';
import { Link, useRouterState } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { Wordmark } from './Wordmark';
const navigation = [
  ['/', 'Work'],
  ['/resume', 'Resume'],
  ['/articles', 'Articles'],
  ['/posts', 'Posts'],
] as const;
export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const current =
    pathname === '/' || pathname.startsWith('/work/')
      ? '/'
      : navigation.find(
          ([to]) => to !== '/' && (pathname === to || pathname.startsWith(`${to}/`)),
        )?.[0] || null;
  return (
    <>
      <div id="top" className="page-top" aria-hidden="true" />
      <header className="site-header">
        <div className="header-inner wrap">
          <Link className="identity" to="/">
            <Wordmark />
          </Link>
          <nav className="primary-navigation" aria-label="Main navigation">
            {navigation.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className="navigation-link"
                activeOptions={{ exact: true }}
                aria-current={current === to ? (pathname === to ? 'page' : 'true') : undefined}
                data-active={current === to || undefined}
              >
                <span>{label}</span>
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link
              className="header-contact"
              to="/work-with-me"
              aria-label="Work with me"
              aria-current={pathname === '/work-with-me' ? 'page' : undefined}
            >
              <span>Work with me</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>
    </>
  );
}
