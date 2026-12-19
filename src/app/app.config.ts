import { ApplicationConfig, ErrorHandler, provideBrowserGlobalErrorListeners } from '@angular/core';
import { IMAGE_CONFIG, IMAGE_LOADER } from '@angular/common';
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
  withNavigationErrorHandler,
  withViewTransitions,
} from '@angular/router';
import { environment } from '../environments/environment';
import { routes } from './app.routes';
import { apiErrorInterceptor, credentialsInterceptor } from './core/api/http.interceptors';
import { PHOTO_WIDTHS, photoLoader } from './core/config/photo-loader';
import { GlobalErrorHandler } from './core/services/global-error-handler';
import {
  ContactGateway,
  HttpContactGateway,
  WhatsappContactGateway,
} from './core/contact/contact-gateway';
import { Analytics } from './core/services/analytics';
import { GoogleAnalytics } from './core/services/google-analytics';
import { reloadOutdatedApp } from './core/services/reload-outdated-app';

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: ErrorHandler, useClass: GlobalErrorHandler },
    // Swappable backends: the contact form and analytics depend only on these tokens.
    {
      provide: ContactGateway,
      useClass: environment.contactEndpoint ? HttpContactGateway : WhatsappContactGateway,
    },
    { provide: Analytics, useClass: GoogleAnalytics },
    { provide: IMAGE_LOADER, useValue: photoLoader },
    { provide: IMAGE_CONFIG, useValue: PHOTO_WIDTHS },
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      withNavigationErrorHandler(reloadOutdatedApp),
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
