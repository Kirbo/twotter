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

  return context;
};
