# Next.js host with React navigation

The [Next.js page](./host/pages/index.js) uses `next/dynamic` with `ssr: false` to load `remote/Nav` in the browser. The host registers the React remote's entry URL with `@module-federation/runtime`. Only the [React remote](./remote/webpack.config.js) needs a federation build plugin.

Run `pnpm install` at the repository root, then run `pnpm start` in this directory. Open [the host](http://localhost:8080/) to see the navigation bar. The [standalone React app](http://localhost:8081/) serves the remote entry.

Run `pnpm run test:e2e` here to check both apps in Chromium.

<img width="0" height="0" alt="" src="https://www.google-analytics.com/g/collect?v=2&tid=G-DRPXW0EEVT&cid=ae045149-9d17-0367-bbb0-11c41d92b411&en=readme_view&ep.repository=module-federation-examples&ep.example=react-nextjs&ep.readme_path=react-nextjs%2Fnextjs-host-react-remote%2FREADME.md&dl=https%3A%2F%2Fgithub.com%2Fmodule-federation%2Fmodule-federation-examples%2Ftree%2Fmaster%2Freact-nextjs%2Fnextjs-host-react-remote&dt=ModuleFederationExamples+react-nextjs%2Fnextjs-host-react-remote%2FREADME.md">
