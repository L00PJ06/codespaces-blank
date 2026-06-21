const path = require('path');

module.exports = {
  entry: './src/accessibility-menu.js',
  output: {
    filename: 'accessibility-menu.min.js',
    path: path.resolve(__dirname, 'dist'),
    globalObject: 'self',
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.css'],
  },
  optimization: {
    minimize: true,
  },
};
