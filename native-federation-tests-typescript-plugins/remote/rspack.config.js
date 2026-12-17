const path = require('node:path');
const { ModuleFederationPlugin } = require('@module-federation/enhanced/rspack');
const {
  NativeFederationTypeScriptRemote,
} = require('@module-federation/native-federation-typescript/rspack');

const deps = require('./package.json').dependencies;

const moduleFederationConfig = {
  name: 'moduleFederationTypescript',
  filename: 'remoteEntry.js',
  exposes: require('./exposes.json'),
  shared: {
    react: { singleton: true, eager: true, requiredVersion: deps.react },
    'react-dom': { singleton: true, eager: true, requiredVersion: deps['react-dom'] },
  },
};

module.exports = ({ rstestOutput } = {}) => ({
  context: __dirname,
  entry: './src/index',
  cache: false,
  mode: 'development',
  devtool: rstestOutput ? false : 'source-map',
  target: rstestOutput ? 'async-node' : 'web',
  output: rstestOutput
    ? { path: rstestOutput, filename: '[name].cjs', chunkFilename: '[name].cjs', clean: true }
    : { publicPath: 'auto' },
  devServer: {
    port: 3000,
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    historyApiFallback: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    liveReload: true,
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js'],
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        loader: 'builtin:swc-loader',
        options: {
          jsc: {
            parser: { syntax: 'typescript', tsx: true },
            transform: { react: { runtime: 'automatic' } },
          },
        },
      },
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      ...moduleFederationConfig,
      dts: false,
      ...(rstestOutput
        ? {
            filename: 'remoteEntry.cjs',
            library: { type: 'commonjs-module' },
            runtimePlugins: [require.resolve('@module-federation/node/runtimePlugin')],
            experiments: { asyncStartup: true, optimization: { target: 'node' } },
            dev: false,
            manifest: false,
          }
        : {}),
    }),
    ...(rstestOutput ? [] : [NativeFederationTypeScriptRemote({ moduleFederationConfig })]),
  ],
});
