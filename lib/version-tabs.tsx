import { FlaskConical, Tag } from 'lucide-react';
import type { LayoutTab } from 'fumadocs-ui/layouts/shared';

/**
 * `main` and `dev` are deployed as two separate builds on one Pages site:
 *   main -> <site>/      dev -> <site>/dev/
 * (see .github/workflows/deploy.yaml)
 *
 * The tab for the current build uses an internal URL so Fumadocs marks it active.
 * The other build lives outside this app's `basePath`, so it needs an absolute URL.
 */
export type DocsChannel = 'main' | 'dev';

export const docsChannel: DocsChannel =
  process.env.NEXT_PUBLIC_DOCS_CHANNEL === 'dev' ? 'dev' : 'main';

/** Root of the combined Pages site, without trailing slash. */
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ui.gdgcloudhanoi.dev').replace(/\/$/, '');

const channels: Record<DocsChannel, Omit<LayoutTab, 'url'> & { path: string }> = {
  main: {
    title: 'main',
    description: 'Stable, released components',
    icon: <Tag />,
    path: '/docs',
  },
  dev: {
    title: 'dev',
    description: 'Preview of upcoming changes',
    icon: <FlaskConical />,
    path: '/dev/docs',
  },
};

export function getVersionTabs(): LayoutTab[] {
  return (Object.keys(channels) as DocsChannel[]).map((channel) => {
    const { path, ...tab } = channels[channel];

    if (channel === docsChannel) return { ...tab, url: '/docs' };

    return {
      ...tab,
      url: `${siteUrl}${path}`,
      // absolute URLs open in a new tab by default; this is the same site
      props: { target: '_self', rel: undefined },
    };
  });
}
