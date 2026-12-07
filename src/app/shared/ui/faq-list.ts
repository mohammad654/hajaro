import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FaqItem } from '../../core/models';

/**
 * Accessible FAQ accordion built on native <details>/<summary> — keyboard and screen-reader
 * friendly with no JavaScript. FAQPage structured data is intentionally not emitted: Google limits
 * FAQ rich results to authoritative government and health sites.
 */
@Component({
  selector: 'app-faq-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="faq">
      @for (item of items(); track item.id) {
        <details>
          <summary>
            <span>{{ item.question }}</span>
            <span class="faq__icon" aria-hidden="true"></span>
          </summary>
          <p>{{ item.answer }}</p>
        </details>
      }
    </div>
  `,
  styles: `
    .faq {
      border-top: var(--border);
    }
    details {
      border-bottom: var(--border);
    }
    summary {
      min-height: var(--tap);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--sp-4);
      padding: var(--sp-5) 0;
      font-weight: var(--fw-semibold);
      font-size: var(--fs-md);
      transition: color var(--dur-fast) var(--ease);
    }
    summary:hover,
    details[open] summary {
      color: var(--c-accent);
    }
    summary:active {
      opacity: 0.8;
    }
    .faq__icon {
      position: relative;
      width: 0.875rem;
      height: 0.875rem;
      flex-shrink: 0;
    }
    .faq__icon::before,
    .faq__icon::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      width: 100%;
      height: var(--bw-thick);
      background: var(--c-accent);
      transition: transform var(--dur) var(--ease);
    }
    .faq__icon::after {
      transform: rotate(90deg);
    }
    details[open] .faq__icon::after {
      transform: rotate(0deg);
    }
    p {
      color: var(--c-text-muted);
      padding-bottom: var(--sp-5);
      margin: 0;
      max-width: var(--measure);
    }
  `,
})
export class FaqList {
  readonly items = input.required<readonly FaqItem[]>();
}
