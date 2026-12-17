import { join } from 'node:path';
import { federation } from '@module-federation/rstest';
import { defineConfig } from '@rstest/core';

const remote = join(import.meta.dirname, '../remote');
const output = join(remote, 'node_modules/.cache', `rstest-${process.pid}`);

export default defineConfig({
  testEnvironment: 'jsdom',
  globalSetup: [join(remote, 'rstest-remote.cjs')],
  source: { define: { 'process.env.MF_RSTEST_OUTPUT': JSON.stringify(output) } },
  tools: { swc: { jsc: { transform: { react: { runtime: 'automatic' } } } } },
  plugins: [
    federation({
      name: 'moduleFederationHost',
      remotes: { moduleFederationTypescript: `commonjs ${join(output, 'remoteEntry.cjs')}` },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
      },
    }),
  ],
});
