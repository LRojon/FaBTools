const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { container } = require('webpack');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';
  
  return {
    mode: argv.mode || 'development',
    entry: './src/index.js',
    
    devServer: {
      port: 3000,
      historyApiFallback: true,
      hot: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
    },
    
    resolve: {
      extensions: ['.js', '.jsx', '.ts', '.tsx'],
    },
    
    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: ['@babel/preset-react', '@babel/preset-env'],
            },
          },
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader', 'postcss-loader'],
        },
        {
          test: /\.(png|jpg|jpeg|gif|svg|ico)$/,
          type: 'asset/resource',
        },
      ],
    },
    
    plugins: [
      new container.ModuleFederationPlugin({
        name: 'fabtools_hub',
        remotes: isProduction ? {
          fabelo: `fabelo@/subapps/FaBElo/build/remoteEntry.js`,
          fablife: `fablife@/subapps/fablife/build/remoteEntry.js`, 
          fabswiss: `fabswiss@/subapps/FaBSwiss/build/remoteEntry.js`,
        } : {
          fabelo: `fabelo@http://localhost:3001/remoteEntry.js`,
          fablife: `fablife@http://localhost:3002/remoteEntry.js`,
          fabswiss: `fabswiss@http://localhost:3003/remoteEntry.js`,
        },
        shared: {
          react: { 
            singleton: true,
            requiredVersion: '^19.2.0',
          },
          'react-dom': { 
            singleton: true,
            requiredVersion: '^19.2.0',
          },
          'react-router-dom': {
            singleton: true,
            requiredVersion: '^6.28.0',
          },
          'lucide-react': {
            singleton: true,
            requiredVersion: '^0.552.0',
          },
        },
      }),
      
      new HtmlWebpackPlugin({
        template: './public/index.html',
        favicon: './public/favicon.ico',
        title: 'FabTools - Hub des outils Flesh and Blood',
      }),
    ],
    
    optimization: {
      splitChunks: {
        chunks: 'all',
      },
    },
    
    output: {
      publicPath: isProduction ? '/fabtools/' : 'http://localhost:3000/',
    },
  };
};