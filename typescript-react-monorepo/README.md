# Share React routes and components with TypeScript

The [host](http://localhost:4000/) imports a layout from [app1](http://localhost:3001/) and a button from [app2](http://localhost:3002/). Each remote also supplies a route. Open [/app-1](http://localhost:4000/app-1) or [/app-2](http://localhost:4000/app-2) to see the shared layout.

## Run the apps

Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
cd typescript-react-monorepo
pnpm start
```

Each remote publishes `@mf-types.zip` and `@mf-types.d.ts` beside `remoteEntry.js`. The start script waits for both archives before it starts the host. The host extracts the declarations into `packages/host/@mf-types`.

## Check the host

In a second terminal, run `pnpm --filter ts-monorepo_host tscheck`. TypeScript resolves imports such as `app2/Button` through the host's `paths` mapping. The check fails if the declarations are missing or the button receives a number for its `label` prop.

Run `pnpm build` from this directory to bundle all three apps offline. The production host transpiles TypeScript without checking remote types.

<img width="0" height="0" alt="" src="https://www.google-analytics.com/g/collect?v=2&tid=G-DRPXW0EEVT&cid=ae045149-9d17-0367-bbb0-11c41d92b411&en=readme_view&ep.repository=module-federation-examples&ep.example=typescript-react-monorepo&ep.readme_path=typescript-react-monorepo%2FREADME.md&dl=https%3A%2F%2Fgithub.com%2Fmodule-federation%2Fmodule-federation-examples%2Ftree%2Fmaster%2Ftypescript-react-monorepo&dt=ModuleFederationExamples+typescript-react-monorepo%2FREADME.md">
