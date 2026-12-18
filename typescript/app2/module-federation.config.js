const pkg = require('./package.json');

module.exports = {
  experiments: { asyncStartup: true },
  name: 'app2',
  shareStrategy: 'loaded-first',
  filename: 'remoteEntry.js',
  exposes: {
    './Button': './src/Button',
  },
  shared: [
    {
      react: {
        singleton: true,
        requiredVersion: pkg.dependencies.react,
      },
    },
    {
      'react-dom': {
        singleton: true,
        requiredVersion: pkg.dependencies['react-dom'],
      },
    },
  ],
};
