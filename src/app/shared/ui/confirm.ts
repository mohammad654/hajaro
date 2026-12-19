/** Asks before something that cannot be undone. Call it from an event handler (browser only). */
export function confirmAction(question: string): boolean {
  return window.confirm(question);
}
