import type { ReactNode } from 'react';
import { labels } from '@/content/site';

/** A link to another website: it opens in a new tab, so this site stays open. */
export function OutLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="link">
      {children}
      <span className="sr-only"> ({labels.newTab})</span>
    </a>
  );
}
