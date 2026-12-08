import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'UI';
export const registryUrl = 'https://ui.gdgcloudhanoi.dev/r';
export const registryNamespace = '@gdgcloudhanoi';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'gdgcloudhanoi',
  repo: 'ui',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
