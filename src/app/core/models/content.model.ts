/** A photo shown on the site. `position` is the CSS object-position used for its crop. */
export interface Photo {
  readonly src: string;
  readonly alt: string;
  readonly position?: string;
}

/** One step of a sequence (how coaching works, what happens next). */
export interface ProcessStep {
  readonly title: string;
  readonly description: string;
}

/** A short titled text, optionally with an icon from the icon set. */
export interface TextItem {
  readonly title: string;
  readonly text: string;
  readonly icon?: string;
}
