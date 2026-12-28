import Image from 'next/image';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2">
          <Image src="/gdgcloudhanoi.png" alt="GDG Cloud Hanoi" width={3646} height={759} priority className="h-6 w-auto" />
          <span className="text-mute font-medium">/</span>
          <span className="font-medium">{appName}</span>
        </span>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
