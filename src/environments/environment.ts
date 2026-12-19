import { AppEnvironment } from './environment.model';

/**
 * Production environment.
 *
 * `useMockApi: true` keeps the platform fully functional without a backend: data is
 * seeded from `src/app/core/data` and changes are persisted in the visitor's browser.
 * Set it to `false` and provide `apiBaseUrl` once the coaching API is available —
 * every repository then switches to the HTTP adapter automatically.
 */
export const environment: AppEnvironment = {
  production: true,
  /** CHANGE when the site moves to its own domain, e.g. 'https://www.hajaro.nl' (see README). */
  siteUrl: 'https://mohammad654.github.io/hajaro',
  apiBaseUrl: '/api',
  /** GitHub Pages has no server. Set to '/api/contact' on a Node host with SMTP settings. */
  contactEndpoint: '',
  useMockApi: true,
  /** Bump when seed data changes shape so stale browser copies are discarded. */
  dataVersion: 1,
  analytics: {
    /** Google Analytics 4 measurement ID (e.g. "G-XXXXXXX"). Loaded only after consent. */
    gaMeasurementId: '',
    /** Google Search Console verification token. */
    searchConsoleVerification: '',
  },
};
