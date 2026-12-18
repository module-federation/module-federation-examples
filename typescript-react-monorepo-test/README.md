# TypeScript React monorepo with Jest

Run `pnpm install --frozen-lockfile` at the repository root. From this directory, run `pnpm start` and open [the host](http://localhost:3000/).

The [remote](http://localhost:4000/) exposes `./Button`. Enhanced detects the remote's `tsconfig.json` and generates `@mf-types.zip`. The start script waits for the archive before launching the host. The host downloads it to `packages/host/@mf-types`, where TypeScript resolves `Remote/Button`. Both apps use `experiments.asyncStartup` to load shared React before rendering.

Run `pnpm --filter typescript-react-monorepo-test_host tscheck` after the download. A missing `name` prop or a numeric `name` should fail the check. Run `pnpm build` to bundle both apps offline with Babel. The production remote generates declarations and the production host skips the download.

## Run the component test

Run `pnpm --filter typescript-react-monorepo-test_host test --runInBand`. Jest and ts-jest resolve `Remote/Button` directly to the sibling component for this test. It runs without a server and checks rendering. The host's normal TypeScript check uses the downloaded declarations.

<img width="0" height="0" alt="" src="https://www.google-analytics.com/g/collect?v=2&tid=G-DRPXW0EEVT&cid=ae045149-9d17-0367-bbb0-11c41d92b411&en=readme_view&ep.repository=module-federation-examples&ep.example=typescript-react-monorepo-test&ep.readme_path=typescript-react-monorepo-test%2FREADME.md&dl=https%3A%2F%2Fgithub.com%2Fmodule-federation%2Fmodule-federation-examples%2Ftree%2Fmaster%2Ftypescript-react-monorepo-test&dt=ModuleFederationExamples+typescript-react-monorepo-test%2FREADME.md">
