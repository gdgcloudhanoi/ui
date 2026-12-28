import Image from 'next/image';
import Link from 'next/link';
import { appName } from '@/lib/shared';
import { FacebookIcon, GitHubIcon, InstagramIcon, LinkedInIcon, XIcon } from '@/components/social';

// Same header as gdgcloudhanoi.dev (homepage/components/header.tsx), see DESIGN.md `primary-nav`.
const socials = [
  { Icon: GitHubIcon, href: 'https://github.com/gdgcloudhanoi' },
  { Icon: FacebookIcon, href: 'https://www.facebook.com/GDGCloudHanoi' },
  { Icon: InstagramIcon, href: 'https://www.instagram.com/gdg.cloudhanoi/' },
  { Icon: LinkedInIcon, href: 'https://www.linkedin.com/company/gdgcloudhanoi' },
  { Icon: XIcon, href: 'https://x.com/GDGCloudHanoi' },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-fd-border bg-fd-background text-fd-foreground">
      <nav className="flex h-20 items-center justify-between gap-4 px-6 font-medium lg:px-20">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/gdgcloudhanoi.png"
            alt="GDG Cloud Hanoi - Logo"
            width={3646}
            height={759}
            priority
            className="h-8 w-auto"
          />
          <span className="text-fd-muted-foreground">/</span>
          <span>{appName}</span>
        </Link>

        <div className="flex items-center gap-8">
          <ul className="hidden items-center gap-4 text-fd-muted-foreground md:flex">
            {socials.map(({ Icon, href }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-fd-foreground"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
