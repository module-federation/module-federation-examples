# Share a language across React components with i18next

Run `pnpm install` at the repository root, then run `pnpm start` in this directory.

Open the [Next.js host](http://localhost:3000/) or the [React host](http://localhost:3001/). Click either language button. Both the host and the embedded [React remote](http://localhost:3002/) switch between English and French. Reload the page to see the saved language.

Run `pnpm run e2e:ci` in this directory to check both hosts and the remote in Chromium.

## How the host and remote share a language

Each component has its own translations and i18next instance. The [shared service](./i18next-shared-lib/src/i18nService.ts) registers those instances and changes their language together.

The [Next.js host](./next-host/pages/index.tsx) loads `reactRemote/Content` in the browser with `@module-federation/runtime` and `next/dynamic`. It shares React, `i18nService` and `useInstanceTranslation` with the remote. The host renders English first to match the static HTML, then uses the language saved in the browser.

The [React host](./react-host/src/App.tsx) loads the same [remote component](./react-remote/src/Content.tsx) with `React.lazy`.

[Playwright testing guide](../playwright-e2e/README.md)

<img width="0" height="0" alt="" src="https://www.google-analytics.com/g/collect?v=2&tid=G-DRPXW0EEVT&cid=ae045149-9d17-0367-bbb0-11c41d92b411&en=readme_view&ep.repository=module-federation-examples&ep.example=i18next-nextjs-react&ep.readme_path=i18next-nextjs-react%2FREADME.md&dl=https%3A%2F%2Fgithub.com%2Fmodule-federation%2Fmodule-federation-examples%2Ftree%2Fmaster%2Fi18next-nextjs-react&dt=ModuleFederationExamples+i18next-nextjs-react%2FREADME.md">
