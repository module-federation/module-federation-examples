const pkg = require('./package.json');

module.exports = {
  experiments: { asyncStartup: true },
  name: 'app1',
  shareStrategy: 'loaded-first',
  filename: 'remoteEntry.js',
  remotes: {
    app2: 'app2@http://localhost:3002/remoteEntry.js',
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
