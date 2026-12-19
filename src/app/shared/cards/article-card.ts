import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { articlePhoto } from '../../core/data/photos.data';
import { LocalePathPipe } from '../../core/i18n/current-locale';
import { ARTICLE_CATEGORY_LABELS, Article, readingMinutes } from '../../core/models';
import { MediaFrame } from '../ui/media-frame';

@Component({
  selector: 'app-article-card',
  imports: [LocalePathPipe, RouterLink, DatePipe, MediaFrame],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="card card--interactive article-card">
      <app-media-frame
        [src]="photo()?.src"
        [alt]="photo()?.alt ?? ''"
        [position]="photo()?.position ?? 'center'"
        ratio="16 / 9"
        [monogram]="categoryLabel().slice(0, 1)"
        [caption]="categoryLabel()"
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
      />
      <div class="article-card__body">
        <p class="article-card__meta">
          <span class="badge badge--accent">{{ categoryLabel() }}</span>
          <time [attr.datetime]="article().publishedAt">{{
            article().publishedAt | date: 'mediumDate'
          }}</time>
          <span i18n>{{ minutes() }} min read</span>
        </p>
        <h3 class="card__title">
          <a class="card__link" [routerLink]="['/blog', article().slug] | localePath">{{
            article().title
          }}</a>
        </h3>
        <p class="text-muted text-small">{{ article().excerpt }}</p>
      </div>
    </article>
  `,
  styles: `
    /* The photo takes the card's top corners, so the card itself never clips its hover shadow. */
    .article-card {
      --frame-radius: calc(var(--radius-lg) - var(--bw)) calc(var(--radius-lg) - var(--bw)) 0 0;
      --frame-border: 0;
      padding: 0;
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    @media (prefers-reduced-motion: no-preference) {
      .article-card:hover,
      .article-card:focus-within {
        --frame-zoom: scale(1.04);
      }
    }
    .article-card__body {
      padding: var(--sp-5);
    }
    .article-card__meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--sp-2) var(--sp-3);
      font-size: var(--fs-xs);
      color: var(--c-text-subtle);
    }
  `,
})
export class ArticleCard {
  readonly article = input.required<Article>();
  protected readonly photo = computed(() => articlePhoto(this.article()));
  protected readonly minutes = computed(() => readingMinutes(this.article().body));
  protected readonly categoryLabel = computed(
    () => ARTICLE_CATEGORY_LABELS[this.article().category],
  );
}
