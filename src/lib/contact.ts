import site from '../data/site.json';

export const hasWhatsApp = !!site.whatsapp && !/x/i.test(site.whatsapp);

export function waLink(title?: string) {
  if (!hasWhatsApp) return null;
  const text = title
    ? `Merhaba, "${title}" eseri hakkında bilgi almak istiyorum.`
    : 'Merhaba, eserleriniz hakkında bilgi almak istiyorum.';
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
