# Next.js host with a React button

The [Next.js page](./host-app/pages/index.js) renders a local yellow button and loads a blue button from the [React remote](./remote-app/src/Button.js).

The host uses `next/dynamic` with `ssr: false`. In the browser, `@module-federation/runtime` loads `remote/Button` from `http://localhost:3001/remote.js`. The host supplies React and React DOM so the remote can use hooks. Only the React remote needs the webpack federation plugin.

Run `pnpm install` at the repository root and `pnpm start` in this directory. Open [the host](http://localhost:3000/) or [the remote](http://localhost:3001/).

Run `pnpm run e2e:ci` here to check both apps in Chromium.

<img width="0" height="0" alt="" src="https://www.google-analytics.com/g/collect?v=2&tid=G-DRPXW0EEVT&cid=ae045149-9d17-0367-bbb0-11c41d92b411&en=readme_view&ep.repository=module-federation-examples&ep.example=nextjs-host-react-remote&ep.readme_path=nextjs-host-react-remote%2FREADME.md&dl=https%3A%2F%2Fgithub.com%2Fmodule-federation%2Fmodule-federation-examples%2Ftree%2Fmaster%2Fnextjs-host-react-remote&dt=ModuleFederationExamples+nextjs-host-react-remote%2FREADME.md">
