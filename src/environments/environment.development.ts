import { AppEnvironment } from './environment.model';

export const environment: AppEnvironment = {
  production: false,
  siteUrl: 'http://localhost:4200',
  apiBaseUrl: '/api',
  /** Same as production. Set to '/api/contact' to try the email route (needs SMTP in .env). */
  contactEndpoint: '',
  useMockApi: true,
  dataVersion: 1,
  /** `npm start` → Dutch on :4200, `npm run start:en` → English on :4201/en/ (`npm run start:all` runs both). */
  localeOrigins: { nl: 'http://localhost:4200', en: 'http://localhost:4201' },
  analytics: {
    gaMeasurementId: '',
    searchConsoleVerification: '',
  },
};
