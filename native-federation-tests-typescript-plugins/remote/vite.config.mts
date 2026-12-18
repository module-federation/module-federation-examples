import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import exposes from './exposes.json';
import packageJson from './package.json';

export default defineConfig({
  plugins: [
    federation({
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
      dts: true,
    }),
    react(),
  ],
  build: { target: 'esnext' },
  server: {
    port: 3000,
    origin: 'http://localhost:3000',
  },
});
