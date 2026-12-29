const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyWebpackPlugin = require("copy-webpack-plugin");
module.exports = {
  mode: "development",
  output: {
    filename: "[name].bundle.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },

  resolve: {
    extensions: [".ts", ".js"],
  },

  module: {
    rules: [
      {
        test: /\.ts$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
      filename: "index.html",
      chunks: ["app"],
    }),

    new HtmlWebpackPlugin({
      template: "./public/editor.html",
      filename: "editor.html",
      chunks: ["editor", "app"],
    }),
    new CopyWebpackPlugin({
      patterns: [
        { from: "public/assets", to: "assets" },
        { from: "public/shaders", to: "shaders" },
      ],
    }),
  ],
  entry: {
    app: "./src/main.ts",
    editor: "./src/editor/main.ts",
  },

  optimization: {
    splitChunks: {
      chunks: "all",
    },
  },

  devServer: {
    static: {
      directory: path.resolve(__dirname, "dist"),
    },
    port: 3000,
    hot: true,
    open: true,
  },
};
