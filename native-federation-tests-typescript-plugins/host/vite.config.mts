import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import packageJson from './package.json';

export default defineConfig({
  plugins: [
    federation({
      name: 'moduleFederationHost',
      filename: 'remoteEntry.js',
      remotes: {
        moduleFederationTypescript: {
          type: 'module',
          name: 'moduleFederationTypescript',
          entry: 'http://localhost:3000/remoteEntry.js',
        },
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
      dts: true,
    }),
    react(),
  ],
  build: {
    target: 'esnext',
  },
  server: {
    port: 3001,
  },
});
