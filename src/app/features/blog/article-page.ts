import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ArticleStore } from '../../core/data-access/article.store';
import { ARTICLE_CATEGORY_LABELS, ArticleBlock, readingMinutes } from '../../core/models';
import { injectNotFoundStatus } from '../../core/seo/http-status';
import { articleSchema } from '../../core/seo/schema.builders';
import { SeoService } from '../../core/seo/seo.service';
import { articlePhoto, articleShareImage } from '../../core/data/photos.data';
import { ArticleCard } from '../../shared/cards/article-card';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs';
import { CtaSection } from '../../shared/ui/cta-section';
import { MediaFrame } from '../../shared/ui/media-frame';
import { Section } from '../../shared/ui/section';
import { SectionHeading } from '../../shared/ui/section-heading';
import { NotFoundContent } from '../../shared/ui/not-found-content';
import { ShareLinks } from './share-links';
import { LocalePathPipe, canonicalSlug } from '../../core/i18n/current-locale';

type HeadingBlock = Extract<ArticleBlock, { type: 'h2' | 'h3' }>;

/** Uniform shape for rendering every block type without casts in the template. */
interface ViewBlock {
  readonly type: ArticleBlock['type'];
  readonly text?: string;
  readonly id?: string;
  readonly items?: readonly string[];
  readonly href?: string;
  /** Router path and query for internal links, parsed once instead of in the template. */
  readonly route?: { readonly path: string; readonly query: Record<string, string> };
}

/** Internal links use the router; anything else opens safely in a new tab. */
function internalRoute(href: string): ViewBlock['route'] {
  if (!href.startsWith('/') || href.startsWith('//')) return undefined;
  const [path, query = ''] = href.split('?');
  return { path, query: Object.fromEntries(new URLSearchParams(query)) };
}

@Component({
  selector: 'app-article-page',
  imports: [
    LocalePathPipe,
    RouterLink,
    DatePipe,
    Breadcrumbs,
    MediaFrame,
    ArticleCard,
    CtaSection,
    NotFoundContent,
    ShareLinks,
    Section,
    SectionHeading,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './article-page.html',
  styleUrl: './article-page.scss',
})
export class ArticlePage {
  private readonly articles = inject(ArticleStore);
  private readonly seo = inject(SeoService);
  private readonly markNotFound = injectNotFoundStatus();

  readonly slug = input.required<string>();

  protected readonly article = computed(() => this.articles.bySlug(canonicalSlug(this.slug())));
  protected readonly categoryLabel = computed(() => {
    const article = this.article();
    return article ? ARTICLE_CATEGORY_LABELS[article.category] : '';
  });
  protected readonly image = computed(() => {
    const article = this.article();
    return article ? articlePhoto(article) : null;
  });
  protected readonly minutes = computed(() => readingMinutes(this.article()?.body ?? []));
  protected readonly blocks = computed<readonly ViewBlock[]>(() =>
    (this.article()?.body ?? []).map((block: ViewBlock) =>
      block.href ? { ...block, route: internalRoute(block.href) } : block,
    ),
  );
  protected readonly toc = computed(
    () =>
      (this.article()?.body.filter((b) => b.type === 'h2' || b.type === 'h3') ??
        []) as HeadingBlock[],
  );
  protected readonly related = computed(() => {
    const a = this.article();
    return a ? this.articles.related(a) : [];
  });
  protected readonly breadcrumbs = computed(() => {
    const a = this.article();
    if (!a) return [];
    return [
      { label: $localize`Blog`, url: '/blog' },
      { label: ARTICLE_CATEGORY_LABELS[a.category], url: `/blog/category/${a.category}` },
      { label: a.title, url: `/blog/${a.slug}` },
    ];
  });
  protected readonly url = computed(() =>
    this.seo.absoluteUrl(`/blog/${canonicalSlug(this.slug())}`),
  );

  constructor() {
    effect(() => {
      const article = this.article();
      if (!article) {
        this.markNotFound();
        this.seo.update({
          title: $localize`Article not found`,
          description: $localize`This article doesn't exist or has moved.`,
          noindex: true,
        });
        return;
      }
      this.seo.update({
        title: article.seoTitle,
        description: article.metaDescription,
        path: `/blog/${article.slug}`,
        type: 'article',
        image: articleShareImage(article),
        imageAlt: articlePhoto(article)?.alt,
        publishedTime: article.publishedAt,
        modifiedTime: article.updatedAt,
      });
      this.seo.setPageSchema(
        'article',
        articleSchema((p) => this.seo.absoluteUrl(p), article),
      );
    });
  }
}
