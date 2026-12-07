import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MUSCLE_PREVIEW_PHOTOS } from '../../../core/data/photos.data';
import { LocalePathPipe } from '../../../core/i18n/current-locale';
import { MuscleId } from '../../../core/models';
import { AnatomyFigure } from '../../../shared/anatomy/anatomy-figure';
import { MediaFrame } from '../../../shared/ui/media-frame';
import { Section } from '../../../shared/ui/section';

const FRONT_FOCUS: readonly MuscleId[] = [
  'chest',
  'side-delts',
  'front-delts',
  'rectus-abdominis',
  'quadriceps',
];
const BACK_FOCUS: readonly MuscleId[] = ['lats', 'traps', 'glutes', 'hamstrings', 'rear-delts'];

@Component({
  selector: 'app-home-muscles',
  imports: [LocalePathPipe, RouterLink, AnatomyFigure, MediaFrame, Section],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section app-section alt aria-labelledby="muscles-title">
      <div class="split">
        <div class="muscles__figures" aria-hidden="true">
          <app-anatomy-figure view="front" [primary]="frontFocus" [animated]="true" />
          <app-anatomy-figure
            class="muscles__figure--back"
            view="back"
            [primary]="backFocus"
            [animated]="true"
          />
        </div>
        <div>
          <p class="eyebrow" i18n>Muscle Chart</p>
          <h2 id="muscles-title" i18n>Explore every muscle and how to train it</h2>
          <p class="lead" i18n>
            Pick a muscle on the chart to see what it does and which exercises train it.
          </p>
          <div class="muscles__photos">
            @for (photo of photos; track photo.src) {
              <app-media-frame
                [src]="photo.src"
                [alt]="photo.alt"
                ratio="1 / 1"
                sizes="(min-width: 1024px) 16vw, 33vw"
              />
            }
          </div>
          <a [routerLink]="'/muscle-chart' | localePath" class="link-arrow" i18n
            >Interactive muscle chart</a
          >
        </div>
      </div>
    </section>
  `,
  styles: `
    .muscles__figures {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--sp-2);
      max-width: 32.5rem;
      width: 100%;
      margin-inline: auto;
      padding-bottom: var(--sp-6);
    }
    .muscles__figure--back {
      transform: translateY(6%);
      opacity: 0.85;
    }
    /* Same treatment as the service card photos, so differently coloured sources match. */
    .muscles__photos {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: var(--sp-3);
      margin-block: var(--sp-5);
      filter: grayscale(1) contrast(1.05);
    }
  `,
})
export class HomeMuscles {
  protected readonly photos = MUSCLE_PREVIEW_PHOTOS;
  protected readonly frontFocus = FRONT_FOCUS;
  protected readonly backFocus = BACK_FOCUS;
}
