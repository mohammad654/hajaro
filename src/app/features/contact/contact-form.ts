import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { ApiError } from '../../core/api/api-error';
import { SITE_CONFIG } from '../../core/config/site.config';
import { ContactGateway, ContactRequest } from '../../core/contact/contact-gateway';
import { enquiryMessage } from '../../core/contact/enquiry-message';
import { GOAL_OPTIONS, PREFERRED_TIMES } from '../../core/contact/enquiry-options';
import { whatsappHref } from '../../core/contact/whatsapp';
import { CURRENT_LOCALE, LocalePathPipe } from '../../core/i18n/current-locale';
import { PackageStore } from '../../core/data-access/package.store';
import { ProgramStore } from '../../core/data-access/program.store';
import { ServiceCatalogStore } from '../../core/data-access/service-catalog.store';
import {
  COACHING_TYPE_LABELS,
  CoachingType,
  EXPERIENCE_LABELS,
  ExperienceLevel,
} from '../../core/models';
import { FieldError } from '../../shared/forms/field-error';
import { toOptions } from '../../shared/forms/options';
import { phoneValidator } from '../../shared/forms/validation-messages';
import { Icon } from '../../shared/ui/icon/icon';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

/** What went wrong. The form stays filled in, and the alert offers WhatsApp as the other way. */
function sendErrorMessage(status: number): string {
  switch (status) {
    case 400:
      return $localize`Some details could not be accepted. Check the fields and send the form again.`;
    case 429:
      return $localize`You sent several messages in a short time. Wait a few minutes before you try again.`;
    case 0:
      return $localize`Your message was not sent because there is no connection. Check your internet connection and try again.`;
    default:
      return $localize`Your message could not be sent right now. Try again later.`;
  }
}

/** Removes control characters and trims user input before it leaves the browser. */
const clean = (value: string) =>
  value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();

@Component({
  selector: 'app-contact-form',
  imports: [LocalePathPipe, ReactiveFormsModule, RouterLink, FieldError, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss',
})
export class ContactForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly gateway = inject(ContactGateway);
  private readonly packages = inject(PackageStore);
  private readonly services = inject(ServiceCatalogStore);
  private readonly programs = inject(ProgramStore);
  private readonly destroyRef = inject(DestroyRef);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Context from query params (?package=…, ?service=…, ?program=…). */
  readonly packageId = input<string | undefined>(undefined);
  readonly serviceSlug = input<string | undefined>(undefined);
  readonly programSlug = input<string | undefined>(undefined);

  protected readonly coachingTypes = toOptions(COACHING_TYPE_LABELS);
  protected readonly experienceLevels = toOptions(EXPERIENCE_LABELS);
  protected readonly preferredTimes = PREFERRED_TIMES;
  protected readonly responseTime = SITE_CONFIG.contact.responseTime;
  /** The visitor finishes in WhatsApp, so the form needs no email address or phone number. */
  protected readonly viaWhatsapp = this.gateway.channel === 'whatsapp';

  protected readonly state = signal<FormState>('idle');
  /** Mirrors the goals control, so the checkboxes can show their state without template logic. */
  private readonly selectedGoals = signal<readonly string[]>([]);
  protected readonly goalChoices = computed(() =>
    GOAL_OPTIONS.map((goal) => ({ ...goal, checked: this.selectedGoals().includes(goal.value) })),
  );
  protected readonly errorMessage = signal('');
  protected readonly submittedName = signal('');
  /** The last enquiry as a WhatsApp link: the way out when sending fails or no tab opened. */
  protected readonly whatsappLink = signal('');

  protected readonly form = this.fb.group({
    name: this.fb.control('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(80),
    ]),
    email: this.fb.control('', [Validators.required, Validators.email, Validators.maxLength(120)]),
    phone: this.fb.control('', [phoneValidator]),
    goals: this.fb.control<string[]>([], [Validators.required]),
    coachingType: this.fb.control<CoachingType>('not-sure'),
    experience: this.fb.control<ExperienceLevel>('beginner'),
    message: this.fb.control('', [
      Validators.required,
      Validators.minLength(20),
      Validators.maxLength(2000),
    ]),
    wantsConsultation: this.fb.control(true),
    preferredTime: this.fb.control('flexible'),
    consent: this.fb.control(false, [Validators.requiredTrue]),
    /** Honeypot: hidden from people, often filled by bots. */
    website: this.fb.control(''),
  });

  protected readonly contextLabel = computed(() => {
    const pkg = this.packages.get(this.packageId());
    if (pkg) return $localize`Package: ${pkg.name}:NAME:`;
    const service = this.services.bySlug(this.serviceSlug() ?? '');
    if (service) return $localize`Service: ${service.name}:NAME:`;
    const program = this.programs.bySlug(this.programSlug() ?? '');
    if (program) return $localize`Program: ${program.name}:NAME:`;
    return '';
  });

  /** The coaching type that goes with the page the visitor came from. */
  private readonly suggestedType = computed<CoachingType | null>(() => {
    const service = this.services.bySlug(this.serviceSlug() ?? '');
    if (
      service?.slug === 'competition-preparation' ||
      service?.slug === 'posing-coaching' ||
      this.packageId() === 'competition-preparation'
    ) {
      return 'competition-prep';
    }
    return service && service.delivery !== 'hybrid' ? service.delivery : null;
  });

  constructor() {
    const { email, phone, coachingType } = this.form.controls;
    if (this.viaWhatsapp) {
      email.disable();
      phone.disable();
    }
    // The context arrives after hydration; it never overrides a choice the visitor already made.
    effect(() => {
      const type = this.suggestedType();
      if (type && coachingType.pristine) coachingType.setValue(type);
    });
  }

  protected toggleGoal(goal: string, checked: boolean): void {
    const control = this.form.controls.goals;
    const next = checked ? [...control.value, goal] : control.value.filter((g) => g !== goal);
    control.setValue(next);
    control.markAsTouched();
    this.selectedGoals.set(next);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focusAfterRender('input.ng-invalid, textarea.ng-invalid, input[aria-invalid="true"]');
      return;
    }
    const v = this.form.getRawValue();
    if (v.website) {
      // Silently accept bot submissions without storing them.
      this.state.set('success');
      return;
    }

    const context = this.contextLabel();
    const request: ContactRequest = {
      name: clean(v.name),
      ...(v.email ? { email: clean(v.email).toLowerCase() } : {}),
      ...(v.phone ? { phone: clean(v.phone) } : {}),
      goals: v.goals,
      coachingType: v.coachingType,
      experience: v.experience,
      message: clean(v.message),
      wantsConsultation: v.wantsConsultation,
      ...(v.wantsConsultation ? { preferredTime: v.preferredTime } : {}),
      ...(context ? { context } : {}),
      language: CURRENT_LOCALE.code,
      website: v.website,
    };

    this.whatsappLink.set(whatsappHref(enquiryMessage(request)));
    this.state.set('submitting');
    this.gateway
      .send(request)
      .pipe(
        finalize(() => this.state() === 'submitting' && this.state.set('idle')),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => {
          this.submittedName.set(request.name.split(' ')[0]);
          this.state.set('success');
          // The form stays filled in on errors, so nothing typed is lost; clear it only on success.
          this.form.reset();
          this.selectedGoals.set([]);
          this.focusAfterRender('.success h2');
        },
        error: (error: unknown) => {
          this.errorMessage.set(sendErrorMessage(error instanceof ApiError ? error.status : 0));
          this.state.set('error');
        },
      });
  }

  protected reset(): void {
    this.state.set('idle');
  }

  /** Moves focus to the first field with an error, or to the result, once it has rendered. */
  private focusAfterRender(selector: string): void {
    setTimeout(() => this.host.nativeElement.querySelector<HTMLElement>(selector)?.focus());
  }
}
