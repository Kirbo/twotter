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

  context.plugins.push(new HtmlWebpackPlugin({
    template: path.resolve(__dirname, '..', '..', 'src', 'renderer', 'overlay.html'),
    chunks: ['renderer2'],
    inject: 'body',
    filename: 'index.html'
  }))

  context.output.filename = 'index.js';
  context.output.libraryTarget = 'var';
  context.output.path = path.resolve(__dirname, '..', '..', 'dist', 'overlay');
  context.target = 'web';

  context.entry.renderer2 = [ path.resolve(__dirname, '..', '..', 'src', 'renderer', 'overlay.tsx') ]

  context.plugins.push(new Dotenv());

  console.log('context', JSON.stringify(context, null, 2))

  return context;
};
