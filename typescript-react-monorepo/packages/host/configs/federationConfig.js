const { dependencies } = require('../package.json');

const federationConfig = ({ APP1, APP2 }) => {
  return {
    name: 'Host',
    filename: 'remoteEntry.js',
    dts: true,
    experiments: { asyncStartup: true },
    shareStrategy: 'loaded-first',

    remotes: {
      app1: `app1@${APP1}/remoteEntry.js`,
      app2: `app2@${APP2}/remoteEntry.js`,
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
};

module.exports = federationConfig;
