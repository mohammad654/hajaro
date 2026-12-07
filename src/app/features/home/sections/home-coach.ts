import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteContentStore } from '../../../core/data-access/site-content.store';
import { LocalePathPipe } from '../../../core/i18n/current-locale';
import { credentialDetail } from '../../../core/models';
import { MediaFrame } from '../../../shared/ui/media-frame';
import { Section } from '../../../shared/ui/section';

/** Trainer teaser: photo, short bio, and verified credentials or, until there are any, the method. */
@Component({
  selector: 'app-home-coach',
  imports: [LocalePathPipe, RouterLink, MediaFrame, Section],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section app-section aria-labelledby="coach-title">
      <div class="split">
        <app-media-frame
          [src]="photo().src"
          [alt]="photo().alt"
          [position]="photo().position ?? 'center'"
          ratio="4 / 5"
          [caption]="content().trainerName"
        />
        <div>
          <p class="eyebrow" i18n>Your coach</p>
          <h2 id="coach-title">{{ content().trainerName }}</h2>
          <p class="lead">{{ content().trainerShortBio }}</p>
          <ul class="accent-list coach__points">
            @for (point of points(); track point.title) {
              <li>
                <strong>{{ point.title }}</strong>
                <span>{{ point.detail }}</span>
              </li>
            }
          </ul>
          <a [routerLink]="'/about' | localePath" class="link-arrow" i18n>More about me</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .coach__points {
      margin-block: var(--sp-6);
    }
  `,
})
export class HomeCoach {
  private readonly site = inject(SiteContentStore);
  protected readonly content = this.site.content;
  protected readonly photo = this.site.trainerPhoto;

  /** Up to four verified credentials; the method steps until any are verified. */
  protected readonly points = computed(() => {
    const credentials = [...this.site.qualifications(), ...this.site.achievements()].slice(0, 4);
    if (!credentials.length) {
      return this.content().methodology.map((step) => ({
        title: step.title,
        detail: step.description,
      }));
    }
    return credentials.map((item) => ({ title: item.title, detail: credentialDetail(item) }));
  });
}
