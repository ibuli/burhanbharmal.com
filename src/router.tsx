import { createRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';
import { PendingView } from './components/Layout';
export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    scrollRestorationBehavior: 'instant',
    defaultViewTransition:
      typeof CSS !== 'undefined' &&
      CSS.supports('selector(:active-view-transition-type(page-navigation))')
        ? {
            types: ({ fromLocation, pathChanged }) =>
              fromLocation &&
              pathChanged &&
              matchMedia('(prefers-reduced-motion: no-preference)').matches
                ? ['page-navigation']
                : false,
          }
        : false,
    defaultPreload: 'intent',
    defaultPendingMs: 150,
    defaultPendingComponent: PendingView,
  });
}
declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
