# Contributing

## Adding a component

`button` is the reference for every file below.

1. **Component:** `components/ui/<name>.tsx`.
   - Import `cn` from `@/lib/utils`, never from `cn`.
   - Follow `DESIGN.md`. Use the tokens that change with the theme (`text-foreground`, `border-border`, `bg-muted`), so that dark mode works. No hex values and no shadows.
   - Forced colours (Windows high contrast) remove backgrounds, shadows and the colour of borders. A control that hides its outline needs `focus-visible:outline-hidden`, which brings it back there on focus. Show a state such as checked or current with something that remains, or with system colours such as `forced-colors:bg-[Highlight]`. In Chrome: DevTools, Rendering, "Emulate CSS media feature forced-colors".
   - Every animation stops with reduced motion (`motion-reduce:animate-none`).
   - Take data and actions through props. No API calls, server actions, Firebase, analytics, `next-intl` or types from an app.
   - Vietnamese text is the default value of a prop, so that apps can replace it.
2. **Registry:** append an item to `registry.json`.
   - `dependencies` lists npm packages.
   - `registryDependencies` lists our own items as `@gdgcloudhanoi/<name>`. A bare `button` installs stock shadcn/ui.
   - Include `@gdgcloudhanoi/theme` when the component uses theme tokens.
3. **Demo:** `components/demos/<name>-demo.tsx` with a default export, appended to `components/demos/index.ts`.
4. **Docs:** `content/docs/components/<name>.mdx` with these sections: preview, Installation (Command and Manual tabs), Usage, Examples if any, API Reference, and Credits for third-party code. Append a card to `content/docs/components/index.mdx`.
5. **Registry output:** `pnpm build` regenerates `public/r`. Commit it with the component.

Append to the shared lists and don't reorder them: parallel branches edit the same files.

To change a token, edit both `registry.json` (item `theme`) and `app/global.css`.

## Checks

CI runs these on every pull request:

```bash
pnpm registry:check   # imports and registryDependencies agree, theme tokens are in sync
pnpm test
pnpm types:check
pnpm build
```

Also look at the page in light and dark mode at 375px and 1280px, and use the component with the keyboard only.
