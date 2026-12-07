import { Injectable, computed } from '@angular/core';
import { TRAINER_DEMO_PHOTO } from '../data/photos.data';
import { SITE_CONTENT } from '../data/site-content.data';
import { CredentialItem, Photo, SiteContent } from '../models';
import { EntityStore } from './entity-store';

/** Bracketed text marks copy the trainer still has to write; it is never shown publicly. */
const isWritten = (text: string) => !text.trim().startsWith('[');
const verified = (items: readonly CredentialItem[]) => items.filter((item) => item.verified);

@Injectable({ providedIn: 'root' })
export class SiteContentStore extends EntityStore<SiteContent> {
  readonly content = computed<SiteContent>(() => this.all()[0] ?? SITE_CONTENT[0]);

  /** The trainer's own photo, or a stock demo photo until one is set. */
  readonly trainerPhoto = computed<Photo>(() => {
    const { trainerPhotoUrl: src, trainerPhotoAlt: alt } = this.content();
    return src ? { src, alt: alt ?? '', position: 'center' } : TRAINER_DEMO_PHOTO;
  });

  readonly bio = computed(() => this.content().trainerBio.filter(isWritten));
  readonly journey = computed(() => this.content().trainerJourney.filter(isWritten));

  /** Only verified credentials are ever shown. */
  readonly qualifications = computed(() => verified(this.content().qualifications));
  readonly competitions = computed(() => verified(this.content().competitionHistory));
  readonly achievements = computed(() => verified(this.content().achievements));

  constructor() {
    super('site-content', SITE_CONTENT);
  }
}
