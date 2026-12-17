# Federated styles in React

The apps in [expose-remotes](./expose-remotes/) expose styled buttons. The [React hosts](./consumers-react/) render them separately and together so you can see which styles affect other components.

## Run a host

Run `pnpm install` at the repository root. In this directory, run `pnpm run start:react:combination-of-4` and open the [combined view](http://localhost:3001/#/combined). Each command below starts one host and all eight remotes. Stop the current example before starting another.

| Command | Host port |
| --- | --- |
| `pnpm run start:react:any-combination` | 3000 |
| `pnpm run start:react:combination-of-4` | 3001 |
| `pnpm run start:react:combination-of-5` | 3002 |
| `pnpm run start:react:css-styled-component` | 3003 |
| `pnpm run start:react:css-module-and-jss` | 3004 |
| `pnpm run start:react:less-scss` | 3005 |
| `pnpm run start:react:tailwind-global-and-less` | 3006 |
| `pnpm run start:react:tailwind-module-and-jss` | 3007 |

The custom host starts with SCSS and styled-components. To change the combination, edit its [remote configuration](./consumers-react/any-combination/mf-plugin.config.js) and [page list](./consumers-react/any-combination/src/pages/consumed-routes.js).

## Run the remotes on their own

Run `pnpm run start:expose-all` in this directory. Open a remote to see the button outside the host.

| Remote | Style scope |
| --- | --- |
| [CSS and CSS variables](http://localhost:4000/) | Global |
| [CSS Modules](http://localhost:4001/) | Component |
| [React JSS](http://localhost:4002/) | Component |
| [Less](http://localhost:4003/) | Global |
| [SCSS](http://localhost:4004/) | Global |
| [styled-components](http://localhost:4005/) | Component |
| [Tailwind CSS](http://localhost:4006/) | Global |
| [Tailwind CSS Modules](http://localhost:4007/) | Component |

<img width="0" height="0" alt="" src="https://www.google-analytics.com/g/collect?v=2&tid=G-DRPXW0EEVT&cid=ae045149-9d17-0367-bbb0-11c41d92b411&en=readme_view&ep.repository=module-federation-examples&ep.example=federated-css&ep.readme_path=federated-css%2FREADME.md&dl=https%3A%2F%2Fgithub.com%2Fmodule-federation%2Fmodule-federation-examples%2Ftree%2Fmaster%2Ffederated-css&dt=ModuleFederationExamples+federated-css%2FREADME.md">
