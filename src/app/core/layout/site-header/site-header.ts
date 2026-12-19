import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { mediaUp } from '../../config/breakpoints';
import { PRIMARY_NAV } from '../../config/navigation.config';
import { SITE_CONFIG } from '../../config/site.config';
import { AuthService } from '../../auth/auth.service';
import { ClientReady } from '../../services/client-ready';
import { scrolledPast } from '../../services/scrolled-past';
import { Icon } from '../../../shared/ui/icon/icon';
import { LanguageSwitcher } from '../../../shared/ui/language-switcher';
import { Logo } from '../../../shared/ui/logo';
import { LocalePathPipe } from '../../i18n/current-locale';
import { SITE_LOCALES } from '../../i18n/locales';

@Component({
  selector: 'app-site-header',
  imports: [LocalePathPipe, RouterLink, RouterLinkActive, Icon, LanguageSwitcher, Logo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
  host: {
    '(document:keydown.escape)': 'closeAll()',
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class SiteHeader {
  protected readonly showLanguageSwitcher = SITE_LOCALES.length > 1;
  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly auth = inject(AuthService);
  private readonly ready = inject(ClientReady).ready;
  /** Session state is browser-only; render it after hydration so prerendered HTML matches. */
  protected readonly sessionUser = computed(() => (this.ready() ? this.auth.user() : null));

  protected readonly nav = PRIMARY_NAV;
  protected readonly brand = SITE_CONFIG;
  protected readonly openDropdown = signal<string | null>(null);
  /** Public: the layout makes the page behind the open menu inert. */
  readonly mobileOpen = signal(false);
  protected readonly scrolled = scrolledPast(8);

  private readonly menuToggle = viewChild.required<ElementRef<HTMLButtonElement>>('menuToggle');

  constructor() {
    const destroyRef = inject(DestroyRef);
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(destroyRef),
      )
      .subscribe(() => this.closeAll(false));

    afterNextRender(() => {
      // The toggle is hidden from the desktop breakpoint up, so an open mobile menu would be stuck
      // open with the page scroll-locked; close it when we get there.
      const desktop = mediaUp(window, 'lg');
      const onBreakpoint = (e: MediaQueryListEvent) => e.matches && this.closeAll(false);
      desktop.addEventListener('change', onBreakpoint);
      destroyRef.onDestroy(() => desktop.removeEventListener('change', onBreakpoint));
    });
  }

  protected toggleDropdown(label: string): void {
    this.openDropdown.update((open) => (open === label ? null : label));
  }

  protected toggleMobile(): void {
    if (this.mobileOpen()) {
      this.closeAll();
      return;
    }
    this.mobileOpen.set(true);
    this.document.body.classList.add('is-scroll-locked');
  }

  /** `restoreFocus` puts the keyboard back on the button that opened the menu. */
  protected closeAll(restoreFocus = true): void {
    if (this.openDropdown()) {
      const trigger = this.host.nativeElement.querySelector<HTMLElement>(
        '.nav__trigger[aria-expanded="true"]',
      );
      this.openDropdown.set(null);
      if (restoreFocus) trigger?.focus();
    }
    if (this.mobileOpen()) {
      this.mobileOpen.set(false);
      this.document.body.classList.remove('is-scroll-locked');
      if (restoreFocus) this.menuToggle().nativeElement.focus();
    }
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) this.openDropdown.set(null);
  }

  /** Closes the dropdown once the keyboard moves on to something outside its menu item. */
  protected onFocusOut({ currentTarget, relatedTarget }: FocusEvent): void {
    if (relatedTarget instanceof Node && !(currentTarget as Node).contains(relatedTarget)) {
      this.openDropdown.set(null);
    }
  }
}
