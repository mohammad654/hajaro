import { HttpClient } from '@angular/common/http';
import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Observable, map, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CoachingType, ExperienceLevel } from '../models';
import { enquiryMessage } from './enquiry-message';
import { whatsappHref } from './whatsapp';

/** An enquiry from the contact form. */
export interface ContactRequest {
  readonly name: string;
  /** Left out on the WhatsApp route: the chat itself is the reply address. */
  readonly email?: string;
  readonly phone?: string;
  readonly goals: readonly string[];
  readonly coachingType: CoachingType;
  readonly experience: ExperienceLevel;
  readonly message: string;
  readonly wantsConsultation: boolean;
  readonly preferredTime?: string;
  /** What the visitor was looking at (package, service or program), if anything. */
  readonly context?: string;
  /** Language of the page the form was sent from, so the reply can be in the same language. */
  readonly language: string;
  /** Honeypot field, see the contact form. */
  readonly website: string;
}

/**
 * Delivers contact-form enquiries. The form depends on this abstraction only, so the delivery
 * channel (own server endpoint, WhatsApp, CRM, booking tool) can be swapped in app.config.ts.
 */
export abstract class ContactGateway {
  /** 'server': the message is sent for the visitor. 'whatsapp': the visitor sends it from the app. */
  abstract readonly channel: 'server' | 'whatsapp';
  abstract send(request: ContactRequest): Observable<void>;
}

/** Posts to the site's own server, which emails the enquiry (src/server/contact.ts). */
@Injectable()
export class HttpContactGateway extends ContactGateway {
  private readonly http = inject(HttpClient);
  readonly channel = 'server';

  send(request: ContactRequest): Observable<void> {
    return this.http.post(environment.contactEndpoint, request).pipe(map(() => undefined));
  }
}

/**
 * For a host without a server (GitHub Pages): opens WhatsApp with the enquiry written out. The
 * website itself sends and stores nothing.
 */
@Injectable()
export class WhatsappContactGateway extends ContactGateway {
  private readonly document = inject(DOCUMENT);
  readonly channel = 'whatsapp';

  /** Call it straight from the submit event, or the browser blocks the new tab. */
  send(request: ContactRequest): Observable<void> {
    const link = this.document.createElement('a');
    link.href = whatsappHref(enquiryMessage(request));
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
    return of(undefined);
  }
}
