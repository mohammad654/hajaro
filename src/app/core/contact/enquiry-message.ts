import { COACHING_TYPE_LABELS, EXPERIENCE_LABELS, Option } from '../models';
import type { ContactRequest } from './contact-gateway';
import { GOAL_OPTIONS, PREFERRED_TIMES } from './enquiry-options';

const labelOf = (options: readonly Option[], value: string | undefined): string =>
  options.find((option) => option.value === value)?.label ?? value ?? '';

/** The enquiry written out as a chat message the visitor can still edit before sending. */
export function enquiryMessage(request: ContactRequest): string {
  const goals = request.goals.map((goal) => labelOf(GOAL_OPTIONS, goal)).join(', ');
  const training = COACHING_TYPE_LABELS[request.coachingType];
  const experience = EXPERIENCE_LABELS[request.experience];
  const time = labelOf(PREFERRED_TIMES, request.preferredTime);

  return [
    $localize`Hi Hajaro, I'm ${request.name}:NAME:.`,
    '',
    request.message,
    '',
    $localize`Goals: ${goals}:GOALS:`,
    $localize`Training: ${training}:TRAINING:`,
    $localize`Experience: ${experience}:EXPERIENCE:`,
    ...(request.context ? [request.context] : []),
    ...(request.wantsConsultation
      ? [$localize`I'd like a free intro. Best time for a call: ${time}:TIME:`]
      : []),
  ].join('\n');
}
