import { ChangeDetectionStrategy, Component } from '@angular/core';
import { applyPageSeo } from '../../core/seo/page-seo';
import { CtaSection } from '../../shared/ui/cta-section';
import { HomeCoach } from './sections/home-coach';
import { HomeHero } from './sections/home-hero';
import { HomeMuscles } from './sections/home-muscles';
import { HomeProcess } from './sections/home-process';
import { HomeServices } from './sections/home-services';

/**
 * Short first-visit page: hero, services overview, how coaching works, trainer teaser, muscle
 * chart preview and one closing call to action. Everything else lives on its own page (programs,
 * results, pricing, blog, FAQ on the services page) and is reachable from the navigation.
 */
@Component({
  selector: 'app-home-page',
  imports: [HomeHero, HomeCoach, HomeServices, HomeProcess, HomeMuscles, CtaSection],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-home-hero />

    @defer (hydrate on viewport) {
      <app-home-services />
    }

    @defer (hydrate on viewport) {
      <app-home-process />
    }

    @defer (hydrate on viewport) {
      <app-home-coach />
    }

    @defer (hydrate on viewport) {
      <app-home-muscles />
    }

    @defer (hydrate on viewport) {
      <app-cta-section />
    }
  `,
})
export class HomePage {
  constructor() {
    applyPageSeo('home', {
      title: $localize`Personal Trainer & Bodybuilding Coach`,
      description: $localize`Strength training and bodybuilding coaching, in person and online. Clear plans, honest feedback, steady progress. Book a free intro.`,
      path: '/',
    });
  }
}
