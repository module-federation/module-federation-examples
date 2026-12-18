# Test federated React buttons with Rstest

The host imports two buttons from a remote. Rstest loads both in JSDOM and checks that each button calls its click handler.

## Run the test

Use Node.js 20.19 or later on the Node 20 line, or Node.js 22.12 or later. Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm --filter native-federation-tests-typescript-plugins test
```

Rspack builds a local CommonJS remote for [Rstest](https://module-federation.io/integrations/build-tool/rstest). The test needs no dev server or declaration archive, so this build sets `dts: false`.

## Check the types in development

From this directory, run `pnpm start:rspack`, `pnpm start:webpack` or `pnpm start:vite`. Open [the host](http://localhost:3001/).

Each bundler uses `dts: true`. The start script waits for the [remote's declaration archive](http://localhost:3000/@mf-types.zip) before it starts the host. The host extracts the archive into `host/@mf-types`. TypeScript uses the `paths` setting in `host/tsconfig.json` to resolve imports such as `moduleFederationTypescript/button`.

In a second terminal, run `pnpm --filter native-federation-tests-typescript-host exec tsc --noEmit`. Passing a number to `onClick` should fail this check.

<img width="0" height="0" alt="" src="https://www.google-analytics.com/g/collect?v=2&tid=G-DRPXW0EEVT&cid=ae045149-9d17-0367-bbb0-11c41d92b411&en=readme_view&ep.repository=module-federation-examples&ep.example=native-federation-tests-typescript-plugins&ep.readme_path=native-federation-tests-typescript-plugins%2FREADME.md&dl=https%3A%2F%2Fgithub.com%2Fmodule-federation%2Fmodule-federation-examples%2Ftree%2Fmaster%2Fnative-federation-tests-typescript-plugins&dt=ModuleFederationExamples+native-federation-tests-typescript-plugins%2FREADME.md">
