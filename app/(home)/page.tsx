import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Code2, PackageOpen, Terminal } from 'lucide-react';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { cn } from '@/lib/cn';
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
  {
    icon: Terminal,
    title: 'Install with the shadcn CLI',
    description: `Register the ${registryNamespace} namespace once, then add any component by name.`,
  },
  {
    icon: Code2,
    title: 'Open code',
    description: 'You get the source file, not a package. Read it, change it, keep it.',
  },
  {
    icon: PackageOpen,
    title: 'Credited and licensed',
    description: 'Components adapted from other projects keep their license and link to the original authors.',
  },
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-6 pt-20 pb-12 text-center md:pt-28">
        <Link
          href="/docs/components/animated-theme-toggler"
          className="inline-flex items-center gap-2 rounded-full border bg-fd-secondary px-3 py-1 text-sm text-fd-secondary-foreground transition-colors hover:bg-fd-accent"
        >
          <span className="size-2 rounded-full bg-emerald-500" />
          New: Animated Theme Toggler
          <ArrowRight className="size-3.5" />
        </Link>
        <h1 className="text-4xl leading-tight font-semibold tracking-tight text-balance md:text-5xl">
          {title}
        </h1>
        <p className="max-w-2xl text-lg text-balance text-fd-muted-foreground">{description}</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link href="/docs/installation" className={cn(buttonVariants({ variant: 'primary' }), 'px-4')}>
            Get Started
          </Link>
          <Link href="/docs/components" className={cn(buttonVariants({ variant: 'secondary' }), 'px-4')}>
            View Components
          </Link>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-5xl gap-4 px-6 pb-12 md:grid-cols-5">
        <div className="flex flex-col rounded-xl border bg-fd-card md:col-span-3">
          <div className="border-b px-5 py-3 text-sm font-medium">Try it: toggle the theme</div>
          <div className="flex flex-1 items-center justify-center p-8">
            <AnimatedThemeTogglerVariants />
          </div>
        </div>
        <div className="flex flex-col gap-4 rounded-xl border bg-fd-card p-5 md:col-span-2">
          <div className="text-sm font-medium">Add it to your project</div>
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
      </section>

      <section className="mx-auto grid w-full max-w-5xl gap-6 px-6 pb-24 md:grid-cols-3">
        {features.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex flex-col gap-2">
            <Icon className="size-5 text-fd-muted-foreground" />
            <h2 className="font-medium">{title}</h2>
            <p className="text-sm text-fd-muted-foreground">{description}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
