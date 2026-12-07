import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TestimonialStore, TransformationStore } from '../../core/data-access/results.stores';
import { LocalePathPipe } from '../../core/i18n/current-locale';
import { applyPageSeo } from '../../core/seo/page-seo';
import { CtaSection } from '../../shared/ui/cta-section';
import { MediaFrame } from '../../shared/ui/media-frame';
import { PageHero } from '../../shared/ui/page-hero';
import { Section } from '../../shared/ui/section';
import { SectionHeading } from '../../shared/ui/section-heading';
import { RESULTS_PRINCIPLES } from './transformations.content';

@Component({
  selector: 'app-transformations-page',
  imports: [
    LocalePathPipe,
    RouterLink,
    DatePipe,
    PageHero,
    MediaFrame,
    CtaSection,
    Section,
    SectionHeading,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './transformations-page.html',
  styleUrl: './transformations-page.scss',
})
export class TransformationsPage {
  protected readonly transformations = inject(TransformationStore);
  protected readonly testimonials = inject(TestimonialStore);

  protected readonly breadcrumbs = [{ label: $localize`Results`, url: '/transformations' }];
  protected readonly principles = RESULTS_PRINCIPLES;

  constructor() {
    applyPageSeo('transformations', {
      title: $localize`Client Results & Progress`,
      description: $localize`Real progress from real clients, shared with permission. Results vary per person, depending on training, food and consistency.`,
    });
  }
}
