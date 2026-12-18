const dependencies = require('../package.json').dependencies;
module.exports = {
  name: 'app2',
  filename: 'remoteEntry.js',
  dts: true,
  experiments: { asyncStartup: true },
  shareStrategy: 'loaded-first',
  exposes: {
    './Button': './src/components/Button',
    './Routers': './src/Routers',
  },
  shared: {
    react: {
      singleton: true,
      requiredVersion: dependencies['react'],
    },
    'react-dom': {
      singleton: true,
      requiredVersion: dependencies['react-dom'],
    },
    'react-router-dom': {
      singleton: true,
      requiredVersion: dependencies['react-router-dom'],
    },
  },
};
