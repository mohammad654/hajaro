/** Search engines cut a description off after about this many characters. */
const MAX_LENGTH = 160;

/** `lead`, followed by the sentences of `more` that still fit, so a short lead fills the snippet. */
export function metaDescription(lead: string, more: string): string {
  let description = lead;
  for (const sentence of more.match(/.+?[.!?](?=\s|$)/g) ?? []) {
    const longer = `${description} ${sentence.trim()}`;
    if (longer.length <= MAX_LENGTH) description = longer;
  }
  return description;
}
