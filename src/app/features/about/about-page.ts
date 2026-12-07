import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentStore } from '../../core/data-access/site-content.store';
import { LocalePathPipe } from '../../core/i18n/current-locale';
import { credentialDetail } from '../../core/models';
import { applyPageSeo } from '../../core/seo/page-seo';
import { CtaSection } from '../../shared/ui/cta-section';
import { Icon } from '../../shared/ui/icon/icon';
import { MediaFrame } from '../../shared/ui/media-frame';
import { PageHero } from '../../shared/ui/page-hero';
import { Section } from '../../shared/ui/section';
import { SectionHeading } from '../../shared/ui/section-heading';
import { ABOUT_REASONS, METHOD_ICONS } from './about.content';

@Component({
  selector: 'app-about-page',
  imports: [
    LocalePathPipe,
    RouterLink,
    PageHero,
    MediaFrame,
    CtaSection,
    Icon,
    Section,
    SectionHeading,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss',
})
export class AboutPage {
  private readonly site = inject(SiteContentStore);
  protected readonly content = this.site.content;
  protected readonly photo = this.site.trainerPhoto;
  protected readonly bio = this.site.bio;
  protected readonly journey = this.site.journey;
  protected readonly reasons = ABOUT_REASONS;
  protected readonly breadcrumbs = [{ label: $localize`About`, url: '/about' }];

  protected readonly methodSteps = computed(() =>
    this.content().methodology.map((step, i) => ({ ...step, icon: METHOD_ICONS[i] ?? 'check' })),
  );

  /** Verified credentials by kind; kinds without any are left out. */
  protected readonly credentialGroups = computed(() =>
    [
      { title: $localize`Qualifications and certificates`, items: this.site.qualifications() },
      { title: $localize`Competitions`, items: this.site.competitions() },
      { title: $localize`Achievements`, items: this.site.achievements() },
    ]
      .filter((group) => group.items.length > 0)
      .map((group) => ({
        title: group.title,
        items: group.items.map((item) => ({ title: item.title, detail: credentialDetail(item) })),
      })),
  );

  constructor() {
    applyPageSeo('about', {
      title: $localize`About the Coach`,
      description: $localize`Meet the bodybuilder and personal trainer behind Hajaro Coaching: how I train, what I believe in and who I work best with.`,
      type: 'profile',
    });
  }
}
