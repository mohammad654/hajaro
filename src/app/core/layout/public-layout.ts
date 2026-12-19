import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ScrollTopButton } from '../../shared/ui/scroll-top-button';
import { WhatsappButton } from '../../shared/ui/whatsapp-button';
import { SiteFooter } from './site-footer/site-footer';
import { SiteHeader } from './site-header/site-header';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, SiteHeader, SiteFooter, WhatsappButton, ScrollTopButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- While the phone menu covers the page, everything behind it is out of reach. -->
    <app-site-header #header />
    <main id="main" tabindex="-1" [inert]="header.mobileOpen()">
      <router-outlet />
    </main>
    <div [inert]="header.mobileOpen()">
      @defer (hydrate on viewport) {
        <app-site-footer />
      }
    </div>
    <aside i18n-aria-label aria-label="Quick contact" [inert]="header.mobileOpen()">
      <app-whatsapp-button />
      <app-scroll-top-button />
    </aside>
  `,
  styles: `
    main {
      display: block;
      min-height: 60vh;
      outline: none;
    }
  `,
})
export class PublicLayout {}
