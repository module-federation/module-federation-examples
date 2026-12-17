const path = require('node:path');
const { ModuleFederationPlugin } = require('@module-federation/enhanced/rspack');
const { HtmlRspackPlugin } = require('@rspack/core');
const {
  NativeFederationTypeScriptHost,
} = require('@module-federation/native-federation-typescript/rspack');

const deps = require('./package.json').dependencies;

const moduleFederationConfig = {
  name: 'moduleFederationHost',
  filename: 'remoteEntry.js',
  remotes: {
    moduleFederationTypescript: 'moduleFederationTypescript@http://localhost:3000/remoteEntry.js',
  },
  shared: {
    ...deps,
    react: { singleton: true, eager: true, requiredVersion: deps.react },
    'react-dom': { singleton: true, eager: true, requiredVersion: deps['react-dom'] },
  },
};

module.exports = () => ({
  entry: './src/index',
  cache: false,
  mode: 'development',
  devtool: 'source-map',
  output: {
    publicPath: 'auto',
  },
  devServer: {
    port: 3001,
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
    extensions: ['.ts', '.tsx', '.js', '.d.ts'],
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
      experiments: { asyncStartup: true },
      dts: false,
    }),
    new HtmlRspackPlugin({ template: './public/index.html' }),
    NativeFederationTypeScriptHost({ moduleFederationConfig }),
  ],
});
