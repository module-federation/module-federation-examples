# TypeScript with Module Federation

Run `pnpm start` from this directory. Open [the host](http://localhost:3001/) to see both sizes of the [remote](http://localhost:3002/) button.

## How the host gets types

Webpack and the `mf` CLI read the same `module-federation.config.js` in each app. Enhanced enables `dts` automatically when it finds a `tsconfig.json`.

- The remote publishes `@mf-types.zip` and `@mf-types.d.ts` alongside `remoteEntry.js`.
- In development the host downloads the archive into its ignored `@mf-types/` directory. TypeScript uses the host's `paths` mapping to resolve `app2/Button`. The button accepts `size="small"` or `size="large"`.
- Production builds set `NODE_ENV=production` so the host can bundle without a running remote. Babel strips types without checking them.

The host includes `./@mf-types/*` in its TypeScript project so the editor also sees the generated `loadRemote` overloads. Development mode refreshes types when the remote changes. Use `dts.consumeTypes.typesOnBuild` only if production builds should fetch from a running remote.

## Check the remote contract

With the remote running on port 3002, run `pnpm --filter typescript_app1 typecheck`. The script clears the cached `app2` folder, runs `mf dts --generate false` to fetch the declarations, then runs `tsc --noEmit`. Clearing the folder prevents stale declarations from hiding a failed download. Try changing a button's size to `"huge"` to see the compiler reject it.

For a clean CI run, stop both dev servers and run `pnpm run e2e:ci`. Playwright builds and serves the remote, waits for its archive, and runs the host type check before starting the host.

To produce just the remote declarations without bundling JavaScript, run `pnpm --filter typescript_app2 types`. This runs `mf dts --fetch false --output dist`. Serve the resulting files at the remote URL before running the host check.

<img width="0" height="0" alt="" src="https://www.google-analytics.com/g/collect?v=2&tid=G-DRPXW0EEVT&cid=ae045149-9d17-0367-bbb0-11c41d92b411&en=readme_view&ep.repository=module-federation-examples&ep.example=typescript&ep.readme_path=typescript%2FREADME.md&dl=https%3A%2F%2Fgithub.com%2Fmodule-federation%2Fmodule-federation-examples%2Ftree%2Fmaster%2Ftypescript&dt=ModuleFederationExamples+typescript%2FREADME.md">
