/** Breakpoint names from styles/_tokens.scss, published there as --bp-sm … --bp-xl. */
export type Breakpoint = 'sm' | 'md' | 'lg' | 'xl';

/**
 * Media query list matching from the given breakpoint up. The width is read from the design tokens,
 * so scripts and styles always switch at the same point. Browser only.
 */
export function mediaUp(win: Window, breakpoint: Breakpoint): MediaQueryList {
  const width = win
    .getComputedStyle(win.document.documentElement)
    .getPropertyValue(`--bp-${breakpoint}`)
    .trim();
  return win.matchMedia(`(min-width: ${width})`);
}
