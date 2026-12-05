import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'eserler'>;

export async function getWorks(): Promise<Work[]> {
  return (await getCollection('eserler')).sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'tr'),
  );
}

export const upperTr = (s: string) => s.toLocaleUpperCase('tr-TR');
