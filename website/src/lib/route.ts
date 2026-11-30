// Hash routing: works on GitHub Pages without server rewrites.
import { useEffect, useState } from 'react';

export const PAGES = ['home', 'solutions', 'projects', 'roadmap', 'about', 'contact', 'privacy'] as const;
export type Page = (typeof PAGES)[number];

export function parse(hash = window.location.hash): Page {
  const head = hash.replace(/^#\/?/, '').split('/')[0];
  return (PAGES as readonly string[]).includes(head) ? (head as Page) : 'home';
}

export function useRoute(): Page {
  const [page, setPage] = useState<Page>(() => parse());
  useEffect(() => {
    const onHash = () => { setPage(parse()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return page;
}
