const Dotenv = require('dotenv-webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { DefinePlugin } = require('webpack')
const path = require('path');

module.exports = (context) => {
  context.resolve.alias = {
    ...context.resolve.alias,
    'react-dom$': 'react-dom/profiling',
    'scheduler/tracing': 'scheduler/tracing-profiling',
  }

  context.module.rules.push({
    test: /\.less$/,
    use: [
      {
        loader: 'less-loader',
        options: {
          javascriptEnabled: true,
        },
      }
    ],
  });

  context.plugins.push(new Dotenv());

  // context.plugins.forEach((plugin) => {
  //   if (plugin.constructor.name === "MiniCssExtractPlugin") {
  //     plugin.options.filename = '[name].styles.css';
  //     plugin.options.moduleFilename = (name) => '[name].styles.css';
  //   }
  // });

  // path.resolve(__dirname, './dist'),
  //   context.plugins.push(new HtmlWebpackPlugin({
  //     template: `!!html-loader?minimize=false&url=false!${path.resolve(__dirname, '..', '..', 'dist', '.renderer-index-template.html')}`,
  //     chunks: ['renderer'],
  //     inject: 'body',
  //     filename: 'index.html'
  //   }))

  // context.plugins.push(new HtmlWebpackPlugin({
  //   template: path.resolve(__dirname, '..', '..', 'src', 'renderer', 'overlay.html'),
  //   chunks: ['overlay'],
  //   inject: 'body',
  //   filename: 'overlay.html'
  // }))

  // context.module.rules.push({
  //   test: /\.jsx?$/,
  //   exclude: /node_modules/,
  //   use: {
  //     loader: 'babel-loader',
  //     options: {
  //       "presets": [
  //         [
  //           "@babel/preset-env",
  //           {
  //             "targets": {
  //               "browsers": [
  //                 "defaults"
  //               ]
  //             }
  //           }
  //         ],
  //         "@babel/preset-typescript",
  //         "@babel/preset-react"
  //       ],
  //       "plugins": [
  //         "@babel/proposal-class-properties",
  //         "@babel/proposal-object-rest-spread"
  //       ]
  //     }
  //   }
  // })

  // context.output.libraryTarget = 'var';

  // context.entry.overlay = ['./src/renderer/overlay.tsx'];

  return context;
};
