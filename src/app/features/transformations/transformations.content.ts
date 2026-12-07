import { TextItem } from '../../core/models';

/** How client results are shared: the promises behind the results page. */
export const RESULTS_PRINCIPLES: readonly TextItem[] = [
  {
    title: $localize`Written permission, every time`,
    text: $localize`Photos and stories only go online with the client's written permission, and come down quickly when they ask.`,
  },
  {
    title: $localize`Not edited`,
    text: $localize`Photos are not retouched to make results look bigger. Light, pose and timing are kept as similar as possible.`,
  },
  {
    title: $localize`With context`,
    text: $localize`Each story shows the goal, how long it took and what the client did, because results depend on the person.`,
  },
  {
    title: $localize`Private unless chosen otherwise`,
    text: $localize`Clients decide whether their face is shown and which name is used. Progress photos stay private unless they say otherwise.`,
  },
];
