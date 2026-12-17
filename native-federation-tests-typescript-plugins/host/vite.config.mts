import { federation } from '@module-federation/vite';
import { NativeFederationTypeScriptHost } from '@module-federation/native-federation-typescript/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import packageJson from './package.json';

const moduleFederationConfig = {
  name: 'moduleFederationHost',
  filename: 'remoteEntry.js',
  remotes: {
    moduleFederationTypescript: 'http://localhost:3000/remoteEntry.js',
  },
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
    federation({
      ...moduleFederationConfig,
      dts: false,
      remotes: {
        moduleFederationTypescript: {
          type: 'module',
          name: 'moduleFederationTypescript',
          entry: moduleFederationConfig.remotes.moduleFederationTypescript,
        },
      },
    }),
    NativeFederationTypeScriptHost({ moduleFederationConfig }),
    react(),
  ],
  build: {
    target: 'esnext',
  },
  server: {
    port: 3001,
  },
});
