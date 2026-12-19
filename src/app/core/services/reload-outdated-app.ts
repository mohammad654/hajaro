import { Location } from '@angular/common';
import { DOCUMENT, inject } from '@angular/core';
import { NavigationError, Router } from '@angular/router';

/** How Chrome, Firefox and Safari report a script file that could not be loaded. */
const MISSING_SCRIPT = /dynamically imported module|importing a module script failed/i;

/**
 * A new release removes the script files of the old one, so a tab that was open during the release
 * cannot open pages it has not loaded yet. Loading the address from the server gets the new version.
 * Only after a first successful navigation: a page that fails while it starts must not keep reloading.
 */
export function reloadOutdatedApp({ error, url }: NavigationError): void {
  if (!inject(Router).navigated || !MISSING_SCRIPT.test(String(error))) return;
  const { location } = inject(DOCUMENT);
  const address = inject(Location).prepareExternalUrl(url);
  // Without a connection the error is the same. Then stay here, so nothing typed on the page is lost.
  fetch(address, { method: 'HEAD', cache: 'no-store' }).then(
    () => location.assign(address),
    () => undefined,
  );
}
