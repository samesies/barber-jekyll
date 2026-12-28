import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../consts';

export async function GET(context: { site: URL }) {
  const works = (await getCollection('works')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: works.map((w) => ({ title: w.data.title, pubDate: w.data.date, link: `/works/${w.id}/` })),
  });
}
