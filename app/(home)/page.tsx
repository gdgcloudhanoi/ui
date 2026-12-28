import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CircleCheckBig } from 'lucide-react';
import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { cn } from '@/lib/utils';
import { appName, registryNamespace } from '@/lib/shared';
import AnimatedThemeTogglerVariants from '@/components/demos/animated-theme-toggler-variants';

const title = 'Components for the GDG Cloud Hanoi community';
const description =
  'A shadcn-compatible registry of open-code React components. Add them with the CLI you already use, then make them your own.';

export const metadata: Metadata = {
  title: { absolute: `${appName} - ${title}` },
  description,
};

const features = [
  [
    'Install with the shadcn CLI',
    `Register the ${registryNamespace} namespace once, then add any component by name.`,
  ],
  ['Open code', 'You get the source file, not a package. Read it, change it, keep it.'],
  [
    'Credited and licensed',
    'Components adapted from other projects keep their license and link to the original authors.',
  ],
] as const;

const footerLinks = [
  { label: 'GitHub', href: 'https://github.com/gdgcloudhanoi' },
  { label: 'Facebook', href: 'https://www.facebook.com/GDGCloudHanoi' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/gdgcloudhanoi' },
  { label: 'Bevy', href: 'https://gdg.community.dev/gdg-cloud-hanoi/', meta: '[8K]' },
];

const button =
  'inline-flex h-9 items-center gap-2 rounded-lg px-5 text-base leading-8 font-medium outline-none focus-visible:ring-2 focus-visible:ring-fd-ring focus-visible:ring-offset-2';
const primaryButton = cn(button, 'bg-fd-primary text-fd-primary-foreground hover:bg-brand-hover active:bg-brand-active dark:hover:bg-fd-primary/90 dark:active:bg-fd-primary/80');
const secondaryButton = cn(button, 'border border-hairline-strong text-fd-foreground hover:bg-fd-muted');

const checkMark = <CircleCheckBig className="mt-1 size-4 shrink-0 text-fd-foreground" />;

function Section({ className, ...props }: React.ComponentProps<'section'>) {
  return (
    <section
      className={cn('border-t border-fd-border px-6 py-12 first:border-t-0 lg:px-20 lg:py-16', className)}
      {...props}
    />
  );
}

function SectionLabel({ className, ...props }: React.ComponentProps<'h2'>) {
  return <h2 className={cn('mb-4 font-bold text-fd-foreground', className)} {...props} />;
}

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col pb-20 text-base">
      <div className="mx-auto w-full max-w-frame border-fd-border lg:border lg:border-t-0">
        <Link
          href="/docs/components/lamp"
          className="group flex items-center justify-center gap-2 border-b border-fd-border bg-fd-muted px-6 py-2.5 text-center text-sm text-fd-muted-foreground transition-colors hover:bg-fd-accent lg:px-20"
        >
          New: Lamp, a pull-cord dark mode toggle
          <ArrowRight className="size-4 shrink-0 text-fd-primary transition-transform group-hover:translate-x-0.5" />
        </Link>

        <main>
          <Section className="py-16 lg:py-24">
            <p className="flex flex-wrap items-center gap-2 text-caption text-fd-muted-foreground">
              <span className="rounded-lg bg-surface-dark px-2 leading-6 text-on-dark dark:bg-fd-accent">
                Registry
              </span>
              {registryNamespace}
            </p>
            <h1 className="mt-4 max-w-2xl text-[28px] leading-normal font-bold md:text-display">{title}</h1>
            <p className="mt-2 max-w-xl text-fd-muted-foreground">{description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/docs/installation" className={primaryButton}>
                Get started
              </Link>
              <Link href="/docs/components" className={secondaryButton}>
                View components
              </Link>
            </div>
          </Section>

          <Section className="grid gap-12 lg:grid-cols-[1fr_400px]">
            <div className="flex min-w-0 flex-col">
              <SectionLabel>Try it: toggle the theme</SectionLabel>
              <div className="flex flex-1 items-center justify-center border border-fd-border p-8">
                <AnimatedThemeTogglerVariants />
              </div>
            </div>
            <div className="flex min-w-0 flex-col gap-4">
              <SectionLabel className="mb-0">Add it to your project</SectionLabel>
              <ServerCodeBlock
                lang="json"
                code={`// components.json\n{\n  "registries": {\n    "${registryNamespace}": "https://ui.gdgcloudhanoi.dev/r/{name}.json"\n  }\n}`}
                codeblock={{ className: 'my-0' }}
              />
              <ServerCodeBlock
                lang="bash"
                code={`npx shadcn@latest add ${registryNamespace}/animated-theme-toggler`}
                codeblock={{ className: 'my-0' }}
              />
            </div>
          </Section>

          <Section>
            <SectionLabel>Why this registry</SectionLabel>
            <ul>
              {features.map(([label, text]) => (
                <li key={label} className="flex gap-2 py-2 text-fd-muted-foreground">
                  {checkMark}
                  <div className="flex flex-col md:flex-row md:gap-2">
                    <span className="font-medium text-fd-foreground md:shrink-0">{label}</span>
                    <span>{text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Section>
        </main>

        <footer className="flex flex-wrap border-t border-fd-border max-lg:border-b min-[25rem]:flex-nowrap">
          {footerLinks.map(({ label, href, meta }) => (
            <div
              key={label}
              className="flex-[1_0_100%] border-fd-border text-center not-first:border-t min-[25rem]:flex-1 min-[25rem]:not-first:border-t-0 sm:not-first:border-l"
            >
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-8 transition-colors hover:bg-fd-muted"
              >
                {label}
                {meta && <span className="ml-1 text-fd-muted-foreground max-sm:hidden">{meta}</span>}
              </a>
            </div>
          ))}
        </footer>
      </div>

      <div className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-2 px-6 text-caption text-fd-muted-foreground">
        <span>GDG Cloud Hanoi UI</span>
      </div>
    </div>
  );
}
