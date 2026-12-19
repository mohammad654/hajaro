import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { LocationStrategy } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ArticleStore } from '../../core/data-access/article.store';
import { ARTICLE_CATEGORY_LABELS, ArticleCategory } from '../../core/models';
import { injectNotFoundStatus } from '../../core/seo/http-status';
import { SeoService } from '../../core/seo/seo.service';
import { ArticleCard } from '../../shared/cards/article-card';
import { CtaSection } from '../../shared/ui/cta-section';
import { toOptions } from '../../shared/forms/options';
import { PageHero } from '../../shared/ui/page-hero';
import { Paginator, paginate } from '../../shared/ui/paginator';
import { Section } from '../../shared/ui/section';
import { LocalePathPipe, canonicalSlug, lp } from '../../core/i18n/current-locale';

const PAGE_SIZE = 9;

@Component({
  selector: 'app-blog-page',
  imports: [LocalePathPipe, RouterLink, PageHero, ArticleCard, Paginator, CtaSection, Section],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-hero
      [heading]="pageTitle()"
      i18n-lead
      lead="Practical articles on strength training, building muscle and eating for performance, written by a coach who trains every day."
      [breadcrumbs]="crumbs()"
      imageSrc="images/home/dumbbells-apples-clipboard-flat-lay-large.webp"
      imagePosition="center 50%"
    />

    <section app-section tight>
      <nav class="chip-row" i18n-aria-label aria-label="Blog categories">
        @for (chip of chips(); track chip.path) {
          @let active = activeKey() === chip.key;
          <a
            class="chip"
            [attr.href]="chip.href"
            (click)="go($event, chip.path)"
            [class.is-active]="active"
            [attr.aria-current]="active ? 'page' : null"
            >{{ chip.label }}</a
          >
        }
      </nav>

      @if (visible().length) {
        <h2 class="visually-hidden" i18n>Articles</h2>
        <div class="grid grid--3 reveal-group">
          @for (article of visible(); track article.id) {
            <app-article-card [article]="article" />
          }
        </div>
        <app-paginator
          [page]="page()"
          [pageSize]="pageSize"
          [total]="filtered().length"
          (pageChange)="page.set($event)"
        />
      } @else {
        <div class="card empty-state">
          <h2 i18n>No articles in this category yet</h2>
          <p class="text-muted" i18n>Have a look at all articles in the meantime.</p>
          <a class="btn" [routerLink]="'/blog' | localePath" i18n>All articles</a>
        </div>
      }
    </section>

    @defer (hydrate on viewport) {
      <app-cta-section
        i18n-eyebrow
        eyebrow="Put it into practice"
        i18n-heading
        heading="Want a plan instead of more reading?"
        i18n-text
        text="I turn what you read into a plan written for you, with feedback every week."
      />
    }
  `,
})
export class BlogPage {
  private readonly articles = inject(ArticleStore);
  private readonly seo = inject(SeoService);
  private readonly markNotFound = injectNotFoundStatus();
  private readonly router = inject(Router);
  private readonly locationStrategy = inject(LocationStrategy);

  /** Route param on /blog/category/:category (public, per-language slug); undefined on /blog. */
  readonly categoryParam = input<string | undefined>(undefined, { alias: 'category' });
  /** Canonical category key. */
  protected readonly category = computed(() => {
    const param = this.categoryParam();
    return param === undefined ? undefined : canonicalSlug(param);
  });

  protected readonly pageSize = PAGE_SIZE;
  /** Back to the first page whenever the category changes. */
  protected readonly page = linkedSignal({ source: () => this.category(), computation: () => 1 });

  /** "All" plus one chip per category that has articles; the key is '' for all articles. */
  protected readonly chips = computed(() =>
    [
      { key: '', label: $localize`All`, path: '/blog' },
      ...toOptions(ARTICLE_CATEGORY_LABELS)
        .filter((c) => this.articles.byCategory(c.value).length > 0)
        .map((c) => ({ key: c.value, label: c.label, path: `/blog/category/${c.value}` })),
    ].map((chip) => ({ ...chip, href: this.locationStrategy.prepareExternalUrl(lp(chip.path)) })),
  );
  protected readonly activeKey = computed(() => this.category() ?? '');

  /** Category chips switch the list without jumping back to the top of the page. */
  protected go(event: MouseEvent, canonicalPath: string): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    void this.router.navigateByUrl(lp(canonicalPath), { scroll: 'manual' });
  }

  protected readonly categoryLabel = computed(() => {
    const c = this.category();
    return c ? (ARTICLE_CATEGORY_LABELS[c as ArticleCategory] ?? '') : '';
  });

  protected readonly filtered = computed(() => {
    const c = this.category();
    return c ? this.articles.byCategory(c as ArticleCategory) : this.articles.published();
  });
  protected readonly visible = computed(() => paginate(this.filtered(), this.page(), PAGE_SIZE));

  protected readonly pageTitle = computed(() => {
    const label = this.categoryLabel();
    return label
      ? $localize`Articles about ${label}:CATEGORY:`
      : $localize`Training and nutrition blog`;
  });

  protected readonly crumbs = computed(() => {
    const base = [{ label: $localize`Blog`, url: '/blog' }];
    const c = this.category();
    return c && this.categoryLabel()
      ? [...base, { label: this.categoryLabel(), url: `/blog/category/${c}` }]
      : base;
  });

  constructor() {
    effect(() => {
      const c = this.category();
      if (c && !this.categoryLabel()) {
        this.markNotFound();
        this.seo.update({
          title: $localize`Category not found`,
          description: $localize`This blog category doesn't exist.`,
          noindex: true,
        });
        return;
      }
      this.seo.update(
        c
          ? {
              title: this.pageTitle(),
              description: $localize`Practical articles about ${this.categoryLabel().toLowerCase()}:CATEGORY: for people who lift: what works, and how to apply it.`,
              path: `/blog/category/${c}`,
              noindex: this.filtered().length === 0,
            }
          : {
              title: $localize`Training & Nutrition Blog`,
              description: $localize`Practical articles on strength training, muscle building and eating for performance, written by a coach who trains daily.`,
              path: '/blog',
            },
      );
    });
  }
}
