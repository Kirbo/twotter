const Dotenv = require('dotenv-webpack');

module.exports = {
  resolve: {
    alias: {
      'react-dom$': 'react-dom/profiling',
      'scheduler/tracing': 'scheduler/tracing-profiling',
    },
  },
  module: {
    rules: [
      {
        test: /\.less$/,
        use: [
          {
            loader: 'less-loader',
            options: {
              javascriptEnabled: true,
            },
          }
        ],
      }
    ],
  },
  plugins: [
    new Dotenv(),
  ],
};
