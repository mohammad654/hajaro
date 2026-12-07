import { Signal } from '@angular/core';

export type ConsentChoice = 'granted' | 'denied';

/**
 * Visitor analytics with consent. The app depends on this abstraction only, so the provider
 * (Google Analytics, a privacy-first tool, or none) is chosen in app.config.ts.
 */
export abstract class Analytics {
  /** True while the visitor still has to accept or decline analytics. */
  abstract readonly needsConsent: Signal<boolean>;
  /** Call once in the browser, after hydration. */
  abstract init(): void;
  abstract setConsent(choice: ConsentChoice): void;
}
