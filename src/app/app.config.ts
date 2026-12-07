import { ApplicationConfig, ErrorHandler, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import {
  provideClientHydration,
  withEventReplay,
  withIncrementalHydration,
} from '@angular/platform-browser';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';
import { apiErrorInterceptor, credentialsInterceptor } from './core/api/http.interceptors';
import { GlobalErrorHandler } from './core/services/global-error-handler';
import { ContactGateway, HttpContactGateway } from './core/contact/contact-gateway';
import { Analytics } from './core/services/analytics';
import { GoogleAnalytics } from './core/services/google-analytics';

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: ErrorHandler, useClass: GlobalErrorHandler },
    // Swappable backends: the contact form and analytics depend only on these tokens.
    { provide: ContactGateway, useClass: HttpContactGateway },
    { provide: Analytics, useClass: GoogleAnalytics },
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: ({ transition }) => {
          if (prefersReducedMotion()) transition.skipTransition();
        },
      }),
    ),
    provideHttpClient(withFetch(), withInterceptors([credentialsInterceptor, apiErrorInterceptor])),
    provideClientHydration(withEventReplay(), withIncrementalHydration()),
  ],
};
