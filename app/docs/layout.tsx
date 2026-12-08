import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { getVersionTabs } from '@/lib/version-tabs';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout tree={source.getPageTree()} tabs={getVersionTabs()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
