import { federation } from '@module-federation/vite';
import { NativeFederationTypeScriptRemote } from '@module-federation/native-federation-typescript/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import exposes from './exposes.json';
import packageJson from './package.json';

const moduleFederationConfig = {
  name: 'moduleFederationTypescript',
  filename: 'remoteEntry.js',
  exposes,
  shared: {
    ...packageJson.dependencies,
    react: { singleton: true, eager: true, requiredVersion: packageJson.dependencies.react },
    'react-dom': {
      singleton: true,
      eager: true,
      requiredVersion: packageJson.dependencies['react-dom'],
    },
  },
};

export default defineConfig({
  plugins: [
    federation({ ...moduleFederationConfig, dts: false }),
    react(),
    NativeFederationTypeScriptRemote({ moduleFederationConfig }),
  ],
  build: { target: 'esnext' },
  server: {
    port: 3000,
    origin: 'http://localhost:3000',
    proxy: {
      '/@mf-types.zip': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: () => `/@fs/${process.cwd()}/dist/@mf-types.zip`,
      },
    },
  },
});
