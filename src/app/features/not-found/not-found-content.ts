import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalePathPipe } from '../../core/i18n/current-locale';

@Component({
  selector: 'app-not-found-content',
  imports: [LocalePathPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section not-found">
      <div class="container container--narrow">
        <p class="not-found__code" aria-hidden="true">404</p>
        <h1>{{ heading() }}</h1>
        <p class="lead" i18n>
          The page you're looking for doesn't exist or has moved. Try one of these instead, or
          contact me if something is missing.
        </p>
        <div class="cluster">
          <a class="btn btn--primary" [routerLink]="backLink() | localePath">{{ backLabel() }}</a>
          <a class="btn" [routerLink]="'/' | localePath" i18n>Back to home</a>
          <a class="btn btn--ghost" [routerLink]="'/contact' | localePath" i18n>Contact me</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .not-found {
      text-align: center;
      min-height: 60vh;
      display: grid;
      align-items: center;
    }
    .not-found__code {
      font-family: var(--font-display);
      font-size: clamp(6rem, 4rem + 10vw, 12rem);
      font-weight: var(--fw-black);
      line-height: var(--lh-none);
      margin: 0;
      color: transparent;
      -webkit-text-stroke: var(--bw-thick) var(--c-accent-line);
    }
    .lead {
      margin-inline: auto;
    }
    .cluster {
      justify-content: center;
      margin-top: var(--sp-6);
    }
  `,
})
export class NotFoundContent {
  /** Full sentence, e.g. "This program doesn't exist", so it can be translated as a whole. */
  readonly heading = input($localize`This page took a rest day`);
  readonly backLink = input('/');
  readonly backLabel = input($localize`Go back`);
}
