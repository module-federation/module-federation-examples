# Module Federation with Rstest and TypeScript

The React host imports two buttons from the remote. The development builds use
`@module-federation/native-federation-typescript` to generate and download the
remote's declarations.

## Run the integration test

Use Node.js 20.19 or newer in the Node 20 line, or Node.js 22.12 or newer. From
the repository root, run:

```sh
pnpm install --frozen-lockfile
pnpm --filter native-federation-tests-typescript-plugins test
```

Rstest builds a local CommonJS remote with Rspack and uses
`@module-federation/rstest` to resolve the host's federated imports in JSDOM.
The test checks that both buttons render and invoke their click handlers.
It runs without a dev server or a declarations archive.

## Run the development example

From this directory, run one of the following commands and open
`http://localhost:3001`. The remote runs on port 3000.

- `pnpm start:rspack`
- `pnpm start:webpack`
- `pnpm start:vite`

See the [Rstest integration guide](https://module-federation.io/integrations/build-tool/rstest).
<img width="0" height="0" alt="" src="https://www.google-analytics.com/g/collect?v=2&tid=G-DRPXW0EEVT&cid=ae045149-9d17-0367-bbb0-11c41d92b411&en=readme_view&ep.repository=module-federation-examples&ep.example=native-federation-tests-typescript-plugins&ep.readme_path=native-federation-tests-typescript-plugins%2FREADME.md&dl=https%3A%2F%2Fgithub.com%2Fmodule-federation%2Fmodule-federation-examples%2Ftree%2Fmaster%2Fnative-federation-tests-typescript-plugins&dt=ModuleFederationExamples+native-federation-tests-typescript-plugins%2FREADME.md">
