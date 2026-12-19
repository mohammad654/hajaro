import { environment } from '../../../environments/environment';
import { SITE_CONFIG } from '../../core/config/site.config';
import { ENABLED_LANGUAGES } from '../../core/i18n/locales';

export interface LegalSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

export interface LegalDocument {
  readonly title: string;
  readonly description: string;
  readonly updated: string;
  readonly intro: string;
  readonly sections: readonly LegalSection[];
}

const BUSINESS = SITE_CONFIG.legalName;
/** Where people can reach the coach about their data or these terms. */
const CONTACT = SITE_CONFIG.contact.email || SITE_CONFIG.contact.phone;
/** The policy only names what this site really does, so these follow the configuration. */
const HAS_ANALYTICS = !!environment.analytics.gaMeasurementId;
const HAS_LANGUAGE_COOKIE = ENABLED_LANGUAGES.length > 1;

/**
 * Template legal copy, translated with $localize. Have these documents (in both languages)
 * reviewed by a qualified legal professional for your jurisdiction before launch.
 */
export const LEGAL_DOCUMENTS: Readonly<Record<'privacy' | 'terms' | 'disclaimer', LegalDocument>> =
  {
    privacy: {
      title: $localize`Privacy Policy`,
      description: $localize`How ${BUSINESS}:BUSINESS: collects, uses and protects personal data, and your rights under the GDPR.`,
      updated: '2026-12-19',
      intro: $localize`${BUSINESS}:BUSINESS: ("we", "us") respects your privacy. This policy explains which personal data we process, why, and the rights you have under the EU General Data Protection Regulation (GDPR).`,
      sections: [
        {
          heading: $localize`Data we collect`,
          paragraphs: [
            $localize`Enquiry data: your name, contact details, training goals, experience and message when you contact us.`,
            $localize`Client data: profile details, training logs, body measurements, progress photos, check-ins and nutrition targets if you become a coaching client. Some of this (for example health information you choose to share) may be special-category data, which we process only with your explicit consent.`,
            HAS_ANALYTICS
              ? $localize`Technical data: the information needed to deliver the website securely. Analytics are only switched on with your consent.`
              : $localize`Technical data: the information needed to deliver the website securely. This website does not use analytics.`,
          ],
        },
        {
          heading: $localize`Why we use your data and on what legal basis`,
          paragraphs: [
            $localize`To answer enquiries and provide coaching (contract, or steps before a contract).`,
            $localize`To process health information needed for safe coaching (explicit consent).`,
            $localize`To meet legal and accounting obligations (legal obligation).`,
            ...(HAS_ANALYTICS
              ? [$localize`To improve the website with anonymised statistics (consent).`]
              : []),
          ],
        },
        {
          heading: $localize`Contact form`,
          paragraphs: [
            environment.contactEndpoint
              ? $localize`When you send the contact form, your message is delivered to us by email through our email provider. It is not stored on the website itself.`
              : $localize`The contact form opens WhatsApp with your message filled in. The website itself does not send or store it. Once you press send, your message goes through WhatsApp under WhatsApp's own privacy policy.`,
          ],
        },
        {
          heading: $localize`Cookies and storage in your browser`,
          paragraphs: [
            $localize`The workout planner saves your routines and workouts in your own browser. They are not sent to us, and you can delete them at any time by clearing the site's data.`,
            ...(HAS_LANGUAGE_COOKIE
              ? [
                  $localize`The website stores one functional cookie ("lang") when you choose a language, so the site opens in that language next time. It contains only the language code.`,
                ]
              : []),
            HAS_ANALYTICS
              ? $localize`Analytics cookies are only placed after you accept them in the cookie banner. You can change your choice at any time by clearing the site's cookies.`
              : $localize`This website does not place tracking or advertising cookies.`,
            $localize`Fonts are served from this website itself, so no data is sent to font providers.`,
          ],
        },
        {
          heading: $localize`Progress photos and client results`,
          paragraphs: [
            $localize`Progress photos are private to you and your coach. We only publish a result, photo or testimonial with your separate, written consent, which you can withdraw at any time. We then remove it quickly.`,
          ],
        },
        {
          heading: $localize`How long we keep data`,
          paragraphs: [
            $localize`Enquiries that do not lead to coaching are deleted within 12 months. Client records are kept for the duration of coaching and afterwards for as long as the law requires.`,
          ],
        },
        {
          heading: $localize`Sharing`,
          paragraphs: [
            $localize`We never sell your data. We work with carefully chosen processors (such as hosting and email providers) under data-processing agreements, and only as far as needed to provide our services.`,
          ],
        },
        {
          heading: $localize`Your rights`,
          paragraphs: [
            $localize`You have the right to access, correct, delete, restrict or object to the processing of your data, the right to data portability and the right to withdraw consent at any time. You can also file a complaint with your national data protection authority (in the Netherlands: the Autoriteit Persoonsgegevens).`,
            $localize`To use your rights, contact us at ${CONTACT}:CONTACT:. Clients can also request a data export or account deletion from their dashboard profile.`,
          ],
        },
        {
          heading: $localize`Security`,
          paragraphs: [
            $localize`Data is sent over encrypted connections (HTTPS). Access to client data is limited by role, and each client can only see their own information.`,
          ],
        },
      ],
    },
    terms: {
      title: $localize`Terms of Service`,
      description: $localize`Terms for using the ${BUSINESS}:BUSINESS: website, programs and coaching services.`,
      updated: '2026-11-01',
      intro: $localize`These terms apply to your use of this website and to any programs or coaching services bought from ${BUSINESS}:BUSINESS:.`,
      sections: [
        {
          heading: $localize`Services`,
          paragraphs: [
            $localize`Coaching packages and programs are described on the pricing and program pages. What exactly your package includes is confirmed in writing before you start.`,
          ],
        },
        {
          heading: $localize`Payment, renewal and cancellation`,
          paragraphs: [
            $localize`Monthly packages renew automatically until you cancel. You can cancel before your next billing date. Minimum terms, where they apply, are stated on the pricing page.`,
            $localize`Where consumer law gives you a right of withdrawal, this is explained when you buy.`,
          ],
        },
        {
          heading: $localize`Your responsibilities`,
          paragraphs: [
            $localize`You confirm that the information you give is correct, including relevant health information, and that you will get medical clearance when advised to.`,
            $localize`You are responsible for training safely, using suitable equipment and stopping any exercise that causes pain.`,
          ],
        },
        {
          heading: $localize`No guaranteed results`,
          paragraphs: [
            $localize`Results depend on many personal factors. We do not guarantee any specific outcome, such as a certain amount of weight loss or muscle gain.`,
          ],
        },
        {
          heading: $localize`Intellectual property`,
          paragraphs: [
            $localize`Programs, articles and materials are for your personal use only and may not be resold or shared.`,
          ],
        },
        {
          heading: $localize`Contact`,
          paragraphs: [$localize`Questions about these terms: ${CONTACT}:CONTACT:.`],
        },
      ],
    },
    disclaimer: {
      title: $localize`Health Disclaimer`,
      description: $localize`Important information about the educational nature of the content on this website.`,
      updated: '2026-11-01',
      intro: $localize`The content on this website, including programs, the exercise library, the muscle chart, calculators and articles, is general information for education only.`,
      sections: [
        {
          heading: $localize`Not medical advice`,
          paragraphs: [
            $localize`Nothing on this website is medical advice, diagnosis or treatment. Always talk to a doctor or other qualified healthcare professional before starting a new exercise or nutrition program, especially if you are pregnant, have a medical condition or injury, or take medication.`,
          ],
        },
        {
          heading: $localize`Risk of exercise`,
          paragraphs: [
            $localize`Strength training always carries some risk of injury. Use suitable weights, learn the right technique, warm up, and stop immediately if you feel pain, dizziness or shortness of breath.`,
          ],
        },
        {
          heading: $localize`Calculators`,
          paragraphs: [
            $localize`The calorie, macro, protein, BMI and water calculators give estimates based on population averages. They are for information only and are not personal medical or dietary advice.`,
          ],
        },
        {
          heading: $localize`Supplements`,
          paragraphs: [
            $localize`Supplements are discussed for education only. They are not medicines and are not meant to diagnose, treat, cure or prevent any disease.`,
          ],
        },
      ],
    },
  };
