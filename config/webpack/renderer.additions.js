const Dotenv = require('dotenv-webpack');

module.exports = {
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
