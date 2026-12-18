const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');
const { ModuleFederationPlugin } = require('@module-federation/enhanced/webpack');
const federationConfig = require('./federationConfig');

const dotenv = require('dotenv').config({
  path: path.join(__dirname, '../.env'),
});

const initModuleFederationConfig = federationConfig({
  APP1: 'http://localhost:3001',
  APP2: 'http://localhost:3002',
});

module.exports = {
  watchOptions: { ignored: '**/@mf-types/**' },
  entry: {
    main: path.join(__dirname, '../src/index.tsx'),
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx|tsx|ts)$/,
        loader: 'ts-loader',
        options: { transpileOnly: process.env.NODE_ENV === 'production' },
        exclude: /node_modules/,
      },
    ],
  },
  output: {
    publicPath: 'auto',
  },
  target: 'web',

  plugins: [
    new webpack.DefinePlugin({
      'process.env': dotenv.parsed,
    }),

    new ModuleFederationPlugin(initModuleFederationConfig),

    new HtmlWebpackPlugin({
      template: 'public/index.html',
      title: 'Host App',
      filename: 'index.html',
      chunks: ['main'],
      publicPath: '/',
    }),
  ],
  resolve: {
    extensions: ['.tsx', '.ts', '.jsx', '.js', '.json'],
  },
};
