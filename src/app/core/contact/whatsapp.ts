import { SITE_CONFIG } from '../config/site.config';

/** Click-to-chat link (https://wa.me/<digits>?text=…) that opens a chat with the coach. */
export function whatsappHref(message: string = SITE_CONFIG.contact.whatsapp.message): string {
  const digits = SITE_CONFIG.contact.whatsapp.number.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
